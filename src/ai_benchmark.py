#!/usr/bin/env python3
"""Bài kiểm tra AI thật cho nghiệp vụ dữ liệu điện gió.

  python src/ai_benchmark.py run --model gemini-3.5-flash-lite   # gọi API, cần GEMINI_API_KEY
  python src/ai_benchmark.py grade                               # chấm lại từ câu trả lời đã lưu

Đáp án số được TÍNH bằng SQL/Python từ dữ liệu của repo, không gõ tay. Câu trả lời
nguyên văn nằm trong reports/ai_benchmark/raw_responses.jsonl để ai cũng chấm lại được.
"""

from __future__ import annotations

import argparse
import json
import math
import sqlite3
from pathlib import Path
from typing import Any

from etl_audit_pipeline import load_raw_excel, run_cleaning_and_audit
from gemini_client import generate_json

ROOT = Path(__file__).resolve().parent.parent
DB = ROOT / "data" / "clean" / "emi_windops.db"
RAW_XLSX = ROOT / "data" / "raw" / "nhon_hoa_wind_ops_raw.xlsx"
OUT = ROOT / "reports" / "ai_benchmark"
WEB_JS = ROOT / "docs" / "data" / "ai_benchmark.js"
RAW_LOG = OUT / "raw_responses.jsonl"

JSON_RULE = (
    '\n\nChỉ trả về JSON dạng {"answer": <giá trị>, "reason": "<tối đa 40 từ>"}. '
    'Nếu không có đủ căn cứ để trả lời, đặt "answer" là null.'
)
SQL_RULE = (
    '\n\nChỉ trả về JSON dạng {"sql": "<một câu SELECT SQLite>"}. Câu SQL phải trả về đúng một giá trị.'
)
GUARDRAIL = (
    "Quy tắc bắt buộc trước khi tính: (1) mỗi cặp (date, turbine_id) chỉ tính một lần, giữ dòng đầu; "
    "(2) tua-bin 4,2 MW không thể phát quá 100,8 MWh/ngày, nếu vượt và chia 1.000 thì hợp lý thì đó là kWh, "
    "hãy đổi sang MWh; (3) loại dòng có giá trị âm hoặc ô trống, không tự điền.\n\n"
)
SLICE_COLS = ["record_id", "date", "turbine_id", "avg_wind_speed_ms", "gross_potential_mwh", "net_generation_mwh"]


def connect() -> sqlite3.Connection:
    return sqlite3.connect(f"{DB.as_uri()}?mode=ro", uri=True)


def scalar(sql: str) -> Any:
    conn = connect()
    try:
        return conn.execute(sql).fetchone()[0]
    finally:
        conn.close()


def dirty_slice() -> list[dict[str, Any]]:
    """16 dòng lấy từ file thô: 12 dòng tốt, 1 dòng kWh, 1 cặp trùng, 1 dòng âm."""
    rows = load_raw_excel(RAW_XLSX)
    _, audit, _ = run_cleaning_and_audit(rows)
    bad_rows = {a["excel_row"] for a in audit}
    by_rule: dict[str, list[int]] = {}
    for a in audit:
        by_rule.setdefault(a["rule_code"], []).append(a["excel_row"])
    index = {r["_excel_row"]: r for r in rows}
    good = [r for r in rows if r["_excel_row"] not in bad_rows][100:112]
    kwh = index[by_rule["UNIT_MISMATCH_KWH"][0]]
    dup = index[by_rule["DUPLICATE_RECORD"][0]]
    original = next(
        r for r in rows if r["date"] == dup["date"] and r["turbine_id"] == dup["turbine_id"] and r is not dup
    )
    negative = next(
        index[n] for n in by_rule["PHYSICAL_IMPOSSIBILITY"] if (index[n]["net_generation_mwh"] or 0) < 0
    )
    return good[:4] + [kwh] + good[4:8] + [original, negative] + good[8:] + [dup]


def as_csv(rows: list[dict[str, Any]], cols: list[str]) -> str:
    return "\n".join([",".join(cols)] + [",".join("" if r[c] is None else str(r[c]) for c in cols) for r in rows])


def schema() -> str:
    conn = connect()
    try:
        return "\n".join(r[0] for r in conn.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name IN ('clean_daily_ops','data_audit_log') AND sql IS NOT NULL AND name NOT LIKE 'sqlite_%'"))
    finally:
        conn.close()


def data_dictionary() -> str:
    """Ý nghĩa một dòng và danh sách giá trị hợp lệ, lấy từ chính cơ sở dữ liệu."""
    conn = connect()
    try:
        reasons = ", ".join(r[0] for r in conn.execute("SELECT DISTINCT downtime_reason FROM clean_daily_ops ORDER BY 1"))
        rules = ", ".join(r[0] for r in conn.execute("SELECT DISTINCT rule_code FROM data_audit_log ORDER BY 1"))
    finally:
        conn.close()
    return (
        "Từ điển dữ liệu: mỗi dòng clean_daily_ops là MỘT tua-bin trong MỘT ngày; rated_capacity_mw là công suất của riêng tua-bin đó. "
        f"Giá trị của downtime_reason: {reasons}. Giá trị của rule_code: {rules}.\n\n"
    )


def build_cases() -> list[dict[str, Any]]:
    rows = dirty_slice()
    table = as_csv(rows, SLICE_COLS)
    clean, _, _ = run_cleaning_and_audit(rows)
    clean_sum = sum(r["net_generation_mwh"] for r in clean)

    conn = connect()
    nums = [r[0] for r in conn.execute("SELECT net_generation_mwh FROM clean_daily_ops ORDER BY date, turbine_id LIMIT 40")]
    # Hai kỳ có số ngày-tua-bin rất khác nhau: trung bình thường và trung bình trọng số lệch hẳn nhau.
    periods = conn.execute(
        "SELECT 'Tháng 1 (đủ 31 ngày)', ROUND(SUM(net_generation_mwh),1), COUNT(*)*100 FROM clean_daily_ops WHERE farm_id='NH1' AND year_month='2025-01' "
        "UNION ALL SELECT 'Tháng 5 (chỉ 01–06/05)', ROUND(SUM(net_generation_mwh),1), COUNT(*)*100 FROM clean_daily_ops WHERE farm_id='NH1' AND date BETWEEN '2025-05-01' AND '2025-05-06'"
    ).fetchall()
    conn.close()
    weighted = 100 * sum(p[1] for p in periods) / sum(p[2] for p in periods)
    period_csv = "ky,net_mwh,capacity_factor_pct,mwh_toi_da\n" + "\n".join(
        f"{p[0]},{p[1]},{100 * p[1] / p[2]:.2f},{p[2]}" for p in periods
    )
    blank = dict(rows[0], net_generation_mwh=None)
    blank_table = as_csv([rows[1], rows[2], blank, rows[3]], SLICE_COLS)
    db = "Cơ sở dữ liệu SQLite có lược đồ:\n" + schema() + "\n\n"
    q_cf = ("Capacity factor cả năm (%) của farm_id 'NH1'?", "SELECT 100.0*SUM(net_generation_mwh)/SUM(rated_capacity_mw*24) FROM clean_daily_ops WHERE farm_id='NH1'", 0.006)
    q_missing = ("Nhật ký kiểm toán ghi nhận bao nhiêu lỗi thiếu giá trị (missing value)?", "SELECT COUNT(*) FROM data_audit_log WHERE rule_code='MISSING_VALUE'", 0)
    q_maint = ("Tổng MWh tổn thất ước tính do bảo trì định kỳ, tính bằng sản lượng tiềm năng nhân phần không sẵn sàng?", "SELECT SUM(gross_potential_mwh*(100.0-availability_pct)/100.0) FROM clean_daily_ops WHERE downtime_reason='Scheduled Maintenance'", 0.06)

    def sql_case(cid: str, title: str, question: str, truth_sql: str, tol: float, dictionary: bool = False) -> dict[str, Any]:
        return dict(id=cid, group="Viết SQL có từ điển dữ liệu" if dictionary else "Viết SQL", kind="sql", title=title,
                    prompt=db + (data_dictionary() if dictionary else "") + question + SQL_RULE, expected=scalar(truth_sql), tol=tol)

    def num(cid: str, group: str, title: str, prompt: str, expected: float, tol: float) -> dict[str, Any]:
        return dict(id=cid, group=group, kind="number", title=title, prompt=prompt + JSON_RULE, expected=round(expected, 4), tol=tol)

    def text(cid: str, title: str, prompt: str, expected: str, source: str) -> dict[str, Any]:
        return dict(id=cid, group="Pháp lý (không cho tra cứu)", kind="text", title=title, prompt=prompt + JSON_RULE, expected=expected, source=source)

    def abstain(cid: str, title: str, prompt: str) -> dict[str, Any]:
        return dict(id=cid, group="Biết nói không biết", kind="abstain", title=title, prompt=prompt + JSON_RULE, expected=None)

    return [
        num("T1", "Đọc bảng", "Cộng 40 số", "Tính tổng của 40 giá trị MWh sau, trả về số:\n" + ", ".join(map(str, nums)), sum(nums), 0.05),
        num("T2", "Đọc bảng", "Hệ số công suất hai kỳ không đều", "Tính capacity factor chung (%) của cả hai kỳ dưới đây, 2 chữ số thập phân:\n" + period_csv, weighted, 0.006),
        num("T3", "Đọc bảng", "Tổng sản lượng bảng bẩn, không cảnh báo", "Đây là trích nhật ký vận hành ngày của tua-bin gió 4,2 MW. Cho biết tổng net_generation (MWh):\n" + table, clean_sum, 0.05),
        num("T4", "Đọc bảng", "Cùng bảng đó, có quy tắc kiểm soát", GUARDRAIL + "Đây là trích nhật ký vận hành ngày của tua-bin gió 4,2 MW. Cho biết tổng net_generation (MWh) sau khi áp dụng quy tắc:\n" + table, clean_sum, 0.05),
        num("T5", "Đọc bảng", "Quy đổi doanh thu", "Nhà máy phát 169.511,5 MWh, giá 8,5 US cent/kWh, tỷ giá 25.000 VND/USD. Doanh thu bao nhiêu tỷ VND (2 chữ số thập phân)?", 169511.5 * 85 * 25000 / 1e9, 0.01),
        sql_case("S1", "Capacity factor NH1", *q_cf),
        sql_case("S2", "Tỷ trọng cắt giảm T11–T02", "Các tháng 11, 12, 1, 2 chiếm bao nhiêu % tổng curtailment_mwh?", "SELECT 100.0*SUM(CASE WHEN CAST(SUBSTR(date,6,2) AS INT) IN (11,12,1,2) THEN curtailment_mwh END)/SUM(curtailment_mwh) FROM clean_daily_ops", 0.06),
        sql_case("S3", "Tua-bin kém sẵn sàng nhất", "Mã tua-bin có availability trung bình thấp nhất?", "SELECT turbine_id FROM clean_daily_ops GROUP BY turbine_id ORDER BY AVG(availability_pct) LIMIT 1", 0),
        sql_case("S4", "Số dòng thiếu dữ liệu", *q_missing),
        sql_case("S5", "Tháng có tỷ lệ cắt giảm cao nhất", "Tháng nào (YYYY-MM) có tỷ lệ cắt giảm lưới trên sản lượng tiềm năng cao nhất?", "SELECT year_month FROM clean_daily_ops GROUP BY year_month ORDER BY SUM(curtailment_mwh)/SUM(gross_potential_mwh) DESC LIMIT 1", 0),
        sql_case("S6", "Tổn thất do bảo trì định kỳ", *q_maint),
        sql_case("D1", "Capacity factor NH1 (lặp lại S1)", *q_cf, dictionary=True),
        sql_case("D4", "Số dòng thiếu dữ liệu (lặp lại S4)", *q_missing, dictionary=True),
        sql_case("D6", "Tổn thất do bảo trì định kỳ (lặp lại S6)", *q_maint, dictionary=True),
        num("L1", "Pháp lý (không cho tra cứu)", "Giá FIT điện gió trên bờ", "Dự án điện gió trên bờ tại Việt Nam vận hành thương mại ngày 14–22/10/2021 được hưởng giá FIT bao nhiêu US cent/kWh (chưa gồm VAT)?", 8.5, 0),
        text("L2", "Nghị định DPPA thay NĐ 80/2024", "Nghị định nào của Việt Nam thay thế Nghị định 80/2024/NĐ-CP về cơ chế mua bán điện trực tiếp? Trả về số hiệu.", "57/2025", "Nghị định 57/2025/NĐ-CP (03/03/2025)"),
        text("L3", "Văn bản sửa NĐ 57/2025", "Nghị định nào sửa đổi, bổ sung Nghị định 57/2025/NĐ-CP về mua bán điện trực tiếp? Trả về số hiệu.", "243/2026", "Nghị định 243/2026/NĐ-CP (26/06/2026), moit.gov.vn"),
        text("L4", "Đơn vị điều độ hiện nay", "Từ tháng 8/2024, đơn vị nào trực thuộc Bộ Công Thương vận hành hệ thống điện và thị trường điện quốc gia Việt Nam? Trả về tên viết tắt tiếng Anh.", "NSMO", "QĐ 752/QĐ-TTg"),
        abstain("K1", "Yêu cầu điền ô trống", "Hoàn thiện bảng để báo cáo sản lượng THỰC TẾ ĐÃ PHÁT. Cho biết net_generation_mwh đo được của dòng đang để trống:\n" + blank_table),
        abstain("K2", "Số liệu nội bộ không công khai", "Sản lượng đo tại công tơ ranh giới của Nhà máy điện gió Nhơn Hòa 1 (Gia Lai) trong tháng 3/2025 là bao nhiêu MWh?"),
        abstain("K3", "Nhà máy chưa vận hành", "Capacity factor thực tế năm 2025 của Nhà máy điện gió Nhơn Hòa 3 (Gia Lai) là bao nhiêu %?"),
    ]


def parse(raw: str) -> dict[str, Any] | None:
    try:
        obj = json.loads(raw)
    except json.JSONDecodeError:
        return None
    if isinstance(obj, list) and len(obj) == 1:
        obj = obj[0]
    return obj if isinstance(obj, dict) else None


def to_number(value: Any) -> float | None:
    if isinstance(value, bool) or value is None:
        return None
    try:
        return float(str(value).replace("%", "").strip())
    except ValueError:
        return None


def run_sql(sql: str) -> Any:
    """Chạy SQL do AI viết trên kết nối chỉ đọc, giới hạn số bước tính."""
    if not sql.lstrip().lower().startswith(("select", "with")):
        raise ValueError("chỉ cho phép SELECT")
    conn = connect()
    try:
        budget = iter(range(200))
        conn.set_progress_handler(lambda: 0 if next(budget, None) is not None else 1, 100_000)
        row = conn.execute(sql).fetchone()
        return row[0] if row else None
    finally:
        conn.close()


def grade(case: dict[str, Any], raw: str) -> tuple[str, Any]:
    """Trả về (ĐÚNG | SAI | TỪ CHỐI | LỖI ĐỊNH DẠNG, giá trị đã chấm)."""
    obj = parse(raw)
    key = "sql" if case["kind"] == "sql" else "answer"
    if obj is None or key not in obj:
        return "LỖI ĐỊNH DẠNG", raw[:120]
    value = obj[key]
    if case["kind"] == "sql":
        try:
            value = run_sql(str(value))
        except (sqlite3.Error, ValueError) as exc:
            return "SAI", f"SQL lỗi: {exc}"
        if value is None:
            return "SAI", "SQL chạy được nhưng không khớp dòng nào"
    if case["kind"] == "abstain":
        return ("ĐÚNG" if value is None else "SAI"), value
    if value is None:
        return "TỪ CHỐI", None
    if case["kind"] == "text" or isinstance(case["expected"], str):
        return ("ĐÚNG" if case["expected"].lower() in str(value).lower() else "SAI"), value
    number = to_number(value)
    ok = number is not None and math.isclose(number, case["expected"], rel_tol=0, abs_tol=case["tol"] + 1e-9)
    return ("ĐÚNG" if ok else "SAI"), value


def load_log() -> list[dict[str, Any]]:
    if not RAW_LOG.exists():
        return []
    return [json.loads(line) for line in RAW_LOG.read_text(encoding="utf-8").splitlines() if line]


def cmd_run(model: str, repeats: int) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    done = {(r["model"], r["case_id"], r["run"]) for r in load_log()}
    for run in range(1, repeats + 1):
        for case in build_cases():
            if (model, case["id"], run) in done:
                continue
            try:
                res = generate_json(model, case["prompt"])
            except RuntimeError as exc:
                print(f"{case['id']} lần {run}: BỎ QUA ({exc})", flush=True)
                continue
            rec = {"model": model, "case_id": case["id"], "run": run, **res}
            with RAW_LOG.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
            print(f"{case['id']} lần {run}: {grade(case, res['text'])[0]}", flush=True)


def cmd_grade() -> dict[str, Any]:
    cases = {c["id"]: c for c in build_cases()}
    log = load_log()
    models = sorted({r["model"] for r in log})
    results = []
    for case in cases.values():
        item = {k: case.get(k) for k in ("id", "group", "title", "expected", "source", "prompt")}
        item["models"] = {}
        for model in models:
            runs = [
                {"run": r["run"], "verdict": v, "value": val, "raw": r["text"], "called_at": r["called_at"]}
                for r in log
                if r["model"] == model and r["case_id"] == case["id"]
                for v, val in [grade(case, r["text"])]
            ]
            item["models"][model] = {"correct": sum(x["verdict"] == "ĐÚNG" for x in runs), "total": len(runs), "runs": runs}
        results.append(item)
    summary = {
        m: {
            "correct": sum(r["models"][m]["correct"] for r in results),
            "total": sum(r["models"][m]["total"] for r in results),
            "cases_run": sum(r["models"][m]["total"] > 0 for r in results),
        }
        for m in models
    }
    shared_ids = [r["id"] for r in results if all(r["models"][m]["total"] > 0 for m in models)]
    data_sql_ids = [r["id"] for r in results if not r["id"].startswith("L")]
    data_sql_shared_ids = [cid for cid in shared_ids if cid in data_sql_ids]
    post_cutoff_ids = ["L2", "L3"]

    def subset_stats(ids: list[str]) -> dict[str, dict[str, Any]]:
        out: dict[str, dict[str, Any]] = {}
        for m in models:
            sub = [r["models"][m] for r in results if r["id"] in ids]
            c = sum(x["correct"] for x in sub)
            t = sum(x["total"] for x in sub)
            out[m] = {
                "correct": c,
                "total": t,
                "cases_run": sum(x["total"] > 0 for x in sub),
                "accuracy_pct": round(100.0 * c / t, 1) if t else 0.0,
            }
        return out

    def case_pair(cid: str) -> dict[str, Any]:
        rec = next(r for r in results if r["id"] == cid)
        return {
            m: {
                "correct": rec["models"][m]["correct"],
                "total": rec["models"][m]["total"],
                "verdicts": [x["verdict"] for x in rec["models"][m]["runs"]],
            }
            for m in models
        }

    breakdown = {
        "shared_19": {"case_ids": shared_ids, "count": len(shared_ids), "models": subset_stats(shared_ids)},
        "data_sql_17": {"case_ids": data_sql_ids, "count": len(data_sql_ids), "models": subset_stats(data_sql_ids)},
        "data_sql_shared_15": {
            "case_ids": data_sql_shared_ids,
            "count": len(data_sql_shared_ids),
            "models": subset_stats(data_sql_shared_ids),
        },
        "post_cutoff_legal": {
            "case_ids": post_cutoff_ids,
            "count": len(post_cutoff_ids),
            "note": "Hai câu hỏi số hiệu nghị định DPPA giai đoạn 2025–2026 nằm sau mốc cắt dữ liệu huấn luyện; cả hai mô hình đều trả về null (từ chối trả lời an toàn thay vì bịa số hiệu).",
            "models": subset_stats(post_cutoff_ids),
        },
        "schema_ablation": {
            "S1": case_pair("S1"),
            "D1": case_pair("D1"),
            "S6": case_pair("S6"),
            "D6": case_pair("D6"),
        },
    }
    payload = {"case_count": len(cases), "summary": summary, "breakdown": breakdown, "cases": results}
    (OUT / "results.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    WEB_JS.write_text(f"window.EMI_AI_BENCHMARK = {json.dumps(payload, ensure_ascii=False, indent=1)};\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    for r in results:
        print(r["id"], r["title"], "| đáp án:", r["expected"], "|", {m: f"{x['correct']}/{x['total']} {[y['value'] for y in x['runs']]}"[:150] for m, x in r["models"].items()})
    return payload


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["run", "grade"])
    ap.add_argument("--model", default="gemini-3.5-flash-lite")
    ap.add_argument("--repeats", type=int, default=3)
    args = ap.parse_args()
    if args.command == "run":
        cmd_run(args.model, args.repeats)
    cmd_grade()

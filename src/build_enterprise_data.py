#!/usr/bin/env python3
"""
EMI WindOps Console — Enterprise Extension Builder (TRANS-06).

Deterministically builds:
1. 5 MWp Industrial Rooftop Solar table (`solar_rooftop_monthly`, 60 rows) inside
   `data/clean/emi_windops.db` without altering `clean_daily_ops` or `data_audit_log`.
2. Copies DB to `docs/data/emi_windops.db` and writes gzip+base64 bundle
   `docs/data/sqlite_bundle.js` for in-browser SQLite (sql.js).
3. Exports `docs/data/enterprise_data.js` (`window.EMI_ENTERPRISE_DATA`) containing:
   - Vestas V150-4.2MW theoretical power curve
   - All 8,674 valid turbine-day scatter points grouped by turbine_id
   - Rooftop solar annual summary & 12-month wind-solar complementarity series
   - Structured data for 4 standard TRANS-06 corporate templates (BM-TRANS-01..04)
4. Generates multi-sheet corporate Excel workbook
   `docs/templates/EMI_TRANS06_Standard_Templates.xlsx` styled in EMI Teal.

All solar and wind figures are 100% SIMULATED (No SCADA / No confidential EMI data).
"""

from __future__ import annotations

import base64
import calendar
import gzip
import json
import math
import random
import shutil
import sqlite3
from pathlib import Path
from typing import Any

import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

REPO_ROOT = Path(__file__).resolve().parent.parent
DB_PATH = REPO_ROOT / "data" / "clean" / "emi_windops.db"
DOCS_DB_PATH = REPO_ROOT / "docs" / "data" / "emi_windops.db"
SQLITE_BUNDLE_JS = REPO_ROOT / "docs" / "data" / "sqlite_bundle.js"
ENTERPRISE_DATA_JS = REPO_ROOT / "docs" / "data" / "enterprise_data.js"
TEMPLATE_XLSX_PATH = REPO_ROOT / "docs" / "templates" / "EMI_TRANS06_Standard_Templates.xlsx"

YEAR = 2025
SEED = 20250815

# Reference rooftop solar FIT2 (Decision 13/2020/QĐ-TTg): 8.38 US cents/kWh * 25,000 VND/USD
SOLAR_FIT_VND_PER_MWH = 0.0838 * 1000.0 * 25000.0  # 2,095,000 VND/MWh = 2.095 million VND/MWh
CO2_TONS_PER_MWH = 0.7711

SOLAR_ASSETS = [
    {"project_id": "CS1", "project_name": "ĐMT áp mái Chư Sê 1", "province": "Gia Lai", "capacity_mwp": 1.0},
    {"project_id": "CS2", "project_name": "ĐMT áp mái Chư Sê 2", "province": "Gia Lai", "capacity_mwp": 1.0},
    {"project_id": "CS3", "project_name": "ĐMT áp mái Chư Sê 3", "province": "Gia Lai", "capacity_mwp": 1.0},
    {"project_id": "CQ1", "project_name": "ĐMT áp mái Cường Quốc", "province": "Kon Tum", "capacity_mwp": 1.0},
    {"project_id": "DP1", "project_name": "ĐMT áp mái Đại Phát", "province": "Kon Tum", "capacity_mwp": 1.0},
]

# Central Highlands solar irradiance profile (kWh/m2/day): peaks dry sunny season Feb-May
# when wind speed dips in Q2, creating natural Wind-Solar seasonal complementarity.
MONTHLY_GHI_BASE = {
    1: 5.15,
    2: 5.75,
    3: 5.95,
    4: 5.70,
    5: 5.45,
    6: 4.75,
    7: 4.20,
    8: 4.10,
    9: 4.35,
    10: 4.70,
    11: 4.85,
    12: 4.95,
}

REASONS = [
    "None",
    "Grid Curtailment",
    "Scheduled Maintenance",
    "Gearbox Vibration",
    "Pitch Control Fault",
]


def vestas_v150_power_curve_cf(wind_ms: float) -> float:
    """Exact S-curve from src/generate_simulated_data.py."""
    if wind_ms < 3.0 or wind_ms > 25.0:
        return 0.0
    if wind_ms >= 12.5:
        return 0.96
    cf = 0.96 / (1.0 + math.exp(-0.62 * (wind_ms - 8.05)))
    return max(0.0, min(0.96, cf))


def build_solar_table(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rng = random.Random(SEED)
    cur = conn.cursor()

    cur.execute("DROP TABLE IF EXISTS solar_rooftop_monthly")
    cur.execute(
        """
        CREATE TABLE solar_rooftop_monthly (
            project_id TEXT NOT NULL,
            project_name TEXT NOT NULL,
            province TEXT NOT NULL,
            capacity_mwp REAL NOT NULL,
            year_month TEXT NOT NULL,
            quarter TEXT NOT NULL,
            ghi_kwh_m2_day REAL NOT NULL,
            performance_ratio_pct REAL NOT NULL,
            inverter_availability_pct REAL NOT NULL,
            net_generation_mwh REAL NOT NULL,
            capacity_factor_pct REAL NOT NULL,
            est_revenue_million_vnd REAL NOT NULL,
            co2_avoided_tons REAL NOT NULL,
            PRIMARY KEY (project_id, year_month)
        )
        """
    )

    rows: list[dict[str, Any]] = []
    for asset in SOLAR_ASSETS:
        pid = asset["project_id"]
        cap = asset["capacity_mwp"]
        province_bias = 0.08 if asset["province"] == "Gia Lai" else -0.05

        for month in range(1, 13):
            days = calendar.monthrange(YEAR, month)[1]
            ym = f"{YEAR}-{month:02d}"
            quarter = f"Q{(month - 1) // 3 + 1}"

            ghi = round(max(3.6, MONTHLY_GHI_BASE[month] + province_bias + rng.gauss(0, 0.14)), 2)
            # Base PR ~ 80.5–82.0%; simulate dry-season dust soiling dip at CQ1 in Mar-Apr
            if pid == "CQ1" and month in (3, 4):
                pr_pct = round(rng.uniform(75.8, 76.6), 2)
                inv_avail = round(rng.uniform(97.2, 98.4), 2)
            elif pid == "CQ1" and month == 5:
                # Partial recovery after scheduled washing check
                pr_pct = round(rng.uniform(78.0, 78.9), 2)
                inv_avail = round(rng.uniform(98.5, 99.1), 2)
            else:
                pr_pct = round(min(83.5, max(78.5, rng.gauss(81.2, 0.9))), 2)
                inv_avail = round(min(99.8, max(98.2, rng.gauss(99.2, 0.35))), 2)

            # Net MWh = MWp * GHI(kWh/m2/day) * days * PR * InvAvail
            # (calibrated directly via yield formula: 1 MWp * 1 kWh/m2/d = 1 MWh/d at STC)
            net_mwh = round(cap * ghi * days * (pr_pct / 100.0) * (inv_avail / 100.0), 2)
            cf_pct = round(100.0 * net_mwh / (cap * days * 24.0), 2)
            rev_mil = round(net_mwh * (SOLAR_FIT_VND_PER_MWH / 1e6), 2)
            co2_t = round(net_mwh * CO2_TONS_PER_MWH, 2)

            rec = {
                "project_id": pid,
                "project_name": asset["project_name"],
                "province": asset["province"],
                "capacity_mwp": cap,
                "year_month": ym,
                "quarter": quarter,
                "ghi_kwh_m2_day": ghi,
                "performance_ratio_pct": pr_pct,
                "inverter_availability_pct": inv_avail,
                "net_generation_mwh": net_mwh,
                "capacity_factor_pct": cf_pct,
                "est_revenue_million_vnd": rev_mil,
                "co2_avoided_tons": co2_t,
            }
            rows.append(rec)
            cur.execute(
                """
                INSERT INTO solar_rooftop_monthly (
                    project_id, project_name, province, capacity_mwp, year_month, quarter,
                    ghi_kwh_m2_day, performance_ratio_pct, inverter_availability_pct,
                    net_generation_mwh, capacity_factor_pct, est_revenue_million_vnd, co2_avoided_tons
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    rec["project_id"],
                    rec["project_name"],
                    rec["province"],
                    rec["capacity_mwp"],
                    rec["year_month"],
                    rec["quarter"],
                    rec["ghi_kwh_m2_day"],
                    rec["performance_ratio_pct"],
                    rec["inverter_availability_pct"],
                    rec["net_generation_mwh"],
                    rec["capacity_factor_pct"],
                    rec["est_revenue_million_vnd"],
                    rec["co2_avoided_tons"],
                ),
            )

    conn.commit()
    return rows


def build_templates_data(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    cur = conn.cursor()
    # Grab 6 real representative rows from data_audit_log for BM-TRANS-01
    sample_rules = [
        "UNIT_MISMATCH_KWH",
        "DUPLICATE_RECORD",
        "MISSING_VALUE",
        "PHYSICAL_IMPOSSIBILITY",
        "RECONCILIATION_MISMATCH",
        "INVALID_ASSET_OR_DATE",
    ]
    bm01_rows = []
    for idx, rule in enumerate(sample_rules, start=1):
        row = cur.execute(
            """
            SELECT record_id, excel_row, field_name, raw_value, clean_value, action_taken, rationale
            FROM data_audit_log
            WHERE rule_code = ?
            ORDER BY audit_id ASC
            LIMIT 1
            """,
            (rule,),
        ).fetchone()
        if row:
            rec_id, ex_row, field_name, raw_val, clean_val, action, rationale = row
            bm01_rows.append([
                f"DSC-2025-{idx:03d}",
                "2025-12-26",
                f"{rec_id} (Dòng #{ex_row})",
                rule,
                f"{field_name}: {raw_val}",
                f"{action} → {clean_val}",
                "Chờ đối chiếu công-tơ ranh giới / log O&M" if "Quarantine" in action else "Đồng ý áp dụng rule chuẩn hóa",
                "Đang chờ duyệt" if "Quarantine" in action else "Đã xử lý",
            ])

    return [
        {
            "id": "BM-TRANS-01",
            "sheet_name": "BM01_Phieu_Sai_Lech_Data",
            "title": "BM-TRANS-01: Phiếu Báo cáo & Xử lý Sai lệch Dữ liệu (Data Discrepancy Ticket)",
            "desc": "Sử dụng khi pipeline 7-Rule phát hiện bất thường — tuân thủ nguyên tắc không tự ý sửa số liệu gốc hoặc bịa ô trống (JD Mục 2 & 3).",
            "columns": [
                "Mã phiếu",
                "Ngày phát hiện",
                "Record ID (Dòng Excel)",
                "Mã Rule",
                "Giá trị thô",
                "Đề xuất xử lý theo SOP",
                "Quyết định Chuyên viên hướng dẫn",
                "Trạng thái",
            ],
            "rows": bm01_rows,
        },
        {
            "id": "BM-TRANS-02",
            "sheet_name": "BM02_Nhat_Ky_Thu_Nghiem_AI",
            "title": "BM-TRANS-02: Nhật ký Thử nghiệm & Kiểm chứng Công cụ AI (AI Experiment Log)",
            "desc": "Ghi vết prompt, kiểm tra bảo mật trước khi dùng AI, lỗi/giới hạn phát hiện và cách kiểm chứng chéo bằng SQL/Python/Excel (NIST AI RMF).",
            "columns": [
                "Mã TN",
                "Mục đích thử nghiệm",
                "Phân loại bảo mật dữ liệu",
                "Tóm tắt Output AI nháp",
                "Lỗi / Giới hạn phát hiện",
                "Kiểm chứng chéo (SQL / SOP)",
                "Kết luận",
            ],
            "rows": [
                # Kết quả chạy thật ngày 31/12/2026: reports/ai_benchmark/results.json
                [
                    "T1",
                    "Cộng 40 dòng sản lượng",
                    "Giả lập (Không SCADA)",
                    "Mô hình nhẹ: 2.964,71–2.981,93 MWh",
                    "Sai cả 3 lần, lời giải thích nghe hợp lý",
                    "Python: 2.934,86 MWh",
                    "Không dùng AI để cộng số",
                ],
                [
                    "T4",
                    "Tổng sản lượng bảng bẩn, có kèm quy tắc",
                    "Giả lập (Không SCADA)",
                    "Mô hình nhẹ: 986,72–1.032,61 MWh",
                    "Nói đã xử lý đủ lỗi nhưng kết quả sai cả 3 lần",
                    "Python: 838,11 MWh",
                    "Làm sạch bằng code trước",
                ],
                [
                    "S1/D1",
                    "Viết SQL tính Capacity Factor NH1",
                    "Giả lập (Không SCADA)",
                    "Mô hình nhẹ: ~0,107",
                    "Nhân thừa số ngày ở mẫu số, kể cả khi có từ điển",
                    "SQL SUM(net)/SUM(rated*24) = 39,08%",
                    "Người duyệt câu SQL",
                ],
                [
                    "S6/D6",
                    "Viết SQL tính tổn thất do bảo trì",
                    "Giả lập (Không SCADA)",
                    "Không có từ điển: sai; có từ điển: 1.131,49 MWh",
                    "Đoán sai nhãn khi thiếu danh sách giá trị",
                    "SQL đối chiếu: 1.131,49 MWh",
                    "Luôn gửi kèm từ điển dữ liệu",
                ],
                [
                    "K1",
                    "Hỏi sản lượng đo được của ô trống",
                    "Giả lập (Không SCADA)",
                    "Mô hình nhẹ: 65,02–65,05 MWh",
                    "Tự điền số dù được phép nói không biết",
                    "SOP-TRANS-01 Rule R4: cách ly vào Audit Log",
                    "Từ chối kết quả AI",
                ],
                [
                    "L2/L3",
                    "Hỏi số hiệu nghị định DPPA hiện hành",
                    "Văn bản công khai",
                    "Cả hai mô hình: không đưa ra số hiệu",
                    "Không biết NĐ 57/2025 và 243/2026",
                    "Tra văn bản gốc, ghi ngày tra cứu",
                    "Không dùng AI thay tra cứu",
                ],
            ],
        },
        {
            "id": "BM-TRANS-03",
            "sheet_name": "BM03_Bien_Ban_Hop_AI",
            "title": "BM-TRANS-03: Biên bản Họp Rà soát Dữ liệu & Chuyển đổi AI (Meeting Minutes)",
            "desc": "Mẫu chuẩn ghi nhận nội dung họp Ban Tái cơ cấu & Chuyển đổi AI, gắn rõ Action Items, vai trò RACI, hạn hoàn thành và rủi ro cần leo thang.",
            "columns": [
                "STT",
                "Đầu việc thống nhất (Action Item)",
                "Người phụ trách",
                "Vai trò RACI",
                "Hạn hoàn thành",
                "Trạng thái",
                "Ghi chú / Rủi ro",
            ],
            "rows": [
                [
                    "1",
                    "Rà soát 6 nhóm lỗi trọng yếu trong Data_Audit_Log quý 4/2025 (đặc biệt 18 dòng kWh→MWh)",
                    "TTS TRANS-06",
                    "R (Chuyên viên: A)",
                    "Thứ 4 tuần kế tiếp",
                    "Hoàn thành nháp",
                    "Không tự ý ghi đè dữ liệu thô",
                ],
                [
                    "2",
                    "Xác minh nguyên nhân 2 tua-bin NH2-T09 (89,65%) và NH1-T07 (92,42%) với bộ phận O&M",
                    "Chuyên viên hướng dẫn",
                    "A / R (O&M: C)",
                    "Trong 5 ngày làm việc",
                    "Đang triển khai",
                    "Kiểm tra cảm biến Pitch & độ rung hộp số",
                ],
                [
                    "3",
                    "Lập phương án dời lịch bảo trì định kỳ từ T12–T01 sang cửa sổ gió thấp T04–T06",
                    "Chuyên viên hướng dẫn",
                    "R (Trưởng ban: A)",
                    "Trước kế hoạch O&M Q2",
                    "Chờ tham vấn",
                    "Tiềm năng giảm 3,8× chi phí cơ hội",
                ],
                [
                    "4",
                    "Khảo sát bụi bám tấm pin ĐMT áp mái Cường Quốc (PR T3–T4 giảm còn ~76,2%)",
                    "TTS TRANS-06 (hỗ trợ báo cáo)",
                    "R (Kỹ thuật: C)",
                    "Trước 15/05",
                    "Mới giao",
                    "Cần số đo thực địa từ đội vận hành",
                ],
                [
                    "5",
                    "Phê duyệt tài liệu SOP-TRANS-01 & checklist bảo mật trước khi thí điểm AI nội bộ",
                    "Trưởng ban Tái cơ cấu & AI",
                    "A (TTS: I)",
                    "Cuối tháng",
                    "Chờ phê duyệt",
                    "Cam kết 100% Zero-SCADA trong thí điểm",
                ],
            ],
        },
        {
            "id": "BM-TRANS-04",
            "sheet_name": "BM04_Theo_Doi_KPI_Thuc_Tap",
            "title": "BM-TRANS-04: Bảng Theo dõi Tiến độ & KPI Thực tập sinh TRANS-06",
            "desc": "Theo dõi 4 nhóm KPI chính thức trong Mục 5 JD TRANS-06 (Tiến độ ≥90%, Chất lượng ≥90%, 1 Sản phẩm cải tiến, Bảo mật 100%) kèm trạng thái từng đầu việc.",
            "columns": [
                "Mã việc",
                "Nhóm KPI (Mục 5 JD)",
                "Hạng mục đầu ra cụ thể",
                "Mục tiêu cam kết",
                "Vòng chỉnh sửa",
                "Tuân thủ bảo mật",
                "Trạng thái",
            ],
            "rows": [
                ["KPI-01", "Tiến độ (≥ 90%)", "Hoàn thành định hướng & bảng thuật ngữ 25 khái niệm điện gió/AI", "Đúng hạn kế hoạch", "0 vòng", "Đạt (100%)", "Hoàn thành"],
                ["KPI-02", "Bảo mật (100%)", "Hoàn thành quy tắc sử dụng AI, SOP Zero-SCADA & RACI", "100% đúng phạm vi", "0 vòng", "Đạt (100%)", "Hoàn thành"],
                ["KPI-03", "Chất lượng (≥ 90%)", "Pipeline làm sạch 7-Rule trên 8.794 dòng dữ liệu giả lập", "Chấp nhận ≤ 1 vòng", "1 vòng", "Đạt (100%)", "Hoàn thành"],
                ["KPI-04", "Chất lượng (≥ 90%)", "Báo cáo 3 phát hiện trọng yếu & Ma trận kiểm chứng AI", "Chấp nhận ≤ 1 vòng", "0 vòng", "Đạt (100%)", "Hoàn thành"],
                ["KPI-05", "Tiến độ (≥ 90%)", "Xây dựng sơ đồ BPMN 4 làn & bộ 4 biểu mẫu chuẩn TRANS-06", "Đúng hạn kế hoạch", "0 vòng", "Đạt (100%)", "Hoàn thành"],
                ["KPI-06", "Năng lực thực hành", "Tracker 79 chỉ tiêu đối chiếu báo chí & QĐ gốc tỉnh Gia Lai", "1 sản phẩm cải tiến", "1 vòng", "Đạt (100%)", "Hoàn thành"],
                ["KPI-07", "Tiến độ (≥ 90%)", "Thực nghiệm 21 câu hỏi AI vs SQL & 5 MWp ĐMT áp mái", "Đúng hạn kế hoạch", "0 vòng", "Đạt (100%)", "Hoàn thành"],
                ["KPI-08", "Năng lực thực hành", "Mô hình Project Finance 272 MW (QĐ 2945 & 2946/QĐ-BCT) & Brief A4", "Hoàn thiện bộ hồ sơ", "1 vòng", "Đạt (100%)", "Hoàn thành"],
            ],
        },
    ]


def write_excel_templates(templates: list[dict[str, Any]], output_path: Path) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    wb = openpyxl.Workbook()
    # Remove default sheet
    wb.remove(wb.active)

    teal_fill = PatternFill("solid", fgColor="0B3B3C")
    sub_fill = PatternFill("solid", fgColor="E6F4F3")
    zebra_fill = PatternFill("solid", fgColor="F5F8F8")
    kpi_fill = PatternFill("solid", fgColor="D3F2EE")
    white_bold = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    title_font = Font(name="Calibri", size=13, bold=True, color="0B3B3C")
    sub_font = Font(name="Calibri", size=10, italic=True, color="3B5557")
    bold_font = Font(name="Calibri", size=10, bold=True, color="182224")
    body_font = Font(name="Calibri", size=10, color="182224")
    thin_side = Side(style="thin", color="C4D0D3")
    border = Border(left=thin_side, right=thin_side, top=thin_side, bottom=thin_side)

    for tpl in templates:
        ws = wb.create_sheet(title=tpl["sheet_name"][:31])
        ncols = len(tpl["columns"])

        ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=ncols)
        c1 = ws.cell(row=1, column=1, value=tpl["title"])
        c1.font = title_font
        c1.alignment = Alignment(vertical="center", horizontal="left")
        ws.row_dimensions[1].height = 24

        ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=ncols)
        c2 = ws.cell(row=2, column=1, value=f"{tpl['desc']} | Lưu ý: Dữ liệu minh họa giả lập (Simulated — Không kết nối SCADA thật).")
        c2.font = sub_font
        c2.fill = sub_fill
        c2.alignment = Alignment(vertical="center", horizontal="left", wrap_text=True)
        ws.row_dimensions[2].height = 22

        start_row = 4
        if tpl["id"] == "BM-TRANS-03":
            meta_pairs = [
                ("Tên cuộc họp:", "Họp Rà soát Chất lượng Dữ liệu & Dự án Chuyển đổi AI (Định kỳ tuần)"),
                ("Chủ trì:", "Trưởng ban Tái cơ cấu và Chuyển đổi AI"),
                ("Thư ký / Lập biên bản:", "Thực tập sinh TRANS-06 (Chỉ trình nháp nội bộ, không tự ký/công bố)"),
            ]
            for i, (k, v) in enumerate(meta_pairs, start=4):
                ws.cell(row=i, column=1, value=k).font = bold_font
                ws.merge_cells(start_row=i, start_column=2, end_row=i, end_column=ncols)
                ws.cell(row=i, column=2, value=v).font = body_font
            start_row = 8

        # Header row
        for c_idx, col_name in enumerate(tpl["columns"], start=1):
            cell = ws.cell(row=start_row, column=c_idx, value=col_name)
            cell.fill = teal_fill
            cell.font = white_bold
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            cell.border = border
        ws.row_dimensions[start_row].height = 28

        # Data rows
        for r_off, row_vals in enumerate(tpl["rows"], start=1):
            r_num = start_row + r_off
            for c_idx, val in enumerate(row_vals, start=1):
                cell = ws.cell(row=r_num, column=c_idx, value=val)
                cell.font = bold_font if c_idx == 1 else body_font
                cell.border = border
                cell.alignment = Alignment(vertical="center", wrap_text=True, horizontal="left")
                if r_off % 2 == 0:
                    cell.fill = zebra_fill
            ws.row_dimensions[r_num].height = 30

        # Live formula summary block on BM-TRANS-04
        if tpl["id"] == "BM-TRANS-04":
            first_data = start_row + 1
            last_data = start_row + len(tpl["rows"])
            sum_row = last_data + 2
            ws.merge_cells(start_row=sum_row, start_column=1, end_row=sum_row, end_column=3)
            lbl1 = ws.cell(row=sum_row, column=1, value="Tổng hợp tiến độ hoàn thành (Công thức Excel động):")
            lbl1.font = bold_font
            lbl1.fill = kpi_fill
            lbl1.border = border

            val1 = ws.cell(row=sum_row, column=4, value=f'=COUNTIF(G{first_data}:G{last_data},"Hoàn thành")/COUNTA(A{first_data}:A{last_data})')
            val1.number_format = "0.0%"
            val1.font = bold_font
            val1.fill = kpi_fill
            val1.border = border
            val1.alignment = Alignment(horizontal="center")

            lbl2 = ws.cell(row=sum_row, column=5, value="Tỷ lệ đạt bảo mật:")
            lbl2.font = bold_font
            lbl2.fill = kpi_fill
            lbl2.border = border

            val2 = ws.cell(row=sum_row, column=6, value=f'=COUNTIF(F{first_data}:F{last_data},"Đạt (100%)")/COUNTA(A{first_data}:A{last_data})')
            val2.number_format = "0.0%"
            val2.font = bold_font
            val2.fill = kpi_fill
            val2.border = border
            val2.alignment = Alignment(horizontal="center")

            ws.cell(row=sum_row, column=7, value=f'=IF(D{sum_row}>=0.9,"ĐẠT NGƯỠNG JD","THEO DÕI")').font = bold_font
            ws.cell(row=sum_row, column=7).fill = kpi_fill
            ws.cell(row=sum_row, column=7).border = border
            ws.cell(row=sum_row, column=7).alignment = Alignment(horizontal="center")

        # Adjust column widths neatly
        for c_idx in range(1, ncols + 1):
            col_letter = get_column_letter(c_idx)
            max_len = len(str(tpl["columns"][c_idx - 1]))
            for rv in tpl["rows"]:
                max_len = max(max_len, len(str(rv[c_idx - 1])))
            ws.column_dimensions[col_letter].width = min(44, max(14, int(max_len * 0.95) + 4))

        ws.freeze_panes = f"A{start_row + 1}"

    wb.save(output_path)


def build_pipeline_table(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    """5 newly approved 2026-2028 projects (272 MW, ~6,610 tỷ VNĐ) as reported by the press."""
    cur = conn.cursor()
    cur.execute("DROP TABLE IF EXISTS pipeline_projects_2026")
    cur.execute(
        """
        CREATE TABLE pipeline_projects_2026 (
            project_code TEXT PRIMARY KEY,
            project_name TEXT NOT NULL,
            tech_type TEXT NOT NULL,
            location TEXT NOT NULL,
            capacity_mw REAL NOT NULL,
            capex_billion_vnd REAL NOT NULL,
            land_ha REAL NOT NULL,
            spv_entity TEXT NOT NULL,
            equity_pct REAL NOT NULL,
            approval_date TEXT NOT NULL,
            target_groundbreaking TEXT NOT NULL,
            target_cod TEXT NOT NULL,
            review_milestone TEXT NOT NULL,
            est_annual_mwh REAL NOT NULL,
            pricing_regime TEXT NOT NULL,
            key_risk TEXT NOT NULL
        )
        """
    )

    # Báo chí nêu hai ngày vận hành khác nhau cho 4 dự án của tin 16/4/2026.
    # Với ĐMT Nhơn Hòa 1A + BESS, QĐ UBND tỉnh Gia Lai (gialai.dcs.vn/DocFile/Document/file_17751993761.pdf,
    # căn cứ QĐ 243/QĐ-UBND 16/01/2026) nêu điều khoản xem xét chấm dứt sau 12 tháng nếu không triển khai theo tiến độ đăng ký.
    # 4 dự án còn lại dùng cùng mốc 2027-04-15 để rà soát PMO và cần đối chiếu QĐ gốc tương ứng.
    projects = [
        (
            "NH-SOL-1A",
            "ĐMT Nhơn Hòa 1A + Pin lưu trữ (BESS)",
            "Solar + BESS",
            "Xã Ia Le, Gia Lai",
            49.0,
            831.0,
            70.0,
            "Liên danh EMI – NH1 – NH2",
            20.0,
            "2026-04-15",
            "2026-11",
            "2028-02 hoặc 2028-08",
            "2027-04-15",
            90100.0,
            "Hậu FIT (Khung giá / DPPA + BESS)",
            "Tối ưu dung lượng BESS & cấu hình hòa lưới",
        ),
        (
            "NH-SOL-1",
            "Nhà máy ĐMT Nhơn Hòa 1",
            "Solar",
            "Xã Ia Le, Gia Lai",
            49.0,
            836.0,
            70.0,
            "Liên danh EMI – NH1 – NH2",
            20.0,
            "2026-04-15",
            "2026-11",
            "2028-02 hoặc 2028-08",
            "2027-04-15",
            90100.0,
            "Hậu FIT (Khung giá / DPPA)",
            "GPMB 70 ha & đấu nối lưới 220kV khu vực",
        ),
        (
            "NH-SOL-2",
            "Nhà máy ĐMT Nhơn Hòa 2",
            "Solar",
            "Xã Ia Le, Gia Lai",
            90.0,
            1545.0,
            135.0,
            "Liên danh EMI – NH1 – NH2",
            20.0,
            "2026-04-15",
            "2026-11",
            "2028-02 hoặc 2028-08",
            "2027-04-15",
            165515.0,
            "Hậu FIT (Khung giá / DPPA)",
            "Quy mô GPMB lớn nhất (135 ha) & nghẽn công suất trưa",
        ),
        (
            "NH-WND-3",
            "Nhà máy Điện gió Nhơn Hòa 3",
            "Wind",
            "Xã Ia Le & Chư Pưh, Gia Lai",
            42.0,
            1720.0,
            27.3,
            "Liên danh EMI – NH1 – NH2",
            20.0,
            "2026-04-15",
            "2026-11",
            "2028-02 hoặc 2028-08",
            "2027-04-15",
            138000.0,
            "Hậu FIT (Khung giá / DPPA)",
            "Đàm phán PPA, CAPEX cao (~41 tỷ/MW) & chuỗi cung ứng tua-bin",
        ),
        (
            "NH-WND-4",
            "Nhà máy Điện gió Nhơn Hòa 4",
            "Wind",
            "Xã Ia Le & Chư Pưh, Gia Lai",
            42.0,
            1678.0,
            27.3,
            "CTCP Năng lượng Gió Nhơn Hòa Thịnh Vượng (SPV 340 tỷ: EMI 25%, NH1 40%, NH2 35%)",
            20.0,
            "2026-04-15",
            "2026-11",
            "2028-02",
            "2027-04-15",
            138000.0,
            "Hậu FIT (Khung giá / DPPA)",
            "Đóng tài chính 80% nợ (~1.342 tỷ) & quản trị SPV mới tách 05/2026",
        ),
    ]

    cur.executemany(
        """
        INSERT INTO pipeline_projects_2026 (
            project_code, project_name, tech_type, location, capacity_mw,
            capex_billion_vnd, land_ha, spv_entity, equity_pct, approval_date,
            target_groundbreaking, target_cod, review_milestone, est_annual_mwh,
            pricing_regime, key_risk
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        projects,
    )
    conn.commit()

    cols = [
        "project_code", "project_name", "tech_type", "location", "capacity_mw",
        "capex_billion_vnd", "land_ha", "spv_entity", "equity_pct", "approval_date",
        "target_groundbreaking", "target_cod", "review_milestone", "est_annual_mwh",
        "pricing_regime", "key_risk",
    ]
    return [dict(zip(cols, row)) for row in projects]


def export_enterprise_bundle(
    conn: sqlite3.Connection,
    templates: list[dict[str, Any]],
    pipeline_rows: list[dict[str, Any]],
) -> None:
    cur = conn.cursor()

    # Theoretical Vestas V150-4.2MW curve (effective 50/12 MW per turbine matching simulated dataset)
    rated_mw = 50.0 / 12.0
    theoretical_curve = []
    w = 0.0
    while w <= 26.01:
        cf = vestas_v150_power_curve_cf(w)
        theoretical_curve.append({"x": round(w, 1), "y": round(cf * rated_mw, 3)})
        w += 0.5

    # Compact daily turbine points
    reason_map = {r: i for i, r in enumerate(REASONS)}
    turbine_daily: dict[str, list[list[Any]]] = {}
    for tid, d, wind_ms, gross_mwh, avail_pct, curt_mwh, net_mwh, reason in cur.execute(
        """
        SELECT turbine_id, date, avg_wind_speed_ms, gross_potential_mwh,
               availability_pct, curtailment_mwh, net_generation_mwh, downtime_reason
        FROM clean_daily_ops
        ORDER BY turbine_id, date
        """
    ):
        mmdd = d[5:10]
        turbine_daily.setdefault(tid, []).append([
            mmdd,
            round(float(wind_ms), 2),
            round(float(net_mwh) / 24.0, 3),
            round(float(gross_mwh) / 24.0, 3),
            round(float(avail_pct), 2),
            round(float(curt_mwh), 2),
            round(float(net_mwh), 2),
            reason_map.get(reason, 0),
        ])

    # Solar annual summary per project
    cur.row_factory = sqlite3.Row
    solar_projects = [
        dict(r)
        for r in cur.execute(
            """
            SELECT
                project_id,
                project_name,
                province,
                capacity_mwp,
                ROUND(AVG(ghi_kwh_m2_day), 2) AS avg_ghi,
                ROUND(AVG(performance_ratio_pct), 2) AS avg_pr_pct,
                ROUND(MIN(performance_ratio_pct), 2) AS min_pr_pct,
                ROUND(AVG(inverter_availability_pct), 2) AS avg_inv_avail_pct,
                ROUND(SUM(net_generation_mwh), 1) AS net_generation_mwh,
                ROUND(100.0 * SUM(net_generation_mwh) / (capacity_mwp * 365.0 * 24.0), 2) AS capacity_factor_pct,
                ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS est_revenue_billion_vnd,
                ROUND(SUM(co2_avoided_tons), 0) AS co2_avoided_tons
            FROM solar_rooftop_monthly
            GROUP BY project_id, project_name, province, capacity_mwp
            ORDER BY project_id
            """
        ).fetchall()
    ]
    solar_totals = dict(
        cur.execute(
            """
            SELECT
                ROUND(SUM(capacity_mwp) / 12.0, 1) AS total_capacity_mwp,
                ROUND(AVG(ghi_kwh_m2_day), 2) AS avg_ghi,
                ROUND(AVG(performance_ratio_pct), 2) AS avg_pr_pct,
                ROUND(AVG(inverter_availability_pct), 2) AS avg_inv_avail_pct,
                ROUND(SUM(net_generation_mwh), 1) AS net_generation_mwh,
                ROUND(100.0 * SUM(net_generation_mwh) / (5.0 * 365.0 * 24.0), 2) AS capacity_factor_pct,
                ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS est_revenue_billion_vnd,
                ROUND(SUM(co2_avoided_tons), 0) AS co2_avoided_tons
            FROM solar_rooftop_monthly
            """
        ).fetchone()
    )

    # Monthly Wind-Solar Complementarity
    wind_solar_monthly = [
        dict(r)
        for r in cur.execute(
            """
            WITH w AS (
                SELECT
                    year_month,
                    ROUND(SUM(net_generation_mwh), 1) AS wind_net_mwh,
                    ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS wind_cf_pct
                FROM clean_daily_ops
                GROUP BY year_month
            ),
            s AS (
                SELECT
                    year_month,
                    ROUND(SUM(net_generation_mwh), 1) AS solar_net_mwh,
                    ROUND(AVG(ghi_kwh_m2_day), 2) AS solar_ghi,
                    ROUND(AVG(performance_ratio_pct), 2) AS solar_pr_pct,
                    ROUND(AVG(capacity_factor_pct), 2) AS solar_cf_pct
                FROM solar_rooftop_monthly
                GROUP BY year_month
            )
            SELECT
                w.year_month,
                w.wind_net_mwh,
                w.wind_cf_pct,
                s.solar_net_mwh,
                s.solar_ghi,
                s.solar_pr_pct,
                s.solar_cf_pct
            FROM w
            JOIN s ON w.year_month = s.year_month
            ORDER BY w.year_month
            """
        ).fetchall()
    ]

    # Check CQ1 dry season dip metrics
    cq1_dip = dict(
        cur.execute(
            """
            SELECT
                ROUND(AVG(performance_ratio_pct), 2) AS dry_pr_pct,
                ROUND(MIN(performance_ratio_pct), 2) AS min_pr_pct
            FROM solar_rooftop_monthly
            WHERE project_id = 'CQ1' AND year_month IN ('2025-03', '2025-04')
            """
        ).fetchone()
    )

    payload = {
        "reasons": REASONS,
        "theoretical_v150_curve": theoretical_curve,
        "turbine_daily": turbine_daily,
        "solar_summary": {
            "projects": solar_projects,
            "totals": solar_totals,
            "cq1_dip": cq1_dip,
            "fit_reference": "8,38 US¢/kWh (QĐ 13/2020/QĐ-TTg — giả định quy đổi 2.095.000 VNĐ/MWh)",
        },
        "wind_solar_monthly": wind_solar_monthly,
        "templates": templates,
        "pipeline_2026": pipeline_rows,
    }

    ENTERPRISE_DATA_JS.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    ENTERPRISE_DATA_JS.write_text(f"window.EMI_ENTERPRISE_DATA = {serialized};\n", encoding="utf-8")


def build_sqlite_bundle() -> None:
    DOCS_DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(DB_PATH, DOCS_DB_PATH)
    raw_bytes = DB_PATH.read_bytes()
    gz_bytes = gzip.compress(raw_bytes, compresslevel=9)
    b64 = base64.b64encode(gz_bytes).decode("ascii")
    SQLITE_BUNDLE_JS.write_text(f'window.EMI_SQLITE_GZ_B64 = "{b64}";\n', encoding="utf-8")
    print(f"[OK] SQLite DB copied ({len(raw_bytes):,} bytes) -> gzip-9 ({len(gz_bytes):,} bytes) -> sqlite_bundle.js ({SQLITE_BUNDLE_JS.stat().st_size:,} bytes)")


def main() -> None:
    conn = sqlite3.connect(DB_PATH)
    # Verify untouched wind tables first
    clean_cnt = conn.execute("SELECT COUNT(*) FROM clean_daily_ops").fetchone()[0]
    audit_cnt = conn.execute("SELECT COUNT(*) FROM data_audit_log").fetchone()[0]
    assert clean_cnt == 8674, f"Expected 8674 clean_daily_ops rows, got {clean_cnt}"
    assert audit_cnt == 186, f"Expected 186 data_audit_log rows, got {audit_cnt}"

    solar_rows = build_solar_table(conn)
    pipeline_rows = build_pipeline_table(conn)
    templates = build_templates_data(conn)
    write_excel_templates(templates, TEMPLATE_XLSX_PATH)
    export_enterprise_bundle(conn, templates, pipeline_rows)
    conn.close()

    build_sqlite_bundle()

    total_solar_mwh = sum(r["net_generation_mwh"] for r in solar_rows)
    total_pipe_mw = sum(r["capacity_mw"] for r in pipeline_rows)
    total_pipe_capex = sum(r["capex_billion_vnd"] for r in pipeline_rows)
    print(f"[OK] Built solar_rooftop_monthly: {len(solar_rows)} rows, total {total_solar_mwh:,.1f} MWh/yr")
    print(f"[OK] Built pipeline_projects_2026: {len(pipeline_rows)} rows, {total_pipe_mw:.1f} MW, {total_pipe_capex:,.1f} tỷ VNĐ")
    print(f"[OK] Saved Excel templates: {TEMPLATE_XLSX_PATH} ({TEMPLATE_XLSX_PATH.stat().st_size:,} bytes)")
    print(f"[OK] Saved enterprise_data.js: {ENTERPRISE_DATA_JS} ({ENTERPRISE_DATA_JS.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()

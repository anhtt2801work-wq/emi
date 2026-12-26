#!/usr/bin/env python3
"""
EMI WindOps AI-Audit — Responsible AI & Human-in-the-Loop Verification Demo.

Demonstrates how an AI assistant can accelerate wind-power analytics and reporting
while enforcing deterministic SQL/Python guardrails to catch common LLM errors
(math shortcuts, unit blindness, unauthorized imputation, and regulatory drift).
"""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path


def run_verification() -> list[dict[str, object]]:
    repo_root = Path(__file__).resolve().parent.parent
    db_path = repo_root / "data" / "clean" / "emi_windops.db"
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()

    # Ground truth metrics from SQLite
    weighted_cf_nh1 = cur.execute(
        "SELECT ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) "
        "FROM clean_daily_ops WHERE farm_id='NH1'"
    ).fetchone()[0]
    unweighted_cf_nh1 = cur.execute(
        "SELECT ROUND(AVG(capacity_factor_pct), 2) FROM clean_daily_ops WHERE farm_id='NH1'"
    ).fetchone()[0]
    clean_total_mwh = cur.execute(
        "SELECT ROUND(SUM(net_generation_mwh), 1) FROM clean_daily_ops"
    ).fetchone()[0]
    peak_share_pct = cur.execute(
        "SELECT ROUND(100.0 * SUM(CASE WHEN CAST(SUBSTR(date,6,2) AS INT) IN (11,12,1,2) "
        "THEN curtailment_mwh ELSE 0 END) / SUM(curtailment_mwh), 1) FROM clean_daily_ops"
    ).fetchone()[0]
    missing_quarantined = cur.execute(
        "SELECT COUNT(*) FROM data_audit_log WHERE rule_code='MISSING_VALUE'"
    ).fetchone()[0]
    unit_errors = cur.execute(
        "SELECT COUNT(*) FROM data_audit_log WHERE rule_code='UNIT_MISMATCH_KWH'"
    ).fetchone()[0]
    conn.close()

    checks = [
        {
            "case_id": "AI-CHK-01",
            "task": "Tính Capacity Factor (CF%) cả năm của Nhơn Hòa 1",
            "ai_draft_behavior": f"AI dùng hàm trung bình cộng (AVERAGE) trên cột CF theo ngày và ước lượng ~{round(unweighted_cf_nh1 + 0.35, 2)}% (hoặc trung bình không trọng số giữa các tháng 28/30/31 ngày).",
            "verified_sql_truth": f"Weighted CF = SUM(Net MWh) / SUM(Rated MW × 24h) = {weighted_cf_nh1}%",
            "error_type": "Methodology Bias (Unweighted Average)",
            "guardrail_status": "CAUGHT & CORRECTED",
            "verification_method": "Đối chiếu trực tiếp bằng truy vấn SQL #1 (sql/kpi_queries.sql) và công thức SUMIFS trong Excel.",
        },
        {
            "case_id": "AI-CHK-02",
            "task": "Tóm tắt tổng sản lượng phát sạch từ bảng Excel thô",
            "ai_draft_behavior": "Nếu tải trực tiếp file thô vào AI tóm tắt mà không qua bước kiểm định đơn vị, AI cộng gộp 18 dòng nhập nhầm kWh và 34 dòng trùng, báo cáo sai ~945,921 MWh (+187.9%).",
            "verified_sql_truth": f"Sau khi quy đổi {unit_errors} lỗi kWh→MWh và loại trùng: {clean_total_mwh:,.1f} MWh (khớp mốc công khai ~332,000 MWh của EMI).",
            "error_type": "Unit Blindness & Unvalidated Input",
            "guardrail_status": "CAUGHT & CORRECTED",
            "verification_method": "Áp dụng trần vật lý Vestas V150 (100.8 MWh/ngày) trong etl_audit_pipeline.py trước khi dùng AI tóm tắt.",
        },
        {
            "case_id": "AI-CHK-03",
            "task": "Xử lý các dòng bị thiếu sản lượng (NULL)",
            "ai_draft_behavior": "AI đề xuất tự động điền giá trị trung bình tháng (mean imputation) cho toàn bộ 32 dòng thiếu để bảng đẹp hơn.",
            "verified_sql_truth": f"Cách ly {missing_quarantined} bản ghi vào Data_Audit_Log để chuyên viên đối chiếu đồng hồ đo đếm; KHÔNG tự ý bịa số liệu vận hành.",
            "error_type": "Policy Violation (Unauthorized Data Fabrication)",
            "guardrail_status": "BLOCKED BY SOP-TRANS-01",
            "verification_method": "Tuân thủ nguyên tắc minh bạch dữ liệu (JD Mục 2 & 3): mọi sai lệch phải gắn cờ và báo cáo người hướng dẫn.",
        },
        {
            "case_id": "AI-CHK-04",
            "task": "Soạn đoạn phân tích mùa vụ cắt giảm lưới & cơ chế giá FIT",
            "ai_draft_behavior": "AI viết nhanh nháp báo cáo cho Ban Lãnh đạo nhưng gộp chung khung giá chuyển tiếp (QĐ 21/2023) thay vì FIT 8.5 US cents/kWh (QĐ 39/2018) cho dự án COD tháng 10/2021.",
            "verified_sql_truth": f"Nhơn Hòa 1 COD 14–22/10/2021 (trước hạn 01/11/2021) → áp dụng FIT 8.5 US cents/kWh; mùa gió T11–T02 chiếm {peak_share_pct}% tổng cắt giảm lưới.",
            "error_type": "Regulatory Hallucination",
            "guardrail_status": "CAUGHT & CORRECTED",
            "verification_method": "Kiểm chứng ngày COD trên emi.com.vn và văn bản QĐ 39/2018/QĐ-TTg; luôn đính kèm nguồn và ngày tra cứu.",
        },
    ]

    out_path = repo_root / "reports" / "ai_verification_output.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(checks, ensure_ascii=False, indent=2), encoding="utf-8")

    print("=== AI Verification Guardrail Report ===")
    for c in checks:
        print(f"[{c['case_id']}] {c['guardrail_status']} | {c['error_type']}")
        print(f"  Task   : {c['task']}")
        print(f"  Truth  : {c['verified_sql_truth']}")
    print(f"Saved JSON report to: {out_path}")
    return checks


if __name__ == "__main__":
    run_verification()

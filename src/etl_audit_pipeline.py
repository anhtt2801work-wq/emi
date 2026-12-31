#!/usr/bin/env python3
"""
EMI WindOps AI-Audit — Deterministic Data Cleaning, Audit & Reporting Pipeline.

Reads raw synthetic Excel data, applies 7 transparent Data Quality Rules, logs every
anomaly into an Audit Log (never silently fabricating missing/corrupted values),
loads SQLite for SQL verification, writes a formula-driven Clean Excel workbook,
and generates JSON data for the GitHub Pages interactive dashboard.
"""

from __future__ import annotations

import datetime as dt
import json
import re
import shutil
import sqlite3
import subprocess
import tempfile
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

VALID_TURBINES = {
    f"{farm}-T{idx:02d}": farm
    for farm in ("NH1", "NH2")
    for idx in range(1, 13)
}
FARM_NAMES = {
    "NH1": "Nhơn Hòa 1 Wind Farm",
    "NH2": "Nhơn Hòa 2 Wind Farm",
}
CANONICAL_REASONS = {
    "none": "None",
    "n/a": "None",
    "": "None",
    "grid curtailment": "Grid Curtailment",
    "grid_curtailment": "Grid Curtailment",
    "grid curtail": "Grid Curtailment",
    "cat giam luoi": "Grid Curtailment",
    "scheduled maintenance": "Scheduled Maintenance",
    "bao tri dinh ky": "Scheduled Maintenance",
    "scheduled_maint": "Scheduled Maintenance",
    "maint - planned": "Scheduled Maintenance",
    "gearbox vibration": "Gearbox Vibration",
    "gearbox_vib": "Gearbox Vibration",
    "gearbox fault": "Gearbox Vibration",
    "pitch control fault": "Pitch Control Fault",
    "pitch_fault": "Pitch Control Fault",
    "pitch control": "Pitch Control Fault",
    "minor sensor fault": "Minor Sensor Fault",
    "grid trip": "Grid Trip",
}

FIT_VND_PER_KWH = 2125.0  # 8.5 US cents/kWh * 25,000 VND/USD
FIT_MILLION_VND_PER_MWH = 2.125
CO2_TONS_PER_MWH = 0.7711
MAX_DAILY_MWH_VESTAS_V150 = 100.8  # 4.2 MW * 24h


def parse_and_normalize_date(raw_val: Any) -> tuple[str | None, bool]:
    """Return (ISO date string or None, was_reformatted)."""
    if raw_val is None:
        return None, False
    if isinstance(raw_val, (dt.datetime, dt.date)):
        return raw_val.strftime("%Y-%m-%d"), False
    s = str(raw_val).strip()
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", s):
        try:
            dt.date.fromisoformat(s)
            return s, False
        except ValueError:
            return None, False
    for fmt in ("%d/%m/%Y", "%Y.%m.%d", "%Y/%m/%d", "%d-%m-%Y"):
        try:
            parsed = dt.datetime.strptime(s, fmt).date()
            return parsed.isoformat(), True
        except ValueError:
            continue
    return None, False


def normalize_turbine(raw_val: Any) -> tuple[str | None, bool]:
    """Return (canonical turbine_id or None, was_reformatted)."""
    if raw_val is None:
        return None, False
    orig = str(raw_val)
    cleaned = orig.strip().upper().replace("_", "-")
    if cleaned in VALID_TURBINES:
        return cleaned, (cleaned != orig)
    return None, False


def normalize_reason(raw_val: Any) -> tuple[str, bool]:
    orig = "" if raw_val is None else str(raw_val)
    key = orig.strip().lower()
    if key in CANONICAL_REASONS:
        canon = CANONICAL_REASONS[key]
        return canon, (canon != orig)
    return orig.strip(), (orig.strip() != orig)


def to_float(val: Any) -> float | None:
    if val is None or str(val).strip() == "":
        return None
    try:
        return float(val)
    except (ValueError, TypeError):
        return None


def load_raw_excel(path: Path) -> list[dict[str, Any]]:
    wb = openpyxl.load_workbook(path, data_only=True)
    ws = wb["Raw_Daily_Ops"]
    rows_iter = ws.iter_rows(values_only=True)
    headers = [str(h) for h in next(rows_iter)]
    records: list[dict[str, Any]] = []
    for row_num, values in enumerate(rows_iter, start=2):
        rec = dict(zip(headers, values))
        rec["_excel_row"] = row_num
        records.append(rec)
    return records


def run_cleaning_and_audit(
    raw_records: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], list[dict[str, Any]], dict[str, Any]]:
    clean_records: list[dict[str, Any]] = []
    audit_log: list[dict[str, Any]] = []
    seen_keys: set[tuple[str, str]] = set()

    # Raw (uncleaned) naive rollup to quantify distortion before cleaning
    raw_net_gen_sum = sum(
        v for r in raw_records if (v := to_float(r.get("net_generation_mwh"))) is not None
    )
    raw_curt_sum = sum(
        v for r in raw_records if (v := to_float(r.get("curtailment_mwh"))) is not None
    )

    for rec in raw_records:
        excel_row = rec["_excel_row"]
        record_id = str(rec.get("record_id", ""))

        # Rule R1: Validate Date & Turbine Asset Registry
        norm_date, date_reformatted = parse_and_normalize_date(rec.get("date"))
        norm_turbine, tid_reformatted = normalize_turbine(rec.get("turbine_id"))

        if norm_date is None or norm_turbine is None:
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "INVALID_ASSET_OR_DATE",
                    "severity": "HIGH",
                    "field_name": "date" if norm_date is None else "turbine_id",
                    "raw_value": str(rec.get("date") if norm_date is None else rec.get("turbine_id")),
                    "clean_value": "QUARANTINED",
                    "action_taken": "Quarantined (Escalated to Supervisor)",
                    "rationale": "Ngày không tồn tại hoặc mã tua-bin ngoài danh mục 24 tua-bin Nhơn Hòa 1 & 2.",
                }
            )
            continue

        # Rule R2: Format Standardization (Date, Turbine ID, Downtime Reason)
        norm_reason, reason_reformatted = normalize_reason(rec.get("downtime_reason"))
        if date_reformatted:
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "FORMAT_INCONSISTENCY",
                    "severity": "LOW",
                    "field_name": "date",
                    "raw_value": str(rec.get("date")),
                    "clean_value": norm_date,
                    "action_taken": "Auto-Standardized",
                    "rationale": "Chuẩn hóa định dạng ngày về ISO-8601 (YYYY-MM-DD).",
                }
            )
        if tid_reformatted:
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "FORMAT_INCONSISTENCY",
                    "severity": "LOW",
                    "field_name": "turbine_id",
                    "raw_value": str(rec.get("turbine_id")),
                    "clean_value": norm_turbine,
                    "action_taken": "Auto-Standardized",
                    "rationale": "Chuẩn hóa mã tua-bin (in hoa, bỏ khoảng trắng, dùng dấu gạch nối).",
                }
            )
        if reason_reformatted:
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "FORMAT_INCONSISTENCY",
                    "severity": "LOW",
                    "field_name": "downtime_reason",
                    "raw_value": str(rec.get("downtime_reason")),
                    "clean_value": norm_reason,
                    "action_taken": "Auto-Standardized",
                    "rationale": "Chuẩn hóa nhãn nguyên nhân dừng máy theo danh mục SOP.",
                }
            )

        # Rule R3: Deduplication on (date, turbine_id)
        key = (norm_date, norm_turbine)
        if key in seen_keys:
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "DUPLICATE_RECORD",
                    "severity": "HIGH",
                    "field_name": "(date, turbine_id)",
                    "raw_value": f"{norm_date} | {norm_turbine}",
                    "clean_value": "DROPPED",
                    "action_taken": "Deduplicated (Kept First Valid)",
                    "rationale": "Trùng khóa duy nhất (ngày + mã tua-bin), tránh tính đúp sản lượng.",
                }
            )
            continue

        wind_ms = to_float(rec.get("avg_wind_speed_ms"))
        gross_mwh = to_float(rec.get("gross_potential_mwh"))
        avail_pct = to_float(rec.get("availability_pct"))
        curt_mwh = to_float(rec.get("curtailment_mwh"))
        net_mwh = to_float(rec.get("net_generation_mwh"))
        rated_mw = to_float(rec.get("rated_capacity_mw")) or (50.0 / 12.0)
        om_cost = to_float(rec.get("om_cost_million_vnd")) or 0.0

        # Rule R4: Missing Values (Quarantine — never fabricate operational data)
        if net_mwh is None or wind_ms is None or gross_mwh is None or avail_pct is None or curt_mwh is None:
            missing_col = (
                "net_generation_mwh"
                if net_mwh is None
                else "avg_wind_speed_ms"
                if wind_ms is None
                else "other_metric"
            )
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "MISSING_VALUE",
                    "severity": "MEDIUM",
                    "field_name": missing_col,
                    "raw_value": "NULL",
                    "clean_value": "QUARANTINED",
                    "action_taken": "Quarantined (Escalated to Supervisor)",
                    "rationale": "Thiếu chỉ số vận hành bắt buộc; không tự suy đoán theo quy định SOP.",
                }
            )
            continue

        # Rule R5: Unit Mismatch (kWh entered into MWh column)
        if net_mwh > MAX_DAILY_MWH_VESTAS_V150:
            converted = round(net_mwh / 1000.0, 2)
            if 0.0 <= converted <= max(gross_mwh * 1.05, MAX_DAILY_MWH_VESTAS_V150):
                audit_log.append(
                    {
                        "excel_row": excel_row,
                        "record_id": record_id,
                        "rule_code": "UNIT_MISMATCH_KWH",
                        "severity": "CRITICAL",
                        "field_name": "net_generation_mwh",
                        "raw_value": f"{net_mwh:,.2f} (kWh suspected)",
                        "clean_value": f"{converted:.2f} MWh",
                        "action_taken": "Converted kWh->MWh (Flagged for Review)",
                        "rationale": "Vượt trần vật lý 100.8 MWh/ngày của Vestas V150; chia 1,000 khớp sản lượng tiềm năng.",
                    }
                )
                net_mwh = converted

        # Rule R6: Physical Impossibility Checks
        phys_issue: tuple[str, str] | None = None
        if net_mwh < 0 or net_mwh > MAX_DAILY_MWH_VESTAS_V150:
            phys_issue = ("net_generation_mwh", f"{net_mwh}")
        elif avail_pct < 0 or avail_pct > 100.0:
            phys_issue = ("availability_pct", f"{avail_pct}%")
        elif wind_ms < 0 or wind_ms > 35.0:
            phys_issue = ("avg_wind_speed_ms", f"{wind_ms} m/s")

        if phys_issue is not None:
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "PHYSICAL_IMPOSSIBILITY",
                    "severity": "HIGH",
                    "field_name": phys_issue[0],
                    "raw_value": phys_issue[1],
                    "clean_value": "QUARANTINED",
                    "action_taken": "Quarantined (Escalated to Supervisor)",
                    "rationale": "Vi phạm giới hạn vật lý tua-bin Vestas V150 (sản lượng âm, availability > 100% hoặc gió > 35 m/s).",
                }
            )
            continue

        # Rule R7: Energy Balance Reconciliation (Net + Curtailment <= Gross Potential * 1.02)
        if (net_mwh + curt_mwh) > (gross_mwh * 1.02 + 0.5):
            audit_log.append(
                {
                    "excel_row": excel_row,
                    "record_id": record_id,
                    "rule_code": "RECONCILIATION_MISMATCH",
                    "severity": "HIGH",
                    "field_name": "net_generation_mwh + curtailment_mwh",
                    "raw_value": f"{net_mwh + curt_mwh:.2f} > Gross {gross_mwh:.2f}",
                    "clean_value": "QUARANTINED",
                    "action_taken": "Quarantined (Meter Reconciliation Needed)",
                    "rationale": "Tổng sản lượng phát + cắt giảm lưới vượt quá sản lượng tiềm năng (Gross Potential).",
                }
            )
            continue

        seen_keys.add(key)
        farm_id = VALID_TURBINES[norm_turbine]
        clean_records.append(
            {
                "record_id": record_id,
                "date": norm_date,
                "year_month": norm_date[:7],
                "quarter": f"Q{(int(norm_date[5:7]) - 1) // 3 + 1}",
                "farm_id": farm_id,
                "farm_name": FARM_NAMES[farm_id],
                "turbine_id": norm_turbine,
                "turbine_model": "Vestas V150-4.2MW",
                "rated_capacity_mw": round(rated_mw, 4),
                "avg_wind_speed_ms": round(wind_ms, 2),
                "gross_potential_mwh": round(gross_mwh, 2),
                "availability_pct": round(avail_pct, 2),
                "curtailment_mwh": round(curt_mwh, 2),
                "net_generation_mwh": round(net_mwh, 2),
                "capacity_factor_pct": round(100.0 * net_mwh / (rated_mw * 24.0), 2),
                "est_revenue_million_vnd": round(net_mwh * FIT_MILLION_VND_PER_MWH, 2),
                "co2_avoided_tons": round(net_mwh * CO2_TONS_PER_MWH, 2),
                "downtime_reason": norm_reason,
                "om_cost_million_vnd": round(om_cost, 2),
                "audit_status": "VERIFIED_CLEAN",
            }
        )

    clean_net_gen_sum = sum(r["net_generation_mwh"] for r in clean_records)
    clean_curt_sum = sum(r["curtailment_mwh"] for r in clean_records)
    before_after = {
        "raw_row_count": len(raw_records),
        "clean_row_count": len(clean_records),
        "quarantined_or_dropped_rows": len(raw_records) - len(clean_records),
        "total_audit_events": len(audit_log),
        "raw_net_gen_mwh": round(raw_net_gen_sum, 2),
        "clean_net_gen_mwh": round(clean_net_gen_sum, 2),
        "net_gen_distortion_mwh": round(raw_net_gen_sum - clean_net_gen_sum, 2),
        "net_gen_distortion_pct": round(
            100.0 * (raw_net_gen_sum - clean_net_gen_sum) / max(clean_net_gen_sum, 1.0), 2
        ),
        "raw_curtailment_mwh": round(raw_curt_sum, 2),
        "clean_curtailment_mwh": round(clean_curt_sum, 2),
    }
    return clean_records, audit_log, before_after


def write_sqlite_db(
    clean_records: list[dict[str, Any]],
    audit_log: list[dict[str, Any]],
    db_path: Path,
) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    if db_path.exists():
        db_path.unlink()

    conn = sqlite3.connect(db_path)
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE clean_daily_ops (
            record_id TEXT PRIMARY KEY,
            date TEXT NOT NULL,
            year_month TEXT NOT NULL,
            quarter TEXT NOT NULL,
            farm_id TEXT NOT NULL,
            farm_name TEXT NOT NULL,
            turbine_id TEXT NOT NULL,
            turbine_model TEXT NOT NULL,
            rated_capacity_mw REAL NOT NULL,
            avg_wind_speed_ms REAL NOT NULL,
            gross_potential_mwh REAL NOT NULL,
            availability_pct REAL NOT NULL,
            curtailment_mwh REAL NOT NULL,
            net_generation_mwh REAL NOT NULL,
            capacity_factor_pct REAL NOT NULL,
            est_revenue_million_vnd REAL NOT NULL,
            co2_avoided_tons REAL NOT NULL,
            downtime_reason TEXT NOT NULL,
            om_cost_million_vnd REAL NOT NULL,
            audit_status TEXT NOT NULL
        )
        """
    )
    cur.execute(
        """
        CREATE TABLE data_audit_log (
            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,
            excel_row INTEGER NOT NULL,
            record_id TEXT NOT NULL,
            rule_code TEXT NOT NULL,
            severity TEXT NOT NULL,
            field_name TEXT NOT NULL,
            raw_value TEXT NOT NULL,
            clean_value TEXT NOT NULL,
            action_taken TEXT NOT NULL,
            rationale TEXT NOT NULL
        )
        """
    )

    clean_cols = list(clean_records[0].keys())
    cur.executemany(
        f"INSERT INTO clean_daily_ops ({', '.join(clean_cols)}) VALUES ({', '.join(['?'] * len(clean_cols))})",
        [[r[c] for c in clean_cols] for r in clean_records],
    )

    audit_cols = [
        "excel_row",
        "record_id",
        "rule_code",
        "severity",
        "field_name",
        "raw_value",
        "clean_value",
        "action_taken",
        "rationale",
    ]
    cur.executemany(
        f"INSERT INTO data_audit_log ({', '.join(audit_cols)}) VALUES ({', '.join(['?'] * len(audit_cols))})",
        [[a[c] for c in audit_cols] for a in audit_log],
    )

    conn.commit()
    conn.close()


def write_clean_excel(
    clean_records: list[dict[str, Any]],
    audit_log: list[dict[str, Any]],
    before_after: dict[str, Any],
    output_path: Path,
) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    wb = openpyxl.Workbook()

    teal_fill = PatternFill(start_color="0F3D3E", end_color="0F3D3E", fill_type="solid")
    sub_fill = PatternFill(start_color="E6F4F1", end_color="E6F4F1", fill_type="solid")
    warn_fill = PatternFill(start_color="FFF4E5", end_color="FFF4E5", fill_type="solid")
    white_bold = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    dark_bold = Font(name="Calibri", size=11, bold=True, color="0F3D3E")
    title_font = Font(name="Calibri", size=14, bold=True, color="0F3D3E")
    thin_border = Border(
        left=Side(style="thin", color="D0D7DE"),
        right=Side(style="thin", color="D0D7DE"),
        top=Side(style="thin", color="D0D7DE"),
        bottom=Side(style="thin", color="D0D7DE"),
    )

    # Sheet 1: Executive_Summary (formula-driven!)
    ws_exec = wb.active
    ws_exec.title = "Executive_Summary"
    ws_exec["A1"] = "EMI WINDOPS AI-AUDIT — BÁO CÁO TỔNG HỢP KPI VẬN HÀNH & KIỂM TOÁN DỮ LIỆU (GIẢ LẬP 2025)"
    ws_exec["A1"].font = title_font
    ws_exec["A2"] = "Ghi chú bảo mật: 100% dữ liệu giả lập theo quy mô công khai Nhơn Hòa 1 & 2 (emi.com.vn). Không sử dụng SCADA thật."
    ws_exec["A2"].font = Font(italic=True, color="57606A")

    last_clean_row = len(clean_records) + 1

    # Table 1: Farm KPI Summary using Excel SUMIFS/AVERAGEIFS formulas
    ws_exec["A4"] = "1. TỔNG HỢP CHỈ TIÊU QUẢN TRỊ THEO NHÀ MÁY (CÔNG THỨC EXCEL ĐỘNG)"
    ws_exec["A4"].font = dark_bold
    exec_headers = [
        "Nhà máy",
        "Mã",
        "Công suất (MW)",
        "Sản lượng phát sạch (MWh)",
        "Cắt giảm lưới (MWh)",
        "Tỷ lệ cắt giảm (%)",
        "Capacity Factor (%)",
        "Availability TB (%)",
        "Doanh thu ước tính (Tỷ VNĐ)",
        "Giảm phát thải CO2 (Tấn)",
    ]
    for col_i, h in enumerate(exec_headers, start=1):
        c = ws_exec.cell(row=5, column=col_i, value=h)
        c.fill = teal_fill
        c.font = white_bold
        c.alignment = Alignment(horizontal="center", wrap_text=True)

    # Column indices in Clean_Daily_Ops:
    # E=farm_id, I=rated_capacity_mw, K=gross_potential_mwh, L=availability_pct,
    # M=curtailment_mwh, N=net_generation_mwh, P=est_revenue_million_vnd, Q=co2_avoided_tons
    farm_rows = [
        ("Nhơn Hòa 1 Wind Farm", "NH1", 50),
        ("Nhơn Hòa 2 Wind Farm", "NH2", 50),
    ]
    for idx, (fname, fid, cap_mw) in enumerate(farm_rows, start=6):
        ws_exec.cell(row=idx, column=1, value=fname)
        ws_exec.cell(row=idx, column=2, value=fid)
        ws_exec.cell(row=idx, column=3, value=cap_mw)
        ws_exec.cell(
            row=idx,
            column=4,
            value=f'=SUMIFS(Clean_Daily_Ops!$N$2:$N${last_clean_row},Clean_Daily_Ops!$E$2:$E${last_clean_row},B{idx})',
        ).number_format = "#,##0.0"
        ws_exec.cell(
            row=idx,
            column=5,
            value=f'=SUMIFS(Clean_Daily_Ops!$M$2:$M${last_clean_row},Clean_Daily_Ops!$E$2:$E${last_clean_row},B{idx})',
        ).number_format = "#,##0.0"
        ws_exec.cell(
            row=idx,
            column=6,
            value=f'=IFERROR(E{idx}/SUMIFS(Clean_Daily_Ops!$K$2:$K${last_clean_row},Clean_Daily_Ops!$E$2:$E${last_clean_row},B{idx}),0)',
        ).number_format = "0.00%"
        ws_exec.cell(
            row=idx,
            column=7,
            value=f'=IFERROR(D{idx}/(SUMIFS(Clean_Daily_Ops!$I$2:$I${last_clean_row},Clean_Daily_Ops!$E$2:$E${last_clean_row},B{idx})*24),0)',
        ).number_format = "0.00%"
        ws_exec.cell(
            row=idx,
            column=8,
            value=f'=AVERAGEIFS(Clean_Daily_Ops!$L$2:$L${last_clean_row},Clean_Daily_Ops!$E$2:$E${last_clean_row},B{idx})/100',
        ).number_format = "0.00%"
        ws_exec.cell(
            row=idx,
            column=9,
            value=f'=SUMIFS(Clean_Daily_Ops!$P$2:$P${last_clean_row},Clean_Daily_Ops!$E$2:$E${last_clean_row},B{idx})/1000',
        ).number_format = "#,##0.00"
        ws_exec.cell(
            row=idx,
            column=10,
            value=f'=SUMIFS(Clean_Daily_Ops!$Q$2:$Q${last_clean_row},Clean_Daily_Ops!$E$2:$E${last_clean_row},B{idx})',
        ).number_format = "#,##0"

    # Total Row (Row 8)
    ws_exec.cell(row=8, column=1, value="TỔNG CỤM EMI (NH1 + NH2)").font = dark_bold
    ws_exec.cell(row=8, column=2, value="ALL").font = dark_bold
    ws_exec.cell(row=8, column=3, value="=SUM(C6:C7)").font = dark_bold
    ws_exec.cell(row=8, column=4, value="=SUM(D6:D7)").number_format = "#,##0.0"
    ws_exec.cell(row=8, column=5, value="=SUM(E6:E7)").number_format = "#,##0.0"
    ws_exec.cell(row=8, column=6, value=f"=IFERROR(E8/SUM(Clean_Daily_Ops!$K$2:$K${last_clean_row}),0)").number_format = "0.00%"
    ws_exec.cell(row=8, column=7, value=f"=IFERROR(D8/(SUM(Clean_Daily_Ops!$I$2:$I${last_clean_row})*24),0)").number_format = "0.00%"
    ws_exec.cell(row=8, column=8, value=f"=AVERAGE(Clean_Daily_Ops!$L$2:$L${last_clean_row})/100").number_format = "0.00%"
    ws_exec.cell(row=8, column=9, value="=SUM(I6:I7)").number_format = "#,##0.00"
    ws_exec.cell(row=8, column=10, value="=SUM(J6:J7)").number_format = "#,##0"
    for col_i in range(1, 11):
        c = ws_exec.cell(row=8, column=col_i)
        c.fill = sub_fill
        c.font = dark_bold

    # Table 2: Before vs After Data Cleaning Reconciliation
    ws_exec["A11"] = "2. ĐỐI CHIẾU CHẤT LƯỢNG DỮ LIỆU TRƯỚC & SAU LÀM SẠCH (DATA QUALITY RECONCILIATION)"
    ws_exec["A11"].font = dark_bold
    recon_rows = [
        ["Chỉ tiêu đối chiếu", "Dữ liệu thô (Raw)", "Dữ liệu sạch (Clean)", "Chênh lệch / Tác động"],
        ["Tổng số bản ghi (dòng)", before_after["raw_row_count"], before_after["clean_row_count"], -before_after["quarantined_or_dropped_rows"]],
        ["Tổng sản lượng phát (MWh)", before_after["raw_net_gen_mwh"], before_after["clean_net_gen_mwh"], f"Thổi phồng +{before_after['net_gen_distortion_pct']}% nếu chưa làm sạch"],
        ["Tổng cắt giảm lưới (MWh)", before_after["raw_curtailment_mwh"], before_after["clean_curtailment_mwh"], round(before_after["raw_curtailment_mwh"] - before_after["clean_curtailment_mwh"], 2)],
        ["Tổng sự kiện kiểm toán (Audit Log)", before_after["total_audit_events"], "100% đã phân loại", "Xem sheet Data_Audit_Log"],
    ]
    for r_offset, r_vals in enumerate(recon_rows, start=12):
        for c_idx, val in enumerate(r_vals, start=1):
            cell = ws_exec.cell(row=r_offset, column=c_idx, value=val)
            cell.border = thin_border
            if r_offset == 12:
                cell.fill = teal_fill
                cell.font = white_bold
            elif r_offset == 14 and c_idx == 4:
                cell.fill = warn_fill
                cell.font = Font(bold=True, color="9A3412")

    for col_i in range(1, 11):
        ws_exec.column_dimensions[get_column_letter(col_i)].width = 22
    ws_exec.column_dimensions["A"].width = 32

    # Sheet 2: Clean_Daily_Ops
    ws_clean = wb.create_sheet(title="Clean_Daily_Ops")
    clean_headers = list(clean_records[0].keys())
    ws_clean.append(clean_headers)
    for col_i in range(1, len(clean_headers) + 1):
        c = ws_clean.cell(row=1, column=col_i)
        c.fill = teal_fill
        c.font = white_bold
        c.alignment = Alignment(horizontal="center")
    for r in clean_records:
        ws_clean.append([r[h] for h in clean_headers])
    ws_clean.freeze_panes = "A2"
    ws_clean.auto_filter.ref = f"A1:{get_column_letter(len(clean_headers))}{len(clean_records) + 1}"

    # Sheet 3: Data_Audit_Log
    ws_audit = wb.create_sheet(title="Data_Audit_Log")
    audit_headers = [
        "excel_row",
        "record_id",
        "rule_code",
        "severity",
        "field_name",
        "raw_value",
        "clean_value",
        "action_taken",
        "rationale",
    ]
    ws_audit.append(audit_headers)
    for col_i in range(1, len(audit_headers) + 1):
        c = ws_audit.cell(row=1, column=col_i)
        c.fill = teal_fill
        c.font = white_bold
    for a in audit_log:
        ws_audit.append([a[h] for h in audit_headers])
    ws_audit.freeze_panes = "A2"
    ws_audit.auto_filter.ref = f"A1:{get_column_letter(len(audit_headers))}{len(audit_log) + 1}"
    ws_audit.column_dimensions["I"].width = 68

    # Sheet 4: KPI_Dictionary
    ws_dict = wb.create_sheet(title="KPI_Dictionary")
    dict_rows = [
        ["Thuật ngữ / KPI", "Đơn vị", "Công thức chuẩn", "Ý nghĩa quản trị điện gió"],
        ["Capacity Factor (CF)", "%", "SUM(Net Generation MWh) / (Rated MW × Hours)", "Hiệu suất khai thác công suất đặt; luôn tính theo tổng trọng số, không dùng trung bình cộng."],
        ["Technical Availability", "%", "Thời gian tua-bin sẵn sàng / Tổng thời gian kỳ", "Đo độ tin cậy thiết bị & hiệu quả công tác O&M (mục tiêu chuẩn ngành >= 97%)."],
        ["Grid Curtailment", "MWh / %", "Sản lượng bị NSMO (A0 cũ) yêu cầu cắt giảm / Gross Potential", "Tổn thất doanh thu do nghẽn lưới 220kV, thường tăng mạnh mùa gió Đông Bắc tại Gia Lai."],
        ["FIT (Feed-in Tariff)", "US cents/kWh", "8.5 US cents/kWh (QĐ 39/2018/QĐ-TTg)", "Giá mua điện ưu đãi 20 năm cho dự án điện gió trên bờ COD trước 01/11/2021."],
        ["CO2 Avoided", "Tấn CO2", "Net Generation (MWh) × 0.7711 tCO2/MWh", "Lượng phát thải khí nhà kính giảm trừ so với lưới điện quốc gia (khớp báo cáo emi.com.vn)."],
        ["O&M Cost / MWh", "VNĐ/MWh", "Tổng chi phí O&M / Tổng sản lượng phát sạch", "Hiệu quả chi phí vận hành & bảo trì trên mỗi MWh thương phẩm."],
    ]
    for r_i, row in enumerate(dict_rows, start=1):
        ws_dict.append(row)
        if r_i == 1:
            for c_i in range(1, 5):
                ws_dict.cell(row=1, column=c_i).fill = teal_fill
                ws_dict.cell(row=1, column=c_i).font = white_bold
    ws_dict.column_dimensions["A"].width = 26
    ws_dict.column_dimensions["B"].width = 16
    ws_dict.column_dimensions["C"].width = 48
    ws_dict.column_dimensions["D"].width = 65

    wb.save(output_path)


def cache_formula_values(path: Path) -> bool:
    """Mở và lưu lại bằng LibreOffice để ô công thức có sẵn giá trị khi xem trước trên email/điện thoại."""
    soffice = shutil.which("soffice")
    if not soffice:
        return False
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(
            [soffice, f"-env:UserInstallation=file://{tmp}/profile", "--headless", "--convert-to", "xlsx:Calc MS Excel 2007 XML", "--outdir", tmp, str(path)],
            check=True, capture_output=True, timeout=300,
        )
        shutil.copyfile(Path(tmp) / path.name, path)
    return True


def export_dashboard_json(
    db_path: Path,
    before_after: dict[str, Any],
    audit_log: list[dict[str, Any]],
    json_path: Path,
) -> dict[str, Any]:
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    cur = conn.cursor()

    farms = [
        dict(r)
        for r in cur.execute(
            """
            SELECT
                farm_id,
                farm_name,
                COUNT(*) AS valid_days,
                ROUND(SUM(net_generation_mwh), 1) AS net_generation_mwh,
                ROUND(SUM(curtailment_mwh), 1) AS curtailment_mwh,
                ROUND(SUM(gross_potential_mwh), 1) AS gross_potential_mwh,
                ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS capacity_factor_pct,
                ROUND(AVG(availability_pct), 2) AS avg_availability_pct,
                ROUND(100.0 * SUM(curtailment_mwh) / NULLIF(SUM(gross_potential_mwh), 0), 2) AS curtailment_rate_pct,
                ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS est_revenue_billion_vnd,
                ROUND(SUM(curtailment_mwh) * 2.125 / 1000.0, 2) AS curtailment_loss_billion_vnd,
                ROUND(SUM(co2_avoided_tons), 0) AS co2_avoided_tons,
                ROUND(SUM(om_cost_million_vnd), 1) AS total_om_million_vnd
            FROM clean_daily_ops
            GROUP BY farm_id, farm_name
            ORDER BY farm_id
            """
        ).fetchall()
    ]

    monthly = [
        dict(r)
        for r in cur.execute(
            """
            SELECT
                year_month,
                quarter,
                farm_id,
                ROUND(AVG(avg_wind_speed_ms), 2) AS avg_wind_ms,
                ROUND(SUM(net_generation_mwh), 1) AS net_generation_mwh,
                ROUND(SUM(curtailment_mwh), 1) AS curtailment_mwh,
                ROUND(SUM(gross_potential_mwh), 1) AS gross_potential_mwh,
                ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS capacity_factor_pct,
                ROUND(AVG(availability_pct), 2) AS avg_availability_pct,
                ROUND(100.0 * SUM(curtailment_mwh) / NULLIF(SUM(gross_potential_mwh), 0), 2) AS curtailment_rate_pct,
                ROUND(SUM(curtailment_mwh) * 2.125 / 1000.0, 2) AS curtailment_loss_billion_vnd,
                ROUND(SUM(co2_avoided_tons), 0) AS co2_avoided_tons
            FROM clean_daily_ops
            GROUP BY year_month, quarter, farm_id
            ORDER BY year_month, farm_id
            """
        ).fetchall()
    ]

    turbines = [
        dict(r)
        for r in cur.execute(
            """
            SELECT
                turbine_id,
                farm_id,
                COUNT(*) AS valid_days,
                ROUND(SUM(net_generation_mwh), 1) AS net_generation_mwh,
                ROUND(SUM(curtailment_mwh), 1) AS curtailment_mwh,
                ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS capacity_factor_pct,
                ROUND(AVG(availability_pct), 2) AS avg_availability_pct,
                SUM(CASE WHEN downtime_reason IN ('Gearbox Vibration', 'Pitch Control Fault') THEN 1 ELSE 0 END) AS major_fault_days,
                ROUND(SUM(om_cost_million_vnd), 1) AS total_om_million_vnd
            FROM clean_daily_ops
            GROUP BY turbine_id, farm_id
            ORDER BY turbine_id
            """
        ).fetchall()
    ]

    maint_season = [
        dict(r)
        for r in cur.execute(
            """
            SELECT
                CASE
                    WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (11, 12, 1, 2) THEN 'Mùa gió mạnh (T11–T02)'
                    WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (4, 5, 6) THEN 'Mùa gió thấp (T04–T06)'
                    ELSE 'Các tháng khác'
                END AS wind_season,
                COUNT(*) AS maintenance_turbine_days,
                ROUND(AVG(gross_potential_mwh), 2) AS avg_potential_mwh_per_day,
                ROUND(SUM(gross_potential_mwh * (100.0 - availability_pct) / 100.0), 1) AS est_maint_lost_mwh,
                ROUND(SUM(gross_potential_mwh * (100.0 - availability_pct) / 100.0) * 2.125, 1) AS est_maint_lost_million_vnd
            FROM clean_daily_ops
            WHERE downtime_reason = 'Scheduled Maintenance'
            GROUP BY wind_season
            ORDER BY est_maint_lost_mwh DESC
            """
        ).fetchall()
    ]

    audit_summary = [
        dict(r)
        for r in cur.execute(
            """
            SELECT rule_code, severity, action_taken, COUNT(*) AS issue_count
            FROM data_audit_log
            GROUP BY rule_code, severity, action_taken
            ORDER BY issue_count DESC
            """
        ).fetchall()
    ]

    # Peak vs non-peak curtailment stats for Finding #1
    peak_curt = dict(
        cur.execute(
            """
            SELECT
                ROUND(SUM(CASE WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (11, 12, 1, 2) THEN curtailment_mwh ELSE 0 END), 1) AS peak_curt_mwh,
                ROUND(SUM(curtailment_mwh), 1) AS total_curt_mwh,
                ROUND(100.0 * SUM(CASE WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (11, 12, 1, 2) THEN curtailment_mwh ELSE 0 END) / NULLIF(SUM(curtailment_mwh), 0), 1) AS peak_share_pct,
                ROUND(SUM(CASE WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (11, 12, 1, 2) THEN curtailment_mwh ELSE 0 END) * 2.125 / 1000.0, 2) AS peak_loss_billion_vnd,
                ROUND(SUM(curtailment_mwh) * 2.125 / 1000.0, 2) AS total_loss_billion_vnd
            FROM clean_daily_ops
            """
        ).fetchone()
    )

    conn.close()

    payload = {
        "metadata": {
            "project": "EMI WindOps AI-Audit",
            "role_target": "TRANS-06: Business Transformation & AI Intern",
            "company_reference": "EMI Investment JSC (https://emi.com.vn)",
            "disclaimer": "100% dữ liệu giả lập (Simulated) theo quy mô công khai Nhơn Hòa 1 & 2 (100 MW). Không sử dụng SCADA thật.",
            "assumptions": {
                "fit_usd_kwh": 0.085,
                "usd_vnd_rate": 25000,
                "fit_vnd_mwh": 2125000,
                "co2_factor_t_per_mwh": 0.7711,
            },
            "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        },
        "before_after": before_after,
        "farms": farms,
        "monthly": monthly,
        "turbines": turbines,
        "maint_season": maint_season,
        "peak_curtailment": peak_curt,
        "audit_summary": audit_summary,
        "audit_sample": audit_log[:120],
    }

    json_path.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(payload, ensure_ascii=False, indent=2)
    json_path.write_text(serialized, encoding="utf-8")
    js_path = json_path.with_suffix(".js")
    js_path.write_text(f"window.EMI_DASHBOARD_DATA = {serialized};\n", encoding="utf-8")
    return payload


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    raw_path = repo_root / "data" / "raw" / "nhon_hoa_wind_ops_raw.xlsx"
    clean_excel_path = repo_root / "data" / "clean" / "nhon_hoa_wind_ops_clean.xlsx"
    db_path = repo_root / "data" / "clean" / "emi_windops.db"
    json_path = repo_root / "docs" / "data" / "dashboard_data.json"

    raw_records = load_raw_excel(raw_path)
    clean_records, audit_log, before_after = run_cleaning_and_audit(raw_records)
    write_sqlite_db(clean_records, audit_log, db_path)
    write_clean_excel(clean_records, audit_log, before_after, clean_excel_path)
    cached = cache_formula_values(clean_excel_path)
    payload = export_dashboard_json(db_path, before_after, audit_log, json_path)

    print("=== EMI WindOps AI-Audit ETL Complete ===")
    print(f"Raw rows            : {before_after['raw_row_count']:,}")
    print(f"Clean rows          : {before_after['clean_row_count']:,}")
    print(f"Audit log events    : {before_after['total_audit_events']:,}")
    print(f"Raw Net Gen (naive) : {before_after['raw_net_gen_mwh']:,.1f} MWh")
    print(f"Clean Net Gen       : {before_after['clean_net_gen_mwh']:,.1f} MWh (Distortion: +{before_after['net_gen_distortion_pct']}%)")
    print(f"Peak Curtailment    : {payload['peak_curtailment']['peak_curt_mwh']:,.1f} MWh ({payload['peak_curtailment']['peak_share_pct']}% of total {payload['peak_curtailment']['total_curt_mwh']:,.1f} MWh)")
    print(f"Clean Excel saved   : {clean_excel_path}")
    print(f"Formula values      : {'đã lưu sẵn' if cached else 'chưa có (cần LibreOffice, Excel sẽ tự tính khi mở)'}")
    print(f"SQLite DB saved     : {db_path}")
    print(f"Dashboard JSON saved: {json_path}")


if __name__ == "__main__":
    main()

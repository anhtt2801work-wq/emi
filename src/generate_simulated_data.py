#!/usr/bin/env python3
"""
Generator for 100% synthetic daily wind farm operational data modeled after
EMI Investment JSC's Nhon Hoa 1 (50 MW) & Nhon Hoa 2 (50 MW) Wind Farms in Gia Lai.

DISCLAIMER:
All operational figures in this dataset are 100% SIMULATED for portfolio and
recruitment evaluation purposes (TRANS-06). No real SCADA, internal, or
confidential EMI data is used.
"""

from __future__ import annotations

import datetime as dt
import math
import os
import random
from pathlib import Path
from typing import Any

import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill

SEED = 20250601
YEAR = 2025

# Asset specifications based on public information from https://emi.com.vn
FARMS = [
    {
        "farm_id": "NH1",
        "farm_name": "Nhơn Hòa 1 Wind Farm",
        "location": "Ia Phang, Chư Pưh, Gia Lai",
        "capacity_mw": 50.0,
        "turbine_count": 12,
        "turbine_model": "Vestas V150-4.2MW",
        "rated_mw_per_turbine": 50.0 / 12.0,  # ~4.1667 MW effective per turbine
        "cod_date": "2021-10-22",
    },
    {
        "farm_id": "NH2",
        "farm_name": "Nhơn Hòa 2 Wind Farm",
        "location": "Chư Pưh, Gia Lai",
        "capacity_mw": 50.0,
        "turbine_count": 12,
        "turbine_model": "Vestas V150-4.2MW",
        "rated_mw_per_turbine": 50.0 / 12.0,
        "cod_date": "2021-10-29",
    },
]

# Gia Lai monthly wind profile (m/s): strong NE monsoon (Nov-Feb) & SW monsoon (Jul-Sep),
# weaker transition season (Apr-Jun).
MONTHLY_WIND_MEAN_MS = {
    1: 9.2,
    2: 8.6,
    3: 6.9,
    4: 5.5,
    5: 5.2,
    6: 5.8,
    7: 7.4,
    8: 7.8,
    9: 7.1,
    10: 7.5,
    11: 9.0,
    12: 9.6,
}

# Monthly grid curtailment ratio (higher during peak NE monsoon due to 220kV regional congestion)
MONTHLY_CURTAILMENT_BASE = {
    1: 0.135,
    2: 0.115,
    3: 0.045,
    4: 0.015,
    5: 0.012,
    6: 0.018,
    7: 0.040,
    8: 0.052,
    9: 0.032,
    10: 0.055,
    11: 0.125,
    12: 0.148,
}

# Chronic underperforming turbines for Finding #2
PROBLEM_TURBINES = {
    "NH1-T07": {"issue": "Gearbox Vibration", "extra_downtime_prob": 0.16, "avail_drop": 0.35},
    "NH2-T09": {"issue": "Pitch Control Fault", "extra_downtime_prob": 0.20, "avail_drop": 0.42},
}

# Constants (documented assumptions)
FIT_USD_PER_KWH = 0.085  # QĐ 39/2018/QĐ-TTg onshore wind FIT
USD_VND_RATE = 25000.0
FIT_VND_PER_MWH = FIT_USD_PER_KWH * 1000.0 * USD_VND_RATE  # 2,125,000 VND/MWh
CO2_TONS_PER_MWH = 0.7711  # Aligned with EMI public figure (~256,000 tCO2 / 332,000 MWh)


def vestas_v150_power_curve_cf(wind_ms: float) -> float:
    """Simplified logistic approximation of Vestas V150 capacity factor vs wind speed."""
    if wind_ms < 3.0 or wind_ms > 25.0:
        return 0.0
    if wind_ms >= 12.5:
        return 0.96
    # Smooth S-curve tuned so annual fleet net generation ~ 332,000 MWh (CF ~ 38%)
    cf = 0.96 / (1.0 + math.exp(-0.62 * (wind_ms - 8.05)))
    return max(0.0, min(0.96, cf))


def generate_clean_baseline(rng: random.Random) -> list[dict[str, Any]]:
    """Generate clean daily synthetic records for 24 turbines across 365 days of 2025."""
    records: list[dict[str, Any]] = []
    start_date = dt.date(YEAR, 1, 1)

    # Pre-assign a few scheduled maintenance windows (3-day blocks) per turbine
    scheduled_maint: set[tuple[str, dt.date]] = set()
    for farm in FARMS:
        for t_idx in range(1, farm["turbine_count"] + 1):
            tid = f"{farm['farm_id']}-T{t_idx:02d}"
            # Most scheduled maintenance in transition season, except a few poorly timed in Dec/Jan
            if tid in ("NH1-T04", "NH2-T03", "NH2-T11"):
                m_month = rng.choice([1, 12])
            else:
                m_month = rng.choice([4, 5, 6])
            m_day = rng.randint(5, 22)
            base_d = dt.date(YEAR, m_month, m_day)
            for offset in range(3):
                scheduled_maint.add((tid, base_d + dt.timedelta(days=offset)))

    for day_offset in range(365):
        current_date = start_date + dt.timedelta(days=day_offset)
        month = current_date.month
        # Shared regional wind factor for Gia Lai on this day
        regional_wind = max(
            1.5, rng.gauss(MONTHLY_WIND_MEAN_MS[month], 1.65)
        )
        regional_curt_factor = max(
            0.0, rng.gauss(MONTHLY_CURTAILMENT_BASE[month], 0.03)
        )

        for farm in FARMS:
            farm_wind_bias = 0.15 if farm["farm_id"] == "NH1" else -0.10
            for t_idx in range(1, farm["turbine_count"] + 1):
                tid = f"{farm['farm_id']}-T{t_idx:02d}"
                rated_mw = farm["rated_mw_per_turbine"]
                max_daily_mwh = rated_mw * 24.0  # 100.0 MWh/day

                wind_ms = round(
                    max(1.2, min(24.5, regional_wind + farm_wind_bias + rng.gauss(0, 0.45))),
                    2,
                )
                raw_cf = vestas_v150_power_curve_cf(wind_ms)
                gross_potential_mwh = round(max_daily_mwh * raw_cf, 2)

                # Determine availability & downtime cause
                downtime_reason = "None"
                availability_pct = round(min(100.0, max(95.0, rng.gauss(98.9, 0.9))), 2)

                if (tid, current_date) in scheduled_maint:
                    availability_pct = round(rng.uniform(25.0, 55.0), 2)
                    downtime_reason = "Scheduled Maintenance"
                elif tid in PROBLEM_TURBINES and rng.random() < PROBLEM_TURBINES[tid]["extra_downtime_prob"]:
                    drop = PROBLEM_TURBINES[tid]["avail_drop"]
                    availability_pct = round(max(10.0, (1.0 - drop) * 100.0 + rng.gauss(0, 8.0)), 2)
                    downtime_reason = PROBLEM_TURBINES[tid]["issue"]
                elif rng.random() < 0.015:
                    availability_pct = round(rng.uniform(60.0, 88.0), 2)
                    downtime_reason = rng.choice(["Minor Sensor Fault", "Grid Trip"])

                available_mwh = gross_potential_mwh * (availability_pct / 100.0)

                # Apply grid curtailment (only when wind is generating meaningfully)
                curt_ratio = 0.0
                if available_mwh > 15.0:
                    curt_ratio = max(0.0, min(0.35, regional_curt_factor + rng.gauss(0, 0.015)))
                curtailment_mwh = round(available_mwh * curt_ratio, 2)
                net_generation_mwh = round(max(0.0, available_mwh - curtailment_mwh), 2)

                if downtime_reason == "None" and curtailment_mwh >= 4.0:
                    downtime_reason = "Grid Curtailment"

                om_cost_vnd_m = round(
                    rng.uniform(4.2, 5.8)
                    + (3.5 if downtime_reason in ("Gearbox Vibration", "Pitch Control Fault") else 0.0)
                    + (1.8 if downtime_reason == "Scheduled Maintenance" else 0.0),
                    2,
                )

                records.append(
                    {
                        "record_id": f"SIM-{current_date.strftime('%Y%m%d')}-{tid}",
                        "date": current_date.isoformat(),
                        "farm_id": farm["farm_id"],
                        "farm_name": farm["farm_name"],
                        "turbine_id": tid,
                        "turbine_model": farm["turbine_model"],
                        "rated_capacity_mw": round(rated_mw, 4),
                        "avg_wind_speed_ms": wind_ms,
                        "gross_potential_mwh": gross_potential_mwh,
                        "availability_pct": availability_pct,
                        "curtailment_mwh": curtailment_mwh,
                        "net_generation_mwh": net_generation_mwh,
                        "downtime_reason": downtime_reason,
                        "om_cost_million_vnd": om_cost_vnd_m,
                        "data_source": "SIMULATED_OPS_LOG",
                    }
                )
    return records


def inject_realistic_errors(
    baseline: list[dict[str, Any]], rng: random.Random
) -> tuple[list[dict[str, Any]], dict[str, int]]:
    """Inject 7 realistic data quality issues into a copy of the baseline dataset."""
    dirty = [dict(r) for r in baseline]
    counts: dict[str, int] = {
        "DUPLICATE_RECORD": 0,
        "UNIT_MISMATCH_KWH": 0,
        "FORMAT_INCONSISTENCY": 0,
        "MISSING_VALUE": 0,
        "PHYSICAL_IMPOSSIBILITY": 0,
        "RECONCILIATION_MISMATCH": 0,
        "INVALID_ASSET_OR_DATE": 0,
    }

    total = len(dirty)
    used_indices: set[int] = set()

    def pick_indices(n: int) -> list[int]:
        chosen: list[int] = []
        while len(chosen) < n:
            idx = rng.randrange(0, total)
            if idx not in used_indices:
                used_indices.add(idx)
                chosen.append(idx)
        return chosen

    # 1. UNIT_MISMATCH_KWH: net_generation_mwh entered in kWh (x1000)
    for idx in pick_indices(18):
        if dirty[idx]["net_generation_mwh"] > 5.0:
            dirty[idx]["net_generation_mwh"] = round(dirty[idx]["net_generation_mwh"] * 1000.0, 2)
            counts["UNIT_MISMATCH_KWH"] += 1

    # 2. MISSING_VALUE: blank net_generation_mwh or avg_wind_speed_ms
    for idx in pick_indices(32):
        if rng.random() < 0.55:
            dirty[idx]["net_generation_mwh"] = None
        else:
            dirty[idx]["avg_wind_speed_ms"] = None
        counts["MISSING_VALUE"] += 1

    # 3. PHYSICAL_IMPOSSIBILITY: negative gen, availability > 100%, wind > 40 m/s
    for idx in pick_indices(24):
        err_kind = rng.choice(["neg_gen", "avail_over_100", "wind_extreme"])
        if err_kind == "neg_gen":
            dirty[idx]["net_generation_mwh"] = -round(rng.uniform(2.5, 18.0), 2)
        elif err_kind == "avail_over_100":
            dirty[idx]["availability_pct"] = round(rng.uniform(104.5, 128.0), 2)
        else:
            dirty[idx]["avg_wind_speed_ms"] = round(rng.uniform(46.0, 78.0), 2)
        counts["PHYSICAL_IMPOSSIBILITY"] += 1

    # 4. RECONCILIATION_MISMATCH: net_generation + curtailment > gross_potential
    for idx in pick_indices(20):
        dirty[idx]["curtailment_mwh"] = round(dirty[idx]["gross_potential_mwh"] * 0.45 + 12.0, 2)
        counts["RECONCILIATION_MISMATCH"] += 1

    # 5. FORMAT_INCONSISTENCY: mixed dates, messy turbine IDs, inconsistent reason labels
    messy_reasons = {
        "Grid Curtailment": ["grid_curtailment", "Grid Curtail ", "Cat giam luoi"],
        "Scheduled Maintenance": ["bao tri dinh ky", "scheduled_maint", "Maint - Planned"],
        "Gearbox Vibration": ["gearbox_vib", "Gearbox fault "],
        "Pitch Control Fault": ["pitch_fault", "Pitch Control "],
        "None": ["none", "N/A", ""],
    }
    for idx in pick_indices(48):
        kind = rng.choice(["date", "turbine", "reason"])
        if kind == "date":
            d_obj = dt.date.fromisoformat(dirty[idx]["date"])
            dirty[idx]["date"] = rng.choice([d_obj.strftime("%d/%m/%Y"), d_obj.strftime("%Y.%m.%d")])
        elif kind == "turbine":
            tid = dirty[idx]["turbine_id"]
            dirty[idx]["turbine_id"] = rng.choice([tid.lower().replace("-", "_"), f" {tid} "])
        else:
            r_val = dirty[idx]["downtime_reason"]
            if r_val in messy_reasons:
                dirty[idx]["downtime_reason"] = rng.choice(messy_reasons[r_val])
            else:
                dirty[idx]["downtime_reason"] = f" {r_val.lower()} "
        counts["FORMAT_INCONSISTENCY"] += 1

    # 6. INVALID_ASSET_OR_DATE: unknown turbine ID or impossible date
    for idx in pick_indices(10):
        if rng.random() < 0.5:
            dirty[idx]["turbine_id"] = rng.choice(["NH3-T01", "NH1-T99"])
            dirty[idx]["farm_id"] = "NH3" if dirty[idx]["turbine_id"] == "NH3-T01" else "NH1"
        else:
            dirty[idx]["date"] = "2025-02-30"
        counts["INVALID_ASSET_OR_DATE"] += 1

    # 7. DUPLICATE_RECORD: append 34 duplicated rows
    dup_indices = pick_indices(34)
    for idx in dup_indices:
        dup_row = dict(dirty[idx])
        dup_row["record_id"] = dup_row["record_id"] + "-DUP"
        dirty.append(dup_row)
        counts["DUPLICATE_RECORD"] += 1

    return dirty, counts


def write_raw_excel(rows: list[dict[str, Any]], output_path: Path) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    wb = openpyxl.Workbook()

    # Sheet 1: Raw_Daily_Ops
    ws = wb.active
    ws.title = "Raw_Daily_Ops"

    headers = list(rows[0].keys())
    header_fill = PatternFill(start_color="0F3D3E", end_color="0F3D3E", fill_type="solid")
    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")

    ws.append(headers)
    for col_idx in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=col_idx)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")

    for r in rows:
        ws.append([r[h] for h in headers])

    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{openpyxl.utils.get_column_letter(len(headers))}{len(rows) + 1}"

    # Sheet 2: Metadata_Notice
    ws_meta = wb.create_sheet(title="Metadata_Notice")
    meta_rows = [
        ["THÔNG TIN BỘ DỮ LIỆU GIẢ LẬP (SIMULATED DATASET NOTICE)", ""],
        ["Dự án", "EMI WindOps AI-Audit — Portfolio ứng tuyển vị trí TRANS-06 (Business Transformation & AI Intern)"],
        ["Đơn vị tham chiếu công khai", "Công ty Cổ phần Đầu tư EMI (https://emi.com.vn) — Nhơn Hòa 1 (50MW) & Nhơn Hòa 2 (50MW), Gia Lai"],
        ["Tuyên bố bảo mật", "100% dữ liệu vận hành là GIẢ LẬP (Synthetic). KHÔNG sử dụng dữ liệu SCADA thật hay thông tin nội bộ."],
        ["Kỳ mô phỏng", "01/01/2025 – 31/12/2025 (365 ngày × 24 tua-bin Vestas V150)"],
        ["Tổng số dòng thô", len(rows)],
        ["Giả định giá FIT tham chiếu", "8.5 US cents/kWh (QĐ 39/2018/QĐ-TTg) × 25,000 VND/USD = 2,125,000 VND/MWh"],
        ["Hệ số phát thải CO2 tham chiếu", "0.7711 tấn CO2/MWh (khớp tỷ lệ 256,000 tấn CO2 / 332,000 MWh công bố trên emi.com.vn)"],
    ]
    for r_idx, row in enumerate(meta_rows, start=1):
        ws_meta.append(row)
        if r_idx == 1:
            ws_meta.cell(row=1, column=1).font = Font(bold=True, size=13, color="0F3D3E")
    ws_meta.column_dimensions["A"].width = 34
    ws_meta.column_dimensions["B"].width = 95

    wb.save(output_path)


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    raw_excel_path = repo_root / "data" / "raw" / "nhon_hoa_wind_ops_raw.xlsx"

    rng = random.Random(SEED)
    baseline = generate_clean_baseline(rng)
    total_clean_mwh = sum(r["net_generation_mwh"] for r in baseline)
    total_co2_tons = total_clean_mwh * CO2_TONS_PER_MWH

    dirty_rows, injected_counts = inject_realistic_errors(baseline, rng)
    write_raw_excel(dirty_rows, raw_excel_path)

    print(f"Generated raw Excel: {raw_excel_path}")
    print(f"Baseline clean rows : {len(baseline):,}")
    print(f"Baseline net gen    : {total_clean_mwh:,.1f} MWh (EMI public ref: ~332,000 MWh)")
    print(f"Baseline CO2 avoided: {total_co2_tons:,.0f} tons (EMI public ref: ~256,000 tons)")
    print(f"Raw dirty rows      : {len(dirty_rows):,}")
    print("Injected error counts:")
    for k, v in injected_counts.items():
        print(f"  - {k}: {v}")


if __name__ == "__main__":
    main()

-- ============================================================================
-- EMI WindOps AI-Audit — SQL Verification & Executive KPI Queries (SQLite)
-- Reference Assets: Nhon Hoa 1 (50 MW) & Nhon Hoa 2 (50 MW), Gia Lai (Simulated)
-- ============================================================================

-- 1. Farm-Level Annual Executive KPI Summary
-- Note: Capacity Factor = SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24)
-- Weighted totals stay correct when periods or turbine ratings differ. In this dataset every row has the
-- same rating, so AVG(capacity_factor_pct) happens to give the same 39.08% for NH1.
SELECT
    farm_id,
    farm_name,
    COUNT(*) AS valid_turbine_days,
    ROUND(SUM(net_generation_mwh), 2) AS net_generation_mwh,
    ROUND(SUM(curtailment_mwh), 2) AS curtailment_mwh,
    ROUND(SUM(gross_potential_mwh), 2) AS gross_potential_mwh,
    ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS capacity_factor_pct,
    ROUND(AVG(availability_pct), 2) AS avg_availability_pct,
    ROUND(100.0 * SUM(curtailment_mwh) / NULLIF(SUM(gross_potential_mwh), 0), 2) AS curtailment_rate_pct,
    ROUND(SUM(net_generation_mwh) * 2.125 / 1000.0, 2) AS est_revenue_billion_vnd,
    ROUND(SUM(curtailment_mwh) * 2.125 / 1000.0, 2) AS est_curtailment_loss_billion_vnd,
    ROUND(SUM(net_generation_mwh) * 0.7711, 0) AS co2_avoided_tons,
    ROUND(SUM(om_cost_million_vnd) * 1000000.0 / NULLIF(SUM(net_generation_mwh), 0), 0) AS om_cost_vnd_per_mwh
FROM clean_daily_ops
GROUP BY farm_id, farm_name
ORDER BY farm_id;

-- 2. Monthly Seasonality & Grid Curtailment Concentration (Finding #1)
SELECT
    SUBSTR(date, 1, 7) AS year_month,
    ROUND(AVG(avg_wind_speed_ms), 2) AS avg_wind_ms,
    ROUND(SUM(net_generation_mwh), 2) AS net_generation_mwh,
    ROUND(SUM(curtailment_mwh), 2) AS curtailment_mwh,
    ROUND(100.0 * SUM(curtailment_mwh) / NULLIF(SUM(gross_potential_mwh), 0), 2) AS curtailment_rate_pct,
    ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS capacity_factor_pct,
    ROUND(SUM(curtailment_mwh) * 2.125 / 1000.0, 2) AS curtailment_loss_billion_vnd
FROM clean_daily_ops
GROUP BY SUBSTR(date, 1, 7)
ORDER BY year_month;

-- 3. Turbine Reliability Ranking & Chronic Underperformer Detection (Finding #2)
SELECT
    turbine_id,
    farm_id,
    COUNT(*) AS valid_days,
    ROUND(SUM(net_generation_mwh), 2) AS net_generation_mwh,
    ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS capacity_factor_pct,
    ROUND(AVG(availability_pct), 2) AS avg_availability_pct,
    SUM(CASE WHEN downtime_reason IN ('Gearbox Vibration', 'Pitch Control Fault') THEN 1 ELSE 0 END) AS major_fault_days,
    ROUND(SUM(om_cost_million_vnd), 2) AS total_om_million_vnd
FROM clean_daily_ops
GROUP BY turbine_id, farm_id
ORDER BY avg_availability_pct ASC, capacity_factor_pct ASC
LIMIT 10;

-- 4. Scheduled Maintenance Timing Impact (Peak NE Monsoon vs Transition Season)
SELECT
    CASE
        WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (11, 12, 1, 2) THEN 'Peak NE Monsoon (Nov-Feb)'
        WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (4, 5, 6) THEN 'Transition Low-Wind (Apr-Jun)'
        ELSE 'Other Months'
    END AS wind_season,
    COUNT(*) AS maintenance_turbine_days,
    ROUND(AVG(gross_potential_mwh), 2) AS avg_potential_mwh_per_day,
    ROUND(SUM(gross_potential_mwh * (100.0 - availability_pct) / 100.0), 2) AS est_maint_lost_mwh,
    ROUND(SUM(gross_potential_mwh * (100.0 - availability_pct) / 100.0) * 2.125, 2) AS est_maint_lost_million_vnd
FROM clean_daily_ops
WHERE downtime_reason = 'Scheduled Maintenance'
GROUP BY wind_season
ORDER BY est_maint_lost_mwh DESC;

-- 5. Data Quality Audit Log Breakdown (Finding #3)
SELECT
    rule_code,
    severity,
    action_taken,
    COUNT(*) AS issue_count
FROM data_audit_log
GROUP BY rule_code, severity, action_taken
ORDER BY issue_count DESC;

-- 6. Full 105 MW Portfolio Rollup (100 MW Wind + 5 MWp Rooftop Solar)
SELECT
    'Wind (Gia Lai)' AS segment,
    100.0 AS capacity_mw,
    ROUND(SUM(net_generation_mwh), 1) AS net_generation_mwh,
    ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS capacity_factor_pct,
    ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS est_revenue_billion_vnd,
    ROUND(SUM(co2_avoided_tons), 0) AS co2_avoided_tons
FROM clean_daily_ops
UNION ALL
SELECT
    'Rooftop Solar (Gia Lai & Kon Tum)' AS segment,
    5.0 AS capacity_mw,
    ROUND(SUM(net_generation_mwh), 1) AS net_generation_mwh,
    ROUND(100.0 * SUM(net_generation_mwh) / (5.0 * 365.0 * 24.0), 2) AS capacity_factor_pct,
    ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS est_revenue_billion_vnd,
    ROUND(SUM(co2_avoided_tons), 0) AS co2_avoided_tons
FROM solar_rooftop_monthly;

-- 7. Full 377 MW EMI Portfolio Rollup (105 MW Operating + 272 MW Approved 2026-2028 Pipeline)
SELECT
    'Operating Wind (Gia Lai)' AS segment,
    'Vận hành (FIT 8,5 US¢)' AS status_regime,
    100.0 AS capacity_mw,
    ROUND(SUM(net_generation_mwh), 1) AS est_annual_mwh,
    ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS annual_rev_or_capex_bil_vnd,
    'Doanh thu năm giả lập' AS financial_metric
FROM clean_daily_ops
UNION ALL
SELECT
    'Operating Rooftop Solar' AS segment,
    'Vận hành (FIT2 8,38 US¢)' AS status_regime,
    5.0 AS capacity_mw,
    ROUND(SUM(net_generation_mwh), 1) AS est_annual_mwh,
    ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS annual_rev_or_capex_bil_vnd,
    'Doanh thu năm giả lập' AS financial_metric
FROM solar_rooftop_monthly
UNION ALL
SELECT
    'Pipeline 2026-2028 (Ia Le & Chư Pưh)' AS segment,
    'Đã duyệt chủ trương (Hậu FIT / DPPA)' AS status_regime,
    ROUND(SUM(capacity_mw), 1) AS capacity_mw,
    ROUND(SUM(est_annual_mwh), 1) AS est_annual_mwh,
    ROUND(SUM(capex_billion_vnd), 1) AS annual_rev_or_capex_bil_vnd,
    'Tổng mức đầu tư (CAPEX)' AS financial_metric
FROM pipeline_projects_2026;



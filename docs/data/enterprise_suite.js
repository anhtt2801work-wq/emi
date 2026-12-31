/**
 * EMI WindOps Console — Enterprise Expansion Suite (TRANS-06)
 * Powers 5 enterprise modules:
 * 1. Full 105 MW Rooftop Solar & Wind–Solar Complementarity (Tab 1)
 * 2. Turbine Deep-Dive & Vestas V150-4.2MW Power Curve Side Drawer
 * 3. Live In-Browser SQL Console (sql.js + Read-Only SOP Guardrail)
 * 4. 4-Lane BPMN 2.0 Swimlane & Standard TRANS-06 Templates Hub (Tab 4)
 * 5. Mini-Capstone 6-Slide Deck & ROI Calculator + 60s Recruiter Tour + A4 PDF Briefing
 */
(function () {
  const fmt = (n, dec = 0) =>
    Number(n).toLocaleString('vi-VN', { minimumFractionDigits: dec, maximumFractionDigits: dec });

  const escHtml = (v) =>
    String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const downloadCsvRows = (cols, rows, filename) => {
    const esc = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const csv = [cols.join(','), ...rows.map((r) => r.map((v) => esc(v)).join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getThemeColors = () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      text: dark ? '#a5babd' : '#4a5a5e',
      grid: dark ? 'rgba(255,255,255,0.08)' : 'rgba(11,59,60,0.08)',
      windLine: dark ? '#2dd4bf' : '#0b3b3c',
      solarLine: '#d97706',
      ghiBar: dark ? 'rgba(251, 191, 36, 0.25)' : 'rgba(217, 119, 6, 0.16)',
      curveLine: dark ? '#5eead4' : '#0b3b3c',
    };
  };

  let windSolarChart = null;
  let drawerPowerChart = null;
  let currentDrawerTid = 'NH2-T09';

  // =========================================================================
  // 1. 5 MWp ROOFTOP SOLAR & WIND–SOLAR COMPLEMENTARITY (TAB 1)
  // =========================================================================
  function renderSolarSection() {
    const ent = window.EMI_ENTERPRISE_DATA;
    if (!ent || !ent.solar_summary) return;

    const kpiRow = document.getElementById('solarKpiRow');
    const tbody = document.getElementById('solarProjectTableBody');
    const canvas = document.getElementById('windSolarCompChart');
    if (!kpiRow || !tbody || !canvas) return;

    const tot = ent.solar_summary.totals;
    const dip = ent.solar_summary.cq1_dip;
    const windTotalMwh =
      window.EMI_DASHBOARD_DATA && window.EMI_DASHBOARD_DATA.before_after
        ? window.EMI_DASHBOARD_DATA.before_after.clean_net_gen_mwh
        : 328514.7;
    const fleet105Mwh = windTotalMwh + tot.net_generation_mwh;

    kpiRow.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Tổng danh mục EMI 105 MW</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">hub</span></span></div>
        <div class="kpi-value">${fmt(fleet105Mwh, 0)} MWh</div>
        <div class="kpi-sub">100 MW Gió + 5 MWp ĐMT áp mái</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Sản lượng ĐMT áp mái (5 MWp)</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">solar_power</span></span></div>
        <div class="kpi-value">${fmt(tot.net_generation_mwh, 1)} MWh</div>
        <div class="kpi-sub">CF: <strong>${fmt(tot.capacity_factor_pct, 2)}%</strong> · ~${fmt(tot.est_revenue_billion_vnd, 2)} tỷ VNĐ</div>
      </div>
      <div class="kpi-card warn">
        <div class="kpi-top"><span class="kpi-label">Performance Ratio (PR) TB</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">wb_sunny</span></span></div>
        <div class="kpi-value">${fmt(tot.avg_pr_pct, 2)}%</div>
        <div class="kpi-sub">Cảnh báo bụi CQ1 (T3–T4): <strong>${fmt(dip.dry_pr_pct, 1)}%</strong></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Bức xạ GHI TB &amp; CO2 Solar</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">eco</span></span></div>
        <div class="kpi-value">${fmt(tot.co2_avoided_tons, 0)} tấn</div>
        <div class="kpi-sub">GHI: <strong>${fmt(tot.avg_ghi, 2)} kWh/m²/ngày</strong> · Inv Avail ${fmt(tot.avg_inv_avail_pct, 2)}%</div>
      </div>
    `;

    tbody.innerHTML = ent.solar_summary.projects
      .map((p) => {
        const isSoiling = p.project_id === 'CQ1';
        return `
          <tr>
            <td class="mono"><strong>${escHtml(p.project_id)}</strong></td>
            <td><strong>${escHtml(p.project_name)}</strong></td>
            <td>${escHtml(p.province)}</td>
            <td>${fmt(p.capacity_mwp, 1)} MWp</td>
            <td>${fmt(p.avg_ghi, 2)}</td>
            <td>${fmt(p.avg_pr_pct, 2)}% ${isSoiling ? `<span class="pill high" style="margin-left:4px;">T3–T4: ${fmt(p.min_pr_pct, 1)}%</span>` : ''}</td>
            <td>${fmt(p.net_generation_mwh, 1)} MWh</td>
            <td>${fmt(p.capacity_factor_pct, 2)}%</td>
            <td>${isSoiling
              ? '<span class="pill high">Nên vệ sinh pin T3–T4</span>'
              : '<span class="pill ok">Ổn định chuẩn</span>'}</td>
          </tr>
        `;
      })
      .join('');

    const c = getThemeColors();
    const ws = ent.wind_solar_monthly;
    if (windSolarChart) windSolarChart.destroy();
    windSolarChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ws.map((m) => m.year_month.slice(5) + '/25'),
        datasets: [
          {
            label: 'Bức xạ GHI (kWh/m²/ngày)',
            data: ws.map((m) => m.solar_ghi),
            backgroundColor: c.ghiBar,
            borderColor: 'rgba(217, 119, 6, 0.5)',
            borderWidth: 1,
            borderRadius: 4,
            yAxisID: 'y1',
            order: 3,
          },
          {
            label: 'CF Điện gió 100 MW (%)',
            type: 'line',
            data: ws.map((m) => m.wind_cf_pct),
            borderColor: c.windLine,
            backgroundColor: c.windLine,
            borderWidth: 2.6,
            tension: 0.35,
            pointRadius: 3.5,
            yAxisID: 'y',
            order: 1,
          },
          {
            label: 'CF ĐMT áp mái 5 MWp (%)',
            type: 'line',
            data: ws.map((m) => m.solar_cf_pct),
            borderColor: c.solarLine,
            backgroundColor: c.solarLine,
            borderWidth: 2.6,
            borderDash: [5, 4],
            tension: 0.35,
            pointRadius: 3.5,
            yAxisID: 'y',
            order: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { ticks: { color: c.text }, grid: { display: false } },
          y: {
            min: 0,
            max: 65,
            ticks: { color: c.text, callback: (v) => v + '%' },
            grid: { color: c.grid },
            title: { display: true, text: 'Capacity Factor (%)', color: c.text },
          },
          y1: {
            position: 'right',
            min: 0,
            max: 8,
            ticks: { color: c.text },
            grid: { drawOnChartArea: false },
            title: { display: true, text: 'GHI (kWh/m²/ngày)', color: c.text },
          },
        },
        plugins: {
          legend: { position: 'bottom', labels: { color: c.text, boxWidth: 14 } },
          tooltip: {
            callbacks: {
              afterBody: (items) => {
                const row = ws[items[0].dataIndex];
                return [
                  `Sản lượng Gió: ${fmt(row.wind_net_mwh, 0)} MWh`,
                  `Sản lượng ĐMT: ${fmt(row.solar_net_mwh, 1)} MWh (PR ${fmt(row.solar_pr_pct, 1)}%)`,
                ];
              },
            },
          },
        },
      },
    });
  }

  // =========================================================================
  // 2. TURBINE DEEP-DIVE & VESTAS V150 POWER CURVE SIDE DRAWER
  // =========================================================================
  function initTurbineDrawer() {
    const drawer = document.getElementById('turbineDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('closeDrawerBtn');
    const select = document.getElementById('drawerTurbineSelect');
    if (!drawer || !backdrop || !closeBtn || !select) return;

    const turbines = (window.EMI_DASHBOARD_DATA && window.EMI_DASHBOARD_DATA.turbines) || [];
    select.innerHTML = turbines
      .map((t) => `<option value="${escHtml(t.turbine_id)}">${escHtml(t.turbine_id)} (${escHtml(t.farm_id)}) — Avail ${fmt(t.avg_availability_pct, 2)}%</option>`)
      .join('');

    select.addEventListener('change', () => renderTurbineDrawer(select.value));
    closeBtn.addEventListener('click', closeTurbineDrawer);
    backdrop.addEventListener('click', closeTurbineDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeTurbineDrawer();
    });

    document.querySelectorAll('#quickTurbineChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => openTurbineDrawer(btn.dataset.tid));
    });
  }

  function closeTurbineDrawer() {
    const drawer = document.getElementById('turbineDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  function renderTurbineDrawer(tid) {
    const ent = window.EMI_ENTERPRISE_DATA;
    const dash = window.EMI_DASHBOARD_DATA;
    if (!ent || !dash) return;
    currentDrawerTid = tid;

    const select = document.getElementById('drawerTurbineSelect');
    if (select && select.value !== tid) select.value = tid;

    const t = dash.turbines.find((x) => x.turbine_id === tid);
    const pts = (ent.turbine_daily && ent.turbine_daily[tid]) || [];
    if (!t || !pts.length) return;

    const farmTurbines = dash.turbines.filter((x) => x.farm_id === t.farm_id);
    const farmMedNet = farmTurbines.map((x) => x.net_generation_mwh).sort((a, b) => a - b)[Math.floor(farmTurbines.length / 2)];
    const deltaMwh = t.net_generation_mwh - farmMedNet;
    const deltaRevBillion = (deltaMwh * 2.125) / 1000.0;

    let badgeHtml = '<span class="pill ok">VẬN HÀNH TỐT (≥ 97%)</span>';
    let insightText = `Tua-bin <strong>${escHtml(tid)}</strong> vận hành bám sát đường cong công suất lý thuyết Vestas V150-4.2MW. Các điểm nằm thấp dưới đường cong chủ yếu rơi vào mùa gió Đông Bắc (T11–T02) do lệnh cắt giảm lưới NSMO.`;
    if (tid === 'NH2-T09') {
      badgeHtml = '<span class="pill critical">CẢNH BÁO ĐỎ · PITCH FAULT</span>';
      insightText = `<strong>Phát hiện kỹ thuật (NH2-T09):</strong> Xuất hiện cụm điểm phân tán đỏ rơi sâu dưới đường cong Vestas V150 ngay cả ở tốc độ gió 7–11 m/s do <strong>${t.major_fault_days} ngày lỗi Pitch Control</strong>. Độ sẵn sàng chỉ đạt <strong>${fmt(t.avg_availability_pct, 2)}%</strong>, làm hụt khoảng <strong>${fmt(Math.abs(deltaMwh), 0)} MWh (~${fmt(Math.abs(deltaRevBillion), 2)} tỷ VNĐ)</strong> so với trung vị cụm ${t.farm_id}.`;
    } else if (tid === 'NH1-T07') {
      badgeHtml = '<span class="pill critical">CẢNH BÁO ĐỎ · GEARBOX VIBRATION</span>';
      insightText = `<strong>Phát hiện kỹ thuật (NH1-T07):</strong> Độ sẵn sàng giảm xuống <strong>${fmt(t.avg_availability_pct, 2)}%</strong> với <strong>${t.major_fault_days} ngày rung bất thường hộp số (Gearbox Vibration)</strong>. Đề xuất chuyển chuyên viên O&M ưu tiên phân tích phổ rung SCADA 10 phút & dầu bôi trơn trước mùa gió lớn tiếp theo.`;
    }

    document.getElementById('drawerTitle').textContent = `Phân tích Chuyên sâu: ${tid}`;
    document.getElementById('drawerBadge').innerHTML = badgeHtml;
    document.getElementById('drawerInsight').innerHTML = insightText;

    document.getElementById('drawerKpiGrid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Sản lượng phát sạch</span></div>
        <div class="kpi-value" style="font-size:1.25rem;">${fmt(t.net_generation_mwh, 0)} MWh</div>
        <div class="kpi-sub">So với TV cụm ${t.farm_id}: <strong style="color:${deltaMwh >= 0 ? 'var(--ok)' : 'var(--danger)'};">${deltaMwh >= 0 ? '+' : ''}${fmt(deltaMwh, 0)} MWh</strong></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Weighted CF%</span></div>
        <div class="kpi-value" style="font-size:1.25rem;">${fmt(t.capacity_factor_pct, 2)}%</div>
        <div class="kpi-sub">${t.valid_days} ngày hợp lệ</div>
      </div>
      <div class="kpi-card ${t.avg_availability_pct < 93 ? 'danger' : t.avg_availability_pct < 97 ? 'warn' : ''}">
        <div class="kpi-top"><span class="kpi-label">Availability TB</span></div>
        <div class="kpi-value" style="font-size:1.25rem;">${fmt(t.avg_availability_pct, 2)}%</div>
        <div class="kpi-sub">Ngưỡng chuẩn: ≥ 97,0%</div>
      </div>
      <div class="kpi-card ${t.major_fault_days > 0 ? 'danger' : ''}">
        <div class="kpi-top"><span class="kpi-label">Sự cố lớn &amp; O&amp;M</span></div>
        <div class="kpi-value" style="font-size:1.25rem;">${t.major_fault_days} ngày</div>
        <div class="kpi-sub">O&amp;M: ${fmt(t.total_om_million_vnd, 1)} tr VNĐ</div>
      </div>
    `;

    // Split points by downtime reason index: 0=None, 1=Curtailment, 2=Maint, 3/4=Fault
    const gNormal = [];
    const gCurt = [];
    const gMaint = [];
    const gFault = [];
    const counts = {};
    const lostMwh = {};
    ent.reasons.forEach((r) => { counts[r] = 0; lostMwh[r] = 0; });

    pts.forEach((p) => {
      const [mmdd, wind, actualMw, potMw, avail, curt, net, rIdx] = p;
      const rName = ent.reasons[rIdx] || 'None';
      counts[rName] = (counts[rName] || 0) + 1;
      const gap = Math.max(0, potMw * 24 - net);
      lostMwh[rName] = (lostMwh[rName] || 0) + gap;
      const pt = { x: wind, y: actualMw, mmdd, avail, curt, net, reason: rName };
      if (rIdx === 0) gNormal.push(pt);
      else if (rIdx === 1) gCurt.push(pt);
      else if (rIdx === 2) gMaint.push(pt);
      else gFault.push(pt);
    });

    const c = getThemeColors();
    const canvas = document.getElementById('drawerPowerCurveChart');
    if (drawerPowerChart) drawerPowerChart.destroy();
    drawerPowerChart = new Chart(canvas, {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Đường cong lý thuyết Vestas V150',
            type: 'line',
            data: ent.theoretical_v150_curve,
            borderColor: c.curveLine,
            backgroundColor: c.curveLine,
            borderWidth: 2.4,
            pointRadius: 0,
            tension: 0.25,
            showLine: true,
            order: 0,
          },
          {
            label: `Vận hành chuẩn (${gNormal.length})`,
            data: gNormal,
            backgroundColor: 'rgba(13, 148, 136, 0.55)',
            pointRadius: 2.8,
            order: 3,
          },
          {
            label: `Cắt giảm lưới (${gCurt.length})`,
            data: gCurt,
            backgroundColor: 'rgba(217, 119, 6, 0.72)',
            pointRadius: 3.1,
            order: 2,
          },
          {
            label: `Bảo trì định kỳ (${gMaint.length})`,
            data: gMaint,
            backgroundColor: 'rgba(3, 105, 161, 0.85)',
            pointRadius: 3.8,
            pointStyle: 'triangle',
            order: 1,
          },
          {
            label: `Sự cố Pitch / Hộp số (${gFault.length})`,
            data: gFault,
            backgroundColor: 'rgba(220, 38, 38, 0.88)',
            pointRadius: 4.1,
            pointStyle: 'rectRot',
            order: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            type: 'linear',
            min: 0,
            max: 26,
            ticks: { color: c.text },
            grid: { color: c.grid },
            title: { display: true, text: 'Tốc độ gió TB ngày (m/s)', color: c.text },
          },
          y: {
            min: 0,
            max: 4.5,
            ticks: { color: c.text },
            grid: { color: c.grid },
            title: { display: true, text: 'Công suất phát TB ngày (MW)', color: c.text },
          },
        },
        plugins: {
          legend: { position: 'bottom', labels: { color: c.text, boxWidth: 10, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const raw = ctx.raw;
                if (!raw.mmdd) return `Lý thuyết: ${fmt(raw.y, 2)} MW @ ${fmt(raw.x, 1)} m/s`;
                return `${raw.mmdd}/25 | Gió ${fmt(raw.x, 1)} m/s → ${fmt(raw.y, 2)} MW | Avail ${fmt(raw.avail, 1)}% (${raw.reason})`;
              },
            },
          },
        },
      },
    });

    const summaryEl = document.getElementById('drawerFaultSummary');
    summaryEl.innerHTML = ent.reasons
      .filter((r) => counts[r] > 0)
      .map((r) => `
        <tr>
          <td><strong>${escHtml(r)}</strong></td>
          <td>${counts[r]} ngày</td>
          <td>${fmt(lostMwh[r], 1)} MWh</td>
          <td>${fmt(lostMwh[r] * 2.125, 1)} tr VNĐ</td>
        </tr>
      `)
      .join('');
  }

  function openTurbineDrawer(tid) {
    const drawer = document.getElementById('turbineDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (!drawer || !backdrop) return;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    renderTurbineDrawer(tid);
  }

  // =========================================================================
  // 3. LIVE IN-BROWSER SQL CONSOLE (sql.js + Read-Only SOP Guardrail)
  // =========================================================================
  let sqlDb = null;
  let sqlInitPromise = null;
  let lastSqlCols = [];
  let lastSqlRows = [];

  const SQL_PRESETS = [
    {
      id: 'Q1',
      label: 'Q1: KPI cấp Nhà máy (Weighted CF%)',
      sql: `-- KPI cấp nhà máy (dùng tổng trọng số, tránh sai lệch AVERAGE)\nSELECT\n  farm_id,\n  farm_name,\n  COUNT(*) AS valid_turbine_days,\n  ROUND(SUM(net_generation_mwh), 1) AS net_mwh,\n  ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS weighted_cf_pct,\n  ROUND(AVG(availability_pct), 2) AS avg_avail_pct,\n  ROUND(SUM(curtailment_mwh) * 2.125 / 1000.0, 2) AS curt_loss_billion_vnd\nFROM clean_daily_ops\nGROUP BY farm_id, farm_name\nORDER BY farm_id;`,
    },
    {
      id: 'Q2',
      label: 'Q2: Mùa vụ & Cắt giảm lưới (T11–T02)',
      sql: `-- Phân tích mùa vụ gió Đông Bắc & đỉnh cắt giảm lưới NSMO\nSELECT\n  year_month,\n  ROUND(AVG(avg_wind_speed_ms), 2) AS avg_wind_ms,\n  ROUND(SUM(net_generation_mwh), 1) AS net_mwh,\n  ROUND(SUM(curtailment_mwh), 1) AS curt_mwh,\n  ROUND(100.0 * SUM(curtailment_mwh) / NULLIF(SUM(gross_potential_mwh), 0), 2) AS curt_rate_pct,\n  ROUND(SUM(curtailment_mwh) * 2.125 / 1000.0, 2) AS loss_billion_vnd\nFROM clean_daily_ops\nGROUP BY year_month\nORDER BY year_month;`,
    },
    {
      id: 'Q3',
      label: 'Q3: Top 8 Tua-bin độ sẵn sàng thấp nhất',
      sql: `-- Xếp hạng độ tin cậy 24 tua-bin Vestas V150 (Phát hiện #2)\nSELECT\n  turbine_id,\n  farm_id,\n  ROUND(AVG(availability_pct), 2) AS avg_avail_pct,\n  ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS cf_pct,\n  SUM(CASE WHEN downtime_reason IN ('Gearbox Vibration', 'Pitch Control Fault') THEN 1 ELSE 0 END) AS major_fault_days,\n  ROUND(SUM(om_cost_million_vnd), 1) AS om_million_vnd\nFROM clean_daily_ops\nGROUP BY turbine_id, farm_id\nORDER BY avg_avail_pct ASC\nLIMIT 8;`,
    },
    {
      id: 'Q4',
      label: 'Q4: Chi phí cơ hội Bảo trì theo mùa',
      sql: `-- So sánh tổn thất bảo trì định kỳ giữa mùa gió mạnh và gió thấp\nSELECT\n  CASE\n    WHEN CAST(SUBSTR(date, 6, 2) AS INT) IN (11,12,1,2) THEN 'Mùa gió mạnh (T11–T02)'\n    WHEN CAST(SUBSTR(date, 6, 2) AS INT) IN (4,5,6) THEN 'Mùa gió thấp (T04–T06)'\n    ELSE 'Khác'\n  END AS season,\n  COUNT(*) AS maint_days,\n  ROUND(AVG(gross_potential_mwh), 2) AS avg_potential_mwh_day,\n  ROUND(SUM(gross_potential_mwh * (100.0 - availability_pct) / 100.0), 1) AS est_lost_mwh,\n  ROUND(SUM(gross_potential_mwh * (100.0 - availability_pct) / 100.0) * 2.125, 1) AS est_lost_million_vnd\nFROM clean_daily_ops\nWHERE downtime_reason = 'Scheduled Maintenance'\nGROUP BY season\nORDER BY avg_potential_mwh_day DESC;`,
    },
    {
      id: 'Q5',
      label: 'Q5: Thống kê 186 lỗi Kiểm toán',
      sql: `-- Truy vết nhật ký Data_Audit_Log theo 7 quy tắc (Phát hiện #3)\nSELECT\n  rule_code,\n  severity,\n  action_taken,\n  COUNT(*) AS issue_count\nFROM data_audit_log\nGROUP BY rule_code, severity, action_taken\nORDER BY issue_count DESC;`,
    },
    {
      id: 'Q6',
      label: 'Q6: Tổng hợp Danh mục 105 MW (Gió + ĐMT)',
      sql: `-- Hợp nhất 100 MW Điện gió & 5 MWp ĐMT áp mái Tây Nguyên\nSELECT\n  'Wind (Gia Lai)' AS segment,\n  100.0 AS capacity_mw,\n  ROUND(SUM(net_generation_mwh), 1) AS net_mwh,\n  ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS cf_pct,\n  ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS rev_billion_vnd,\n  ROUND(SUM(co2_avoided_tons), 0) AS co2_tons\nFROM clean_daily_ops\nUNION ALL\nSELECT\n  'Rooftop Solar (Gia Lai & Kon Tum)' AS segment,\n  5.0 AS capacity_mw,\n  ROUND(SUM(net_generation_mwh), 1) AS net_mwh,\n  ROUND(100.0 * SUM(net_generation_mwh) / (5.0 * 365.0 * 24.0), 2) AS cf_pct,\n  ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS rev_billion_vnd,\n  ROUND(SUM(co2_avoided_tons), 0) AS co2_tons\nFROM solar_rooftop_monthly;`,
    },
    {
      id: 'Q7',
      label: 'Q7: Toàn bộ Danh mục 377 MW (105 MW + Pipeline 272 MW)',
      sql: `-- Hợp nhất 105 MW đang vận hành + 272 MW Pipeline 2026-2028 (~6.610 tỷ CAPEX)\nSELECT\n  'Operating Wind (Gia Lai)' AS segment,\n  'Vận hành (FIT 8,5 US¢)' AS status_regime,\n  100.0 AS capacity_mw,\n  ROUND(SUM(net_generation_mwh), 1) AS est_annual_mwh,\n  ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2) AS rev_or_capex_bil_vnd,\n  'Doanh thu năm giả lập' AS metric\nFROM clean_daily_ops\nUNION ALL\nSELECT\n  'Operating Rooftop Solar',\n  'Vận hành (FIT2 8,38 US¢)',\n  5.0,\n  ROUND(SUM(net_generation_mwh), 1),\n  ROUND(SUM(est_revenue_million_vnd) / 1000.0, 2),\n  'Doanh thu năm giả lập'\nFROM solar_rooftop_monthly\nUNION ALL\nSELECT\n  'Pipeline 2026-2028 (Ia Le & Chư Pưh)',\n  'Đã duyệt NĐT (Hậu FIT / DPPA)',\n  ROUND(SUM(capacity_mw), 1),\n  ROUND(SUM(est_annual_mwh), 1),\n  ROUND(SUM(capex_billion_vnd), 1),\n  'Tổng mức đầu tư (CAPEX)'\nFROM pipeline_projects_2026;`,
    },
  ];

  async function ensureSqlDb() {
    if (sqlDb) return sqlDb;
    if (sqlInitPromise) return sqlInitPromise;

    sqlInitPromise = (async () => {
      if (typeof window.initSqlJs !== 'function') {
        throw new Error('Thư viện sql.js CDN chưa tải xong (cần kết nối mạng lần đầu).');
      }
      const SQL = await window.initSqlJs({
        locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0/${file}`,
      });

      let dbUint8 = null;
      if (window.EMI_SQLITE_GZ_B64 && typeof DecompressionStream !== 'undefined') {
        const binStr = atob(window.EMI_SQLITE_GZ_B64);
        const gzBytes = new Uint8Array(binStr.length);
        for (let i = 0; i < binStr.length; i++) gzBytes[i] = binStr.charCodeAt(i);
        const stream = new Blob([gzBytes]).stream().pipeThrough(new DecompressionStream('gzip'));
        const buf = await new Response(stream).arrayBuffer();
        dbUint8 = new Uint8Array(buf);
      } else {
        const res = await fetch('./data/emi_windops.db');
        if (!res.ok) throw new Error('Không tải được file cơ sở dữ liệu emi_windops.db.');
        dbUint8 = new Uint8Array(await res.arrayBuffer());
      }
      sqlDb = new SQL.Database(dbUint8);
      return sqlDb;
    })();

    return sqlInitPromise;
  }

  function isReadOnlySql(rawSql) {
    const cleaned = rawSql
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/--.*$/gm, ' ')
      .trim();
    if (!cleaned) return { ok: false, reason: 'EMPTY' };
    const firstWord = cleaned.split(/\s+/)[0].toUpperCase();
    const blocked = /\b(DROP|DELETE|UPDATE|INSERT|ALTER|REPLACE|CREATE|ATTACH|DETACH|VACUUM)\b/i;
    if (!['SELECT', 'WITH', 'PRAGMA', 'EXPLAIN'].includes(firstWord) || blocked.test(cleaned)) {
      return { ok: false, reason: 'MUTATION_BLOCKED' };
    }
    return { ok: true, sql: cleaned };
  }

  async function runSqlQuery() {
    const editor = document.getElementById('sqlEditor');
    const statusBar = document.getElementById('sqlStatusBar');
    const thead = document.getElementById('sqlResultHead');
    const tbody = document.getElementById('sqlResultBody');
    const dlBtn = document.getElementById('dlSqlCsvBtn');
    if (!editor || !statusBar || !thead || !tbody) return;

    const check = isReadOnlySql(editor.value);
    if (!check.ok) {
      thead.innerHTML = '';
      tbody.innerHTML = '';
      dlBtn.disabled = true;
      if (check.reason === 'EMPTY') {
        statusBar.innerHTML = '<span class="pill medium">Vui lòng nhập câu lệnh SQL SELECT để chạy.</span>';
      } else {
        statusBar.innerHTML = '<span class="pill critical">Chặn theo SOP-TRANS-01 &amp; Mục 3 JD: Thực tập sinh chỉ truy vấn đọc-hiểu (Read-Only), không sửa/xóa dữ liệu gốc.</span>';
      }
      return;
    }

    statusBar.innerHTML = '<span class="pill low">Đang khởi tạo SQLite WebAssembly &amp; thực thi truy vấn...</span>';
    try {
      const db = await ensureSqlDb();
      const t0 = performance.now();
      const res = db.exec(check.sql);
      const ms = (performance.now() - t0).toFixed(1);

      if (!res || !res.length) {
        thead.innerHTML = '';
        tbody.innerHTML = '<tr><td style="text-align:center;color:var(--text-muted);">Truy vấn thành công — 0 dòng trả về.</td></tr>';
        dlBtn.disabled = true;
        statusBar.innerHTML = `<span class="pill ok">Hoàn tất trong ${ms} ms · 0 dòng</span>`;
        return;
      }

      const { columns, values } = res[0];
      lastSqlCols = columns;
      lastSqlRows = values;
      dlBtn.disabled = false;

      thead.innerHTML = `<tr>${columns.map((col) => `<th>${escHtml(col)}</th>`).join('')}</tr>`;
      const showRows = values.slice(0, 200);
      tbody.innerHTML = showRows
        .map((row) => `<tr>${row.map((v) => `<td class="mono">${escHtml(v)}</td>`).join('')}</tr>`)
        .join('');

      statusBar.innerHTML = `
        <span class="pill ok">Thực thi thành công trong ${ms} ms</span>
        <span style="font-size:0.78rem;color:var(--text-secondary);">Trả về <strong>${values.length}</strong> dòng${values.length > 200 ? ' (hiển thị 200 dòng đầu — tải CSV để xem đủ)' : ''} · Chế độ: <strong>Read-Only</strong></span>
      `;
    } catch (err) {
      thead.innerHTML = '';
      tbody.innerHTML = '';
      dlBtn.disabled = true;
      statusBar.innerHTML = `<span class="pill critical">Lỗi SQL: ${escHtml(err.message)}</span>`;
    }
  }

  function initSqlConsole() {
    const chips = document.getElementById('sqlPresetChips');
    const editor = document.getElementById('sqlEditor');
    const runBtn = document.getElementById('runSqlBtn');
    const dlBtn = document.getElementById('dlSqlCsvBtn');
    const schemaBar = document.getElementById('sqlSchemaBar');
    if (!chips || !editor || !runBtn) return;

    chips.innerHTML = SQL_PRESETS.map(
      (p, i) => `<button type="button" class="chip ${i === 0 ? 'selected' : ''}" data-sql-id="${p.id}">${i === 0 ? '<span class="ms">check</span>' : ''}${escHtml(p.label)}</button>`
    ).join('');
    editor.value = SQL_PRESETS[0].sql;

    chips.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = SQL_PRESETS.find((x) => x.id === btn.dataset.sqlId);
        if (!p) return;
        if (window.setChipSelection) window.setChipSelection('sqlPresetChips', 'sqlId', p.id);
        editor.value = p.sql;
        runSqlQuery();
      });
    });

    if (schemaBar) {
      schemaBar.querySelectorAll('[data-schema-tbl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tbl = btn.dataset.schemaTbl;
          editor.value = `SELECT * FROM ${tbl} LIMIT 20;`;
          runSqlQuery();
        });
      });
    }

    runBtn.addEventListener('click', runSqlQuery);
    editor.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runSqlQuery();
      }
    });
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        if (lastSqlCols.length) downloadCsvRows(lastSqlCols, lastSqlRows, 'emi_sql_query_result.csv');
      });
    }
  }

  // =========================================================================
  // 4. STANDARD TRANS-06 BUSINESS TEMPLATES HUB (TAB 4)
  // =========================================================================
  function initTemplatesHub() {
    const ent = window.EMI_ENTERPRISE_DATA;
    const chips = document.getElementById('templateChips');
    const stage = document.getElementById('templateStage');
    const dlXlsxBtn = document.getElementById('dlTemplatesXlsxBtn');
    const dlCsvBtn = document.getElementById('dlTemplateCsvBtn');
    if (!ent || !ent.templates || !chips || !stage) return;

    let activeTplId = ent.templates[0].id;

    const renderTemplate = (id) => {
      activeTplId = id;
      const tpl = ent.templates.find((t) => t.id === id) || ent.templates[0];
      stage.innerHTML = `
        <div class="lesson-callout" style="margin-top:0;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
          <div>
            <strong>${escHtml(tpl.title)}</strong>
            <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">${escHtml(tpl.desc)}</div>
          </div>
          <span class="pill low">Sheet: ${escHtml(tpl.sheet_name)}</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr>${tpl.columns.map((c) => `<th>${escHtml(c)}</th>`).join('')}</tr></thead>
            <tbody>
              ${tpl.rows.map((r) => `<tr>${r.map((val, ci) => `<td ${ci === 0 ? 'class="mono" style="font-weight:700;"' : ''}>${escHtml(val)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    };

    chips.innerHTML = ent.templates
      .map(
        (t, i) =>
          `<button type="button" class="chip ${i === 0 ? 'selected' : ''}" data-tpl="${escHtml(t.id)}">${i === 0 ? '<span class="ms">check</span>' : ''}${escHtml(t.id)}</button>`
      )
      .join('');
    chips.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.setChipSelection) window.setChipSelection('templateChips', 'tpl', btn.dataset.tpl);
        renderTemplate(btn.dataset.tpl);
      });
    });
    renderTemplate(activeTplId);

    if (dlCsvBtn) {
      dlCsvBtn.addEventListener('click', () => {
        const tpl = ent.templates.find((t) => t.id === activeTplId);
        if (tpl) downloadCsvRows(tpl.columns, tpl.rows, `${tpl.sheet_name}.csv`);
      });
    }

    if (dlXlsxBtn) {
      dlXlsxBtn.addEventListener('click', () => {
        // Generate fresh 4-sheet workbook client-side via SheetJS if available (works offline too!)
        if (typeof window.XLSX !== 'undefined') {
          const wb = XLSX.utils.book_new();
          ent.templates.forEach((t) => {
            const aoa = [[t.title], [t.desc], [], t.columns, ...t.rows];
            const ws = XLSX.utils.aoa_to_sheet(aoa);
            XLSX.utils.book_append_sheet(wb, ws, t.sheet_name.slice(0, 31));
          });
          XLSX.writeFile(wb, 'EMI_TRANS06_Standard_Templates.xlsx');
          if (window.showToast) window.showToast('Đã xuất workbook Excel 4 biểu mẫu chuẩn TRANS-06!');
        } else {
          window.open('./templates/EMI_TRANS06_Standard_Templates.xlsx', '_blank');
        }
      });
    }
  }

  // =========================================================================
  // 5. MINI-CAPSTONE 6-SLIDE DECK & ROI CALCULATOR (TAB CAPSTONE)
  // =========================================================================
  const CAPSTONE_SLIDES = [
    {
      tag: 'Slide 1 / 6 · Bối cảnh & Vấn đề',
      title: 'Điểm nghẽn Báo cáo Vận hành Thủ công trên Danh mục 105 MW',
      body: `
        <div class="cap-grid">
          <div class="cap-card warn">
            <h4><span class="ms" style="color:var(--warn);">warning</span>Rủi ro số liệu thô không kiểm định</h4>
            <p>Trên 8.794 dòng dữ liệu giả lập Nhơn Hòa 1 &amp; 2, chỉ <strong>18 lỗi nhập nhầm kWh→MWh</strong> và <strong>34 dòng trùng</strong> đủ làm thổi phồng sản lượng năm thêm <strong>+187,94%</strong> (945.921 vs. 328.515 MWh).</p>
          </div>
          <div class="cap-card">
            <h4><span class="ms" style="color:var(--accent);">schedule</span>Tốn giờ công đối chiếu thủ công</h4>
            <p>Ghép file Excel từ nhiều tổ đội gió (Gia Lai) và ĐMT áp mái (Gia Lai &amp; Kon Tum) lặp đi lặp lại mỗi tuần/tháng khiến chuyên viên mất nhiều thời gian định dạng lại ngày, mã tua-bin và nhãn dừng máy.</p>
          </div>
          <div class="cap-card danger">
            <h4><span class="ms" style="color:var(--danger);">psychology_alt</span>Rủi ro dùng AI thiếu Guardrail</h4>
            <p>Nếu đưa trực tiếp bảng thô vào chatbot AI, AI có thể tự tính trung bình không trọng số, tự bịa giá trị cho 32 ô trống hoặc nhầm khung giá FIT/chuyển tiếp khi viết nháp báo cáo cho Ban Lãnh đạo.</p>
          </div>
        </div>
        <div class="lesson-callout" style="margin-top:14px;">
          <strong>Mục tiêu Đề tài cải tiến (khớp Mục 2 &amp; 6 JD TRANS-06):</strong> Thiết kế và chứng minh một <em>Cổng Kiểm định Dữ liệu 7-Rule + Cơ sở dữ liệu SQLite Read-Only + Trợ lý kiểm chứng AI có giám sát (Human-in-the-Loop)</em> chạy an toàn 100% ngoài vùng SCADA.
        </div>
      `,
    },
    {
      tag: 'Slide 2 / 6 · Cải tiến Quy trình',
      title: 'Đối chiếu As-Is (Thủ công) vs. To-Be (Chuẩn hóa & Kiểm soát AI)',
      body: `
        <div class="ai-compare-grid" style="margin-top:0;">
          <div class="ai-box bad">
            <div class="ai-box-head"><span><span class="ms">history</span>Quy trình As-Is (Thủ công)</span><span class="pill critical">Rủi ro cao</span></div>
            <ul style="padding-left:18px;font-size:0.83rem;line-height:1.65;">
              <li>Gửi nhiều file Excel rời rạc, sai lệch định dạng ngày/nhãn lỗi.</li>
              <li>Kiểm tra bằng mắt thường — dễ bỏ sót lỗi kWh/MWh và dòng trùng.</li>
              <li>Thiếu nhật ký truy vết (ai sửa ô nào, sửa lúc nào, lý do gì).</li>
              <li>Dùng AI tóm tắt trực tiếp bảng thô → sai số học và quy chế giá.</li>
            </ul>
          </div>
          <div class="ai-box good">
            <div class="ai-box-head"><span><span class="ms">auto_awesome</span>Quy trình To-Be (EMI WindOps)</span><span class="pill ok">Chuẩn hóa &amp; Truy vết</span></div>
            <ul style="padding-left:18px;font-size:0.83rem;line-height:1.65;">
              <li>Chạy <strong>7-Rule Data Quality Gate</strong> (Python hoặc Live Browser Auditor).</li>
              <li>Ghi mọi lỗi phát hiện vào <strong>Data_Audit_Log</strong> &amp; Phiếu BM-TRANS-01.</li>
              <li>Lưu trữ tập trung trên <strong>SQLite Read-Only</strong> + Excel công thức động <code>SUMIFS</code>.</li>
              <li>Mọi diễn giải của AI đều phải vượt qua checklist kiểm chứng SQL/SOP (BM-TRANS-02).</li>
            </ul>
          </div>
        </div>
      `,
    },
    {
      tag: 'Slide 3 / 6 · Bảo mật OT/IT',
      title: 'Kiến trúc Bảo mật Zero-SCADA (Tuân thủ Mục 3 JD & NIST SP 800-82)',
      body: `
        <div class="flow-steps">
          <div class="flow-step" style="border-left:3px solid var(--danger);">
            <div class="step-idx" style="color:var(--danger);">Vùng OT / SCADA (Cấm truy cập)</div>
            <h4>24 Tua-bin &amp; TBA 220kV</h4>
            <p>Chỉ kỹ sư vận hành được phân quyền truy cập. Không cấp tài khoản cho thực tập sinh hoặc công cụ AI.</p>
          </div>
          <div class="flow-step">
            <div class="step-idx">Ranh giới một chiều</div>
            <h4>Data Diode / Xuất file ẩn danh</h4>
            <p>Bản trích xuất mẫu / giả lập được duyệt trước khi đưa ra vùng văn phòng. Gỡ bỏ thông tin cá nhân (PII).</p>
          </div>
          <div class="flow-step">
            <div class="step-idx">Vùng IT / Analytics</div>
            <h4>Python ETL + SQLite Read-Only</h4>
            <p>Áp dụng 7 quy tắc vật lý Vestas V150, ghi Audit Log và kiểm chứng chéo KPI bằng truy vấn chỉ đọc.</p>
          </div>
          <div class="flow-step">
            <div class="step-idx">Kiểm soát AI &amp; Duyệt</div>
            <h4>HITL Verification &amp; RACI</h4>
            <p>TTS lập dự thảo trên dữ liệu sạch/ẩn danh; Chuyên viên xác minh; Trưởng ban phê duyệt cuối.</p>
          </div>
        </div>
      `,
    },
    {
      tag: 'Slide 4 / 6 · Kết quả Thực nghiệm',
      title: 'Kết quả trên bộ dữ liệu giả lập 105 MW',
      body: `
        <div class="kpi-grid" style="margin-bottom:12px;">
          <div class="kpi-card">
            <div class="kpi-top"><span class="kpi-label">Chất lượng dữ liệu</span></div>
            <div class="kpi-value">186 lỗi</div>
            <div class="kpi-sub">Do dự án tự cài vào để thử; pipeline tìm lại đủ. Chưa thử trên lỗi thật</div>
          </div>
          <div class="kpi-card warn">
            <div class="kpi-top"><span class="kpi-label">Thương mại &amp; Lưới</span></div>
            <div class="kpi-value">64,81 tỷ</div>
            <div class="kpi-sub">Tổn thất cắt giảm lưới; T11–T02 chiếm 75,3%</div>
          </div>
          <div class="kpi-card danger">
            <div class="kpi-top"><span class="kpi-label">Kỹ thuật &amp; O&amp;M</span></div>
            <div class="kpi-value">3,8×</div>
            <div class="kpi-sub">Tổn thất bảo trì mùa gió mạnh vs. T04–T06</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-top"><span class="kpi-label">ĐMT áp mái (5 MWp)</span></div>
            <div class="kpi-value">7.399 MWh</div>
            <div class="kpi-sub">Bù đắp gió thấp Q2; phát hiện PR CQ1 T3–T4 giảm</div>
          </div>
        </div>
        <div class="lesson-callout">
          <strong>Giá trị quản trị:</strong> Bốn phát hiện trên được trích xuất đồng bộ từ <strong>Excel công thức</strong>, <strong>SQLite sống</strong> và <strong>Đường cong công suất Vestas V150</strong>, đảm bảo <em>Single Source of Truth</em> khi trình bày với Ban Lãnh đạo.
        </div>
      `,
    },
    {
      tag: 'Slide 5 / 6 · Ước tính theo giả định (chưa đo)',
      title: 'Tính thử giờ công tiết kiệm theo giả định của bạn',
      body: `
        <div class="sim-grid">
          <div class="sim-control">
            <div class="sim-control-head"><span>Số báo cáo vận hành / tháng</span><span class="sim-val" id="roiReportsVal">8</span></div>
            <input type="range" class="sim-slider" id="roiReports" min="2" max="24" step="1" value="8" />
            <div class="sim-hint">Báo cáo tuần, tháng, sự cố &amp; họp Ban Tái cơ cấu</div>
          </div>
          <div class="sim-control">
            <div class="sim-control-head"><span>Giờ làm thủ công / báo cáo</span><span class="sim-val" id="roiHoursVal">6,0 giờ</span></div>
            <input type="range" class="sim-slider" id="roiHours" min="1" max="16" step="0.5" value="6" />
            <div class="sim-hint">Gộp file, soi lỗi bằng mắt, vẽ biểu đồ, viết nháp</div>
          </div>
          <div class="sim-control">
            <div class="sim-control-head"><span>Chi phí nhân sự quy đổi / giờ</span><span class="sim-val" id="roiRateVal">120k VNĐ</span></div>
            <input type="range" class="sim-slider" id="roiRate" min="50" max="400" step="10" value="120" />
            <div class="sim-hint">Đơn giá nội bộ giả định (nghìn VNĐ/giờ công)</div>
          </div>
          <div class="sim-control">
            <div class="sim-control-head"><span>Tỷ lệ giảm thời gian (giả định)</span><span class="sim-val" id="roiSavedVal">30%</span></div>
            <input type="range" class="sim-slider" id="roiSaved" min="0" max="90" step="5" value="30" />
            <div class="sim-hint">Chưa có số đo. Cần bấm giờ trước và sau khi thử nghiệm</div>
          </div>
        </div>
        <div class="kpi-grid" id="roiOutputGrid" style="margin-bottom:0;"></div>
      `,
    },
    {
      tag: 'Slide 6 / 6 · Đề xuất Bước tiếp theo',
      title: 'Lộ trình Đề xuất Triển khai Nội bộ theo 3 Giai đoạn',
      body: `
        <div class="cap-grid">
          <div class="cap-card">
            <div class="mod-tag">Giai đoạn 1 · Chuẩn hóa</div>
            <h4>Khóa Template &amp; Từ điển KPI</h4>
            <p>Áp dụng thống nhất bộ biểu mẫu <code>BM-TRANS-01..04</code>, quy tắc đặt tên mã tua-bin &amp; danh mục nguyên nhân dừng máy cho cả 100 MW Gió và 5 MWp ĐMT áp mái.</p>
          </div>
          <div class="cap-card">
            <div class="mod-tag">Giai đoạn 2 · Tự động hóa</div>
            <h4>Pipeline Python / Power Query</h4>
            <p>Tích hợp kiểm định 7-Rule tự động khi nhận file báo cáo, đẩy lên Power BI / Looker Studio kèm cảnh báo sớm PR ĐMT giảm và độ rung hộp số.</p>
          </div>
          <div class="cap-card">
            <div class="mod-tag">Giai đoạn 3 · Chuyển đổi AI</div>
            <h4>Trợ lý RAG Pháp lý &amp; Báo cáo nội bộ</h4>
            <p>Triển khai chatbot tra cứu nội bộ có trích dẫn (SOP, PPA, NĐ 57/2025 &amp; 243/2026) trên môi trường tách biệt Zero-SCADA, kiểm soát theo NIST AI RMF 1.0.</p>
          </div>
        </div>
        <div class="lesson-callout" style="margin-top:14px;">
          <strong>Đề nghị tiếp theo:</strong> Chuyên viên hướng dẫn xem xét phê duyệt quy trình <code>SOP-TRANS-01</code> trên dữ liệu mẫu trước khi mở rộng sang 1 dự án thí điểm của Ban Tái cơ cấu và Chuyển đổi AI.
        </div>
      `,
    },
  ];

  function initCapstoneTab() {
    const stage = document.getElementById('capstoneSlideStage');
    const indicator = document.getElementById('capstoneSlideIndicator');
    const dots = document.getElementById('capstoneSlideDots');
    const prevBtn = document.getElementById('capPrevBtn');
    const nextBtn = document.getElementById('capNextBtn');
    if (!stage || !indicator || !dots || !prevBtn || !nextBtn) return;

    let idx = 0;

    const bindRoi = () => {
      const rRep = document.getElementById('roiReports');
      const rHr = document.getElementById('roiHours');
      const rRate = document.getElementById('roiRate');
      const rSaved = document.getElementById('roiSaved');
      const outGrid = document.getElementById('roiOutputGrid');
      if (!rRep || !rHr || !rRate || !rSaved || !outGrid) return;

      const calcRoi = () => {
        const reps = Number(rRep.value);
        const hrs = Number(rHr.value);
        const rateK = Number(rRate.value);
        document.getElementById('roiReportsVal').textContent = `${reps}`;
        document.getElementById('roiHoursVal').textContent = `${fmt(hrs, 1)} giờ`;
        document.getElementById('roiRateVal').textContent = `${rateK}k VNĐ`;

        const annualManualHrs = reps * hrs * 12;
        const savedPct = Number(rSaved.value) / 100;
        document.getElementById('roiSavedVal').textContent = `${rSaved.value}%`;
        const savedHrs = annualManualHrs * savedPct;
        const savedMilVnd = (savedHrs * rateK) / 1000.0;
        const newMins = Math.round(hrs * 60 * (1 - savedPct));

        outGrid.innerHTML = `
          <div class="kpi-card">
            <div class="kpi-top"><span class="kpi-label">Giờ công thủ công / năm</span></div>
            <div class="kpi-value">${fmt(annualManualHrs, 0)} giờ</div>
            <div class="kpi-sub">Trước chuẩn hóa (${reps} BC/tháng)</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-top"><span class="kpi-label">Thời gian sau tự động hóa</span></div>
            <div class="kpi-value">~${newMins} phút/BC</div>
            <div class="kpi-sub">Nếu giảm được <strong>${rSaved.value}%</strong> (giả định)</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-top"><span class="kpi-label">Giờ công tiết kiệm / năm</span></div>
            <div class="kpi-value">${fmt(savedHrs, 0)} giờ</div>
            <div class="kpi-sub">Giải phóng cho phân tích sâu</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-top"><span class="kpi-label">Giá trị quy đổi / năm</span></div>
            <div class="kpi-value">${fmt(savedMilVnd, 1)} tr VNĐ</div>
            <div class="kpi-sub">Chưa tính giảm rủi ro sai lệch báo cáo</div>
          </div>
        `;
      };
      [rRep, rHr, rRate, rSaved].forEach((el) => el.addEventListener('input', calcRoi));
      calcRoi();
    };

    const renderSlide = (i) => {
      idx = i;
      const s = CAPSTONE_SLIDES[idx];
      indicator.textContent = s.tag;
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === CAPSTONE_SLIDES.length - 1;
      stage.innerHTML = `
        <div class="slide-head">
          <span class="wow-badge">${escHtml(s.tag)}</span>
          <h3>${escHtml(s.title)}</h3>
        </div>
        <div class="slide-body">${s.body}</div>
      `;
      dots.innerHTML = CAPSTONE_SLIDES.map(
        (_, dIdx) => `<button type="button" class="chip ${dIdx === idx ? 'selected' : ''}" data-sidx="${dIdx}">S${dIdx + 1}</button>`
      ).join('');
      dots.querySelectorAll('.chip').forEach((b) =>
        b.addEventListener('click', () => renderSlide(Number(b.dataset.sidx)))
      );
      if (idx === 4) bindRoi();
    };

    prevBtn.addEventListener('click', () => { if (idx > 0) renderSlide(idx - 1); });
    nextBtn.addEventListener('click', () => { if (idx < CAPSTONE_SLIDES.length - 1) renderSlide(idx + 1); });
    renderSlide(0);
  }

  // =========================================================================
  // 6. 60-SECOND RECRUITER TOUR & 1-CLICK A4 PDF EXECUTIVE BRIEFING
  // =========================================================================
  function initRecruiterTour() {
    const startBtn = document.getElementById('startTourBtn');
    const card = document.getElementById('recruiterTourCard');
    const closeBtn = document.getElementById('tourCloseBtn');
    const prevBtn = document.getElementById('tourPrevBtn');
    const nextBtn = document.getElementById('tourNextBtn');
    if (!startBtn || !card || !closeBtn || !prevBtn || !nextBtn) return;

    const STEPS = [
      {
        title: '1/6 · Tổng quan Danh mục 105 MW của EMI',
        jd: 'Khớp JD Mục 1: Hiểu mô hình kinh doanh & chỉ tiêu quản trị',
        desc: 'Dashboard hợp nhất 100 MW Điện gió (Nhơn Hòa 1 & 2) và 5 MWp ĐMT áp mái (Chư Sê 1–3 & Đắk Tô), kèm bản đồ Tây Nguyên & bộ giả lập What-If DSCR.',
        action: () => {
          closeTurbineDrawer();
          if (window.switchTab) window.switchTab('overview');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
      {
        title: '2/6 · Đường cong Công suất Vestas V150 (NH2-T09)',
        jd: 'Khớp JD Mục 2: Phân tích kỹ thuật & phát hiện bất thường',
        desc: 'Vừa tự động mở bảng phân tích chuyên sâu của NH2-T09: các điểm đỏ nằm dưới đường cong lý thuyết chứng minh tổn thất do lỗi Pitch Control.',
        action: () => {
          if (window.switchTab) window.switchTab('overview');
          openTurbineDrawer('NH2-T09');
        },
      },
      {
        title: '3/6 · Trình Kiểm toán Dữ liệu 7-Rule trực tiếp',
        jd: 'Khớp JD Mục 7 (Bài đánh giá tuyển dụng)',
        desc: 'Vừa tự động chạy bộ mẫu bẩn 14 dòng đủ 7 lỗi ngay trên trình duyệt — cách ly dòng thiếu/bất khả thi, không tự bịa số, xuất được Clean & Audit CSV.',
        action: () => {
          closeTurbineDrawer();
          if (window.switchTab) window.switchTab('audit');
          const demoBtn = document.getElementById('runDemoAuditBtn');
          if (demoBtn) demoBtn.click();
          const resEl = document.getElementById('liveAuditResult');
          if (resEl) resEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        },
      },
      {
        title: '4/6 · SQL Console Sống (SQLite Read-Only)',
        jd: 'Khớp JD Mục 4: Ưu tiên SQL / Python & Bảo mật dữ liệu',
        desc: 'Vừa chạy truy vấn SQL trực tiếp trên 8.674 dòng sạch ngay trên trình duyệt. Có chốt chặn SOP-TRANS-01 cấm mọi lệnh DROP/DELETE/UPDATE.',
        action: () => {
          closeTurbineDrawer();
          if (window.switchTab) window.switchTab('sql');
          runSqlQuery();
        },
      },
      {
        title: '5/6 · BPMN 4 Làn & 4 Biểu mẫu Chuẩn TRANS-06',
        jd: 'Khớp JD Mục 2: Lập sơ đồ quy trình, biểu mẫu, biên bản & tiến độ',
        desc: 'Tách bạch rõ 4 làn trách nhiệm RACI với ranh giới đỏ Zero-SCADA. Tải trực tiếp workbook Excel 4 sheet (BM-TRANS-01..04) ngay tại đây.',
        action: () => {
          closeTurbineDrawer();
          if (window.switchTab) window.switchTab('sop');
        },
      },
      {
        title: '6/6 · Case Study 377 MW & Đề tài Cải tiến',
        jd: 'Khớp JD Mục 1, 2 & 5: Giải bài toán 2026–2028 & sản phẩm cải tiến',
        desc: 'Hồ sơ tái cơ cấu 105 MW → 377 MW (~6.610 tỷ CAPEX), Stress-Test nợ 80% & 6 slide đề tài cải tiến. Bấm "Xuất PDF" để tải báo cáo A4.',
        action: () => {
          closeTurbineDrawer();
          if (window.switchTab) window.switchTab('capstone');
        },
      },
    ];

    let stepIdx = 0;
    const renderStep = (i) => {
      stepIdx = i;
      const s = STEPS[stepIdx];
      document.getElementById('tourStepTitle').textContent = s.title;
      document.getElementById('tourJdTag').textContent = s.jd;
      document.getElementById('tourStepDesc').textContent = s.desc;
      prevBtn.disabled = stepIdx === 0;
      nextBtn.textContent = stepIdx === STEPS.length - 1 ? 'Hoàn tất Tour' : 'Bước tiếp →';
      s.action();
    };

    startBtn.addEventListener('click', () => {
      card.classList.add('open');
      renderStep(0);
    });
    closeBtn.addEventListener('click', () => card.classList.remove('open'));
    prevBtn.addEventListener('click', () => { if (stepIdx > 0) renderStep(stepIdx - 1); });
    nextBtn.addEventListener('click', () => {
      if (stepIdx < STEPS.length - 1) renderStep(stepIdx + 1);
      else {
        card.classList.remove('open');
        if (window.showToast) window.showToast('Cảm ơn anh/chị đã xem Tour 60s! Bấm "Xuất PDF" để tải bản báo cáo A4.');
      }
    });
  }

  function initExecBriefing() {
    const openBtn = document.getElementById('exportBriefBtn');
    const modal = document.getElementById('execBriefModal');
    const closeBtn = document.getElementById('closeBriefBtn');
    const printBtn = document.getElementById('printBriefBtn');
    const body = document.getElementById('execBriefContent');
    if (!openBtn || !modal || !closeBtn || !printBtn || !body) return;

    const buildBrief = () => {
      const ba = (window.EMI_DASHBOARD_DATA && window.EMI_DASHBOARD_DATA.before_after) || {};
      const pc = (window.EMI_DASHBOARD_DATA && window.EMI_DASHBOARD_DATA.peak_curtailment) || {};
      const solar = (window.EMI_ENTERPRISE_DATA && window.EMI_ENTERPRISE_DATA.solar_summary.totals) || {};

      // Read live What-If simulator values
      const curt = parseFloat((document.getElementById('simCurt') || { value: 8.3 }).value);
      const avail = parseFloat((document.getElementById('simAvail') || { value: 97.4 }).value);
      const fx = parseFloat((document.getElementById('simFx') || { value: 25000 }).value);
      const bess = parseFloat((document.getElementById('simBess') || { value: 0 }).value);
      const availMwh = 367741.8 * (avail / 100);
      const rawCurt = availMwh * (curt / 100);
      const bessRec = rawCurt * (bess / 100) * 0.86;
      const netMwh = Math.max(0, availMwh - rawCurt + bessRec);
      const revBil = (netMwh * 0.085 * 1000 * fx) / 1e9;
      const ebitdaBil = revBil - 94.0;
      const dscr = ebitdaBil / 445.0;
      const today = new Date().toLocaleDateString('vi-VN');

      body.innerHTML = `
        <div class="brief-header">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
              <img src="./assets/emi_logo.png" alt="EMI Natural Energy" style="height:28px;background:#fff;padding:2px 6px;border-radius:6px;border:1px solid #dce3e5;" />
              <span style="font-size:0.78rem;font-weight:700;color:#0d9488;text-transform:uppercase;letter-spacing:0.05em;">Bản Tóm tắt Điều hành (Executive Briefing)</span>
            </div>
            <h2 style="font-size:1.25rem;color:#0b3b3c;">Case Study EMI 377 MW (105 MW → 272 MW Pipeline) &amp; AI Audit (TRANS-06)</h2>
            <p style="font-size:0.8rem;color:#4a5a5e;">Đơn vị tham chiếu: Ban Tái cơ cấu &amp; Chuyển đổi AI — CTCP Đầu tư EMI | Ngày xuất: ${today}</p>
          </div>
          <div style="text-align:right;font-size:0.74rem;color:#b45309;background:#fef3c7;padding:6px 10px;border-radius:8px;border:1px solid #fcd34d;">
            <strong>100% Dữ liệu Giả lập</strong><br/>Simulated · Zero-SCADA<br/>Portfolio Ứng tuyển TRANS-06
          </div>
        </div>

        <div class="brief-kpi-row">
          <div class="brief-kpi"><span>Điện gió sạch (100 MW)</span><strong>${fmt(ba.clean_net_gen_mwh || 328514.7, 1)} MWh</strong></div>
          <div class="brief-kpi"><span>ĐMT áp mái (5 MWp)</span><strong>${fmt(solar.net_generation_mwh || 7398.5, 1)} MWh</strong></div>
          <div class="brief-kpi"><span>Pipeline 2026–2028</span><strong>272 MW (~6.610 tỷ)</strong></div>
          <div class="brief-kpi"><span>Kiểm toán dữ liệu</span><strong>${ba.total_audit_events || 186} sự kiện</strong></div>
        </div>

        <h4 class="brief-sec">1. Phát hiện Trọng yếu &amp; Trọng tâm Tái cơ cấu 2026–2028</h4>
        <ul class="brief-list">
          <li><strong>Danh mục tăng 3,6×:</strong> Liên danh EMI – NH1 – NH2 được chấp thuận 5 dự án mới (272 MW, ~6.610 tỷ CAPEX; ngày vận hành 02/2028 hoặc 08/2028 tùy nguồn; riêng Nhơn Hòa 4 tách SPV Nhơn Hòa Thịnh Vượng 340 tỷ, vay 80%). Đề xuất PMO Critical Path &amp; chuẩn hóa đa SPV qua <code>BM-TRANS-01..04</code>.</li>
          <li><strong>Cắt giảm lưới mùa gió Đông Bắc (T11–T02):</strong> Chiếm ${fmt(pc.peak_share_pct || 75.3, 1)}% tổng cắt giảm năm (${fmt(pc.peak_curt_mwh || 22952.1, 0)} / ${fmt(pc.total_curt_mwh || 30499.7, 0)} MWh ≈ ${fmt(pc.total_loss_billion_vnd || 64.81, 2)} tỷ VNĐ). <em>Đề xuất:</em> Thí điểm BESS tại Nhơn Hòa 1A &amp; chuẩn bị DPPA (NĐ 57/2025 &amp; 243/2026) cho giai đoạn hậu FIT.</li>
          <li><strong>Độ tin cậy thiết bị &amp; Quản trị AI:</strong> NH2-T09 (89,65%) và NH1-T07 (92,42%) tụt chuẩn 97%; bảo trì mùa gió mạnh thiệt hại gấp 3,8× mùa gió thấp. Dữ liệu thô sai lệch +${fmt(ba.net_gen_distortion_pct || 187.94, 2)}% nếu thiếu cổng 7-Rule &amp; kiểm chứng SQL/SOP.</li>
        </ul>

        <h4 class="brief-sec">2. Kịch bản What-If Đang Chọn trên Hệ thống (Nhơn Hòa 1 &amp; 2 — 100 MW)</h4>
        <table class="brief-table">
          <thead><tr><th>Cắt giảm lưới</th><th>Availability</th><th>Tỷ giá USD/VNĐ</th><th>BESS thu hồi</th><th>Sản lượng mô phỏng</th><th>Doanh thu / EBITDA</th><th>DSCR</th></tr></thead>
          <tbody>
            <tr>
              <td>${fmt(curt, 1)}%</td>
              <td>${fmt(avail, 1)}%</td>
              <td>${fmt(fx, 0)} VNĐ</td>
              <td>${fmt(bess, 0)}%</td>
              <td><strong>${fmt(netMwh, 0)} MWh</strong></td>
              <td>${fmt(revBil, 1)} / ${fmt(ebitdaBil, 1)} tỷ</td>
              <td><strong>${fmt(dscr, 2)}x</strong> (${dscr >= 1.25 ? 'An toàn' : dscr >= 1.15 ? 'Cảnh báo' : 'Lock-up'})</td>
            </tr>
          </tbody>
        </table>

        <h4 class="brief-sec">3. Cam kết Bảo mật &amp; Phân quyền Phê duyệt (RACI / Mục 3 JD)</h4>
        <div class="brief-sign-row">
          <div class="brief-sign"><strong>Người lập dự thảo (R)</strong><span>Ứng viên TRANS-06</span><em>Chỉ trình nháp nội bộ</em></div>
          <div class="brief-sign"><strong>Kiểm tra / Xác minh (C/A)</strong><span>Chuyên viên được phân công</span><em>Đối chiếu đồng hồ / O&amp;M</em></div>
          <div class="brief-sign"><strong>Phê duyệt cuối (A)</strong><span>Trưởng ban Tái cơ cấu &amp; AI</span><em>Quyết định công bố / hành động</em></div>
        </div>
        <div style="margin-top:10px;font-size:0.72rem;color:#66777b;">
          Nguồn tham chiếu công khai: emi.com.vn · Báo Đầu Tư, VnEconomy, VietnamPlus, Nhà Đầu Tư, Vietstock (04–05/2026) · QĐ UBND Gia Lai · QĐ 39/2018 · NĐ 57/2025 &amp; 243/2026 · NIST AI RMF 1.0 &amp; SP 800-82 Rev. 3.
        </div>
      `;
    };

    openBtn.addEventListener('click', () => {
      buildBrief();
      modal.classList.add('open');
    });
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    printBtn.addEventListener('click', () => window.print());
  }

  // Expose public API
  window.EMI_ENTERPRISE = {
    initAll() {
      renderSolarSection();
      initTurbineDrawer();
      initSqlConsole();
      initTemplatesHub();
      initCapstoneTab();
      initRecruiterTour();
      initExecBriefing();
    },
    refreshTheme() {
      renderSolarSection();
      const drawer = document.getElementById('turbineDrawer');
      if (drawer && drawer.classList.contains('open')) {
        renderTurbineDrawer(currentDrawerTid);
      }
    },
    openTurbineDrawer,
    closeTurbineDrawer,
    runSqlQuery,
  };
})();

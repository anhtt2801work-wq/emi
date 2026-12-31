/**
 * EMI WindOps Console — Interactive WOW Modules:
 * 1. Central Highlands 105 MW EMI Asset Map (Leaflet.js)
 * 2. Financial & Operational What-If Simulator (Revenue, EBITDA, DSCR, CO2)
 * 3. Live Client-Side CSV/Excel 7-Rule Data Auditor (SheetJS + CSV Export)
 * 4. Interactive Responsible AI Verification Lab (AI Draft vs. SQL/SOP Guardrail)
 */
(function () {
  const fmt = (n, dec = 0) =>
    Number(n).toLocaleString('vi-VN', { minimumFractionDigits: dec, maximumFractionDigits: dec });

  // =========================================================================
  // 1. EMI 105 MW CENTRAL HIGHLANDS ASSET MAP (Leaflet)
  // =========================================================================
  let emiMap = null;
  let emiTileLayer = null;

  const EMI_ASSETS = [
    {
      id: 'nh1',
      name: 'Nhà máy Điện gió Nhơn Hòa 1',
      type: 'wind',
      mw: '50 MW',
      loc: 'Xã Ia Phang, Huyện Chư Pưh, Gia Lai',
      coords: [13.595, 108.055],
      specs: '12 × Vestas V150-4.2MW · TBA 33/220kV (1×63MVA) · ĐZ 220kV ~5km · COD 14–22/10/2021',
      img: './assets/real_nhon_hoa_1.jpg',
    },
    {
      id: 'nh2',
      name: 'Nhà máy Điện gió Nhơn Hòa 2',
      type: 'wind',
      mw: '50 MW',
      loc: 'Xã Chư Don, Huyện Chư Pưh, Gia Lai',
      coords: [13.645, 108.115],
      specs: '12 × Vestas V150-4.2MW · Đấu nối chung TBA 220kV Nhơn Hòa · COD 14–22/10/2021',
      img: './assets/real_nhon_hoa_2.jpg',
    },
    {
      id: 'cs123',
      name: 'Cụm ĐMT áp mái Chư Sê 1, 2, 3',
      type: 'solar',
      mw: '3 MW (1 MW × 3)',
      loc: 'Huyện Chư Sê, Tỉnh Gia Lai',
      coords: [13.715, 108.075],
      specs: '3 dự án điện mặt trời áp mái công nghiệp · Danh mục Solar Power (emi.com.vn)',
      img: './assets/real_chu_se_solar.jpg',
    },
    {
      id: 'dt12',
      name: 'Cụm ĐMT áp mái Cường Quốc & Đại Phát',
      type: 'solar',
      mw: '2 MW (1 MW × 2)',
      loc: 'Huyện Đắk Tô, Tỉnh Kon Tum',
      coords: [14.660, 107.835],
      specs: '2 dự án điện mặt trời áp mái công nghiệp · Mở rộng vùng Tây Nguyên (emi.com.vn)',
      img: './assets/real_chu_se_solar.jpg',
    },
    {
      id: 'pl_sol',
      name: 'Cụm ĐMT Nhơn Hòa 1, 1A (+BESS) & 2 — Pipeline 2026–2028',
      type: 'pipeline',
      mw: '188 MW · 3.212 tỷ VNĐ',
      loc: 'Xã Ia Le, Huyện Chư Pưh, Gia Lai',
      coords: [13.520, 108.015],
      specs: 'Duyệt NĐT 04/2026 (~275 ha · ~345.715 MWh/năm) · Nhơn Hòa 1A tích hợp pin lưu trữ BESS · Khởi công T11/2026',
      img: './assets/real_chu_se_solar.jpg',
    },
    {
      id: 'pl_wnd',
      name: 'Điện gió Nhơn Hòa 3 & 4 (SPV Thịnh Vượng) — Pipeline 2026–2028',
      type: 'pipeline',
      mw: '84 MW · 3.398 tỷ VNĐ',
      loc: 'Xã Ia Le & Chư Pưh, Gia Lai',
      coords: [13.560, 108.095],
      specs: 'NH3 (42 MW · 1.720 tỷ) & NH4 (42 MW · 1.678 tỷ, SPV 340 tỷ tách 05/2026) · 20% VCSH / 80% vay · COD 2028',
      img: './assets/real_nhon_hoa_2.jpg',
    },
  ];

  function getMapTileUrl() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
  }

  function initEmiMap() {
    const el = document.getElementById('emiAssetMap');
    if (!el || typeof window.L === 'undefined') return;
    if (emiMap) {
      emiMap.invalidateSize();
      return;
    }

    emiMap = L.map(el, { scrollWheelZoom: false }).setView([14.08, 107.98], 8);
    emiTileLayer = L.tileLayer(getMapTileUrl(), {
      attribution: '&copy; OpenStreetMap &copy; CARTO | Thông số công khai từ emi.com.vn & QĐ Gia Lai 2026',
      maxZoom: 18,
    }).addTo(emiMap);

    const markers = {};
    EMI_ASSETS.forEach((a) => {
      const bg = a.type === 'wind' ? '#0b3b3c' : a.type === 'pipeline' ? '#6d28d9' : '#d97706';
      const sym = a.type === 'wind' ? 'wind_power' : a.type === 'pipeline' ? 'rocket_launch' : 'solar_power';
      const iconHtml = `
        <div style="
          width:34px;height:34px;border-radius:999px;
          background:${bg};
          border:2.5px solid #ffffff;color:#ffffff;
          display:grid;place-items:center;
          box-shadow:0 3px 10px rgba(0,0,0,0.28);
          font-family:'Material Symbols Rounded';font-size:18px;
        ">${sym}</div>
      `;
      const icon = L.divIcon({ html: iconHtml, className: '', iconSize: [34, 34], iconAnchor: [17, 17] });
      const popup = `
        <div style="width:255px;font-family:Roboto,sans-serif;line-height:1.45;">
          <img src="${a.img}" alt="${a.name}" style="width:100%;height:112px;object-fit:cover;border-radius:6px;margin-bottom:7px;cursor:zoom-in;" onclick="openLightbox('${a.img}','${a.name}')" />
          <div style="font-weight:700;font-size:13px;color:${a.type === 'pipeline' ? '#5b21b6' : '#0b3b3c'};">${a.name}</div>
          <div style="font-size:11.5px;color:${a.type === 'pipeline' ? '#7c3aed' : '#0d9488'};font-weight:700;margin:2px 0;">${a.mw} · ${a.loc}</div>
          <div style="font-size:11.5px;color:#475569;">${a.specs}</div>
        </div>
      `;
      markers[a.id] = L.marker(a.coords, { icon }).addTo(emiMap).bindPopup(popup);
    });

    document.querySelectorAll('#mapFlyChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.fly;
        if (window.setChipSelection) window.setChipSelection('mapFlyChips', 'fly', target);
        if (target === 'ALL') {
          emiMap.flyTo([14.08, 107.98], 8, { duration: 0.7 });
        } else if (target === 'WIND') {
          emiMap.flyTo([13.62, 108.08], 11, { duration: 0.7 });
          markers.nh1.openPopup();
        } else if (target === 'PIPELINE') {
          emiMap.flyTo([13.54, 108.05], 11, { duration: 0.7 });
          markers.pl_sol.openPopup();
        } else if (markers[target]) {
          const item = EMI_ASSETS.find((x) => x.id === target);
          emiMap.flyTo(item.coords, 11, { duration: 0.7 });
          markers[target].openPopup();
        }
      });
    });
  }

  function updateEmiMapTheme() {
    if (emiMap && emiTileLayer) {
      emiTileLayer.setUrl(getMapTileUrl());
    }
  }

  // =========================================================================
  // 2. FINANCIAL & OPERATIONAL WHAT-IF SIMULATOR (Nhơn Hòa 1 & 2 — 100 MW)
  // =========================================================================
  function initWhatIfSimulator() {
    const sCurt = document.getElementById('simCurt');
    const sAvail = document.getElementById('simAvail');
    const sFx = document.getElementById('simFx');
    const sBess = document.getElementById('simBess');
    if (!sCurt || !sAvail || !sFx || !sBess) return;

    // Baseline calibrated to cleaned 100 MW dataset (367,741.8 MWh gross potential)
    const BASE = {
      grossMwh: 367741.8,
      availPct: 97.43,
      curtPct: 8.29,
      fx: 25000,
      bessRecPct: 0,
      fitUsdKwh: 0.085,
      opexBillionVnd: 94.0, // ~13.5% baseline OPEX for 100 MW fleet
      debtServiceBillionVnd: 445.0, // Representative 100 MW project finance annual P+I
      co2Factor: 0.7711,
      bessRte: 0.86,
    };

    const calc = (availPct, curtPct, fx, bessRecPct) => {
      const availMwh = BASE.grossMwh * (availPct / 100);
      const rawCurtMwh = availMwh * (curtPct / 100);
      const bessRecoveredMwh = rawCurtMwh * (bessRecPct / 100) * BASE.bessRte;
      const netMwh = Math.max(0, availMwh - rawCurtMwh + bessRecoveredMwh);
      const fitVndPerMwh = BASE.fitUsdKwh * 1000 * fx; // VND/MWh
      const revenueBillion = (netMwh * fitVndPerMwh) / 1e9;
      const ebitdaBillion = revenueBillion - BASE.opexBillionVnd;
      const dscr = ebitdaBillion / BASE.debtServiceBillionVnd;
      const co2Tons = netMwh * BASE.co2Factor;
      return { netMwh, revenueBillion, ebitdaBillion, dscr, co2Tons, bessRecoveredMwh };
    };

    const baseOut = calc(BASE.availPct, BASE.curtPct, BASE.fx, BASE.bessRecPct);

    const renderSim = () => {
      const curt = parseFloat(sCurt.value);
      const avail = parseFloat(sAvail.value);
      const fx = parseFloat(sFx.value);
      const bess = parseFloat(sBess.value);

      document.getElementById('simCurtVal').textContent = `${fmt(curt, 1)}%`;
      document.getElementById('simAvailVal').textContent = `${fmt(avail, 1)}%`;
      document.getElementById('simFxVal').textContent = `${fmt(fx, 0)} VNĐ`;
      document.getElementById('simBessVal').textContent = `${fmt(bess, 0)}%`;

      const out = calc(avail, curt, fx, bess);
      const dRev = out.revenueBillion - baseOut.revenueBillion;
      const dNet = out.netMwh - baseOut.netMwh;
      const signRev = dRev >= 0 ? '+' : '';
      const signNet = dNet >= 0 ? '+' : '';

      let dscrStatus = { label: 'AN TOÀN (≥ 1,25x)', cls: 'ok' };
      if (out.dscr < 1.15) dscrStatus = { label: 'LOCK-UP / CASH SWEEP (< 1,15x)', cls: 'critical' };
      else if (out.dscr < 1.25) dscrStatus = { label: 'CẢNH BÁO NGÂN HÀNG (1,15–1,24x)', cls: 'high' };

      document.getElementById('simOutputGrid').innerHTML = `
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Sản lượng phát sạch</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">bolt</span></span></div>
          <div class="kpi-value">${fmt(out.netMwh, 0)} MWh</div>
          <div class="kpi-sub">So với Baseline: <strong>${signNet}${fmt(dNet, 0)} MWh</strong>${out.bessRecoveredMwh > 0 ? ` (BESS cứu ${fmt(out.bessRecoveredMwh, 0)} MWh)` : ''}</div>
        </div>
        <div class="kpi-card ${dRev < -20 ? 'danger' : dRev < 0 ? 'warn' : ''}">
          <div class="kpi-top"><span class="kpi-label">Doanh thu ước tính</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">payments</span></span></div>
          <div class="kpi-value">${fmt(out.revenueBillion, 1)} tỷ</div>
          <div class="kpi-sub">Chênh lệch: <strong style="color:${dRev >= 0 ? 'var(--ok)' : 'var(--danger)'};">${signRev}${fmt(dRev, 1)} tỷ VNĐ</strong></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">EBITDA ước tính</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">trending_up</span></span></div>
          <div class="kpi-value">${fmt(out.ebitdaBillion, 1)} tỷ</div>
          <div class="kpi-sub">Biên EBITDA: <strong>${fmt((100 * out.ebitdaBillion) / Math.max(out.revenueBillion, 1), 1)}%</strong></div>
        </div>
        <div class="kpi-card ${out.dscr < 1.15 ? 'danger' : out.dscr < 1.25 ? 'warn' : ''}">
          <div class="kpi-top"><span class="kpi-label">Tỷ số trả nợ (DSCR)</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">account_balance</span></span></div>
          <div class="kpi-value">${fmt(out.dscr, 2)}x</div>
          <div class="kpi-sub"><span class="pill ${dscrStatus.cls}">${dscrStatus.label}</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Giảm phát thải CO2</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">eco</span></span></div>
          <div class="kpi-value">${fmt(out.co2Tons, 0)} tấn</div>
          <div class="kpi-sub">Hệ số 0,7711 tCO2/MWh</div>
        </div>
      `;
    };

    [sCurt, sAvail, sFx, sBess].forEach((el) => el.addEventListener('input', renderSim));

    document.querySelectorAll('#simPresetChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (window.setChipSelection) window.setChipSelection('simPresetChips', 'preset', p);
        if (p === 'baseline') {
          sCurt.value = 8.3; sAvail.value = 97.4; sFx.value = 25000; sBess.value = 0;
        } else if (p === 'stress') {
          sCurt.value = 18.0; sAvail.value = 94.0; sFx.value = 24500; sBess.value = 0;
        } else if (p === 'bess') {
          sCurt.value = 8.3; sAvail.value = 98.5; sFx.value = 25500; sBess.value = 35;
        }
        renderSim();
      });
    });

    renderSim();
  }

  // =========================================================================
  // 3. LIVE CLIENT-SIDE CSV / EXCEL 7-RULE DATA AUDITOR
  // =========================================================================
  function initLiveAuditor() {
    const fileInput = document.getElementById('liveAuditFile');
    const demoBtn = document.getElementById('runDemoAuditBtn');
    const dlCleanBtn = document.getElementById('dlCleanCsvBtn');
    const dlAuditBtn = document.getElementById('dlAuditCsvBtn');
    if (!fileInput || !demoBtn) return;

    const VALID_TURBINES = new Set();
    ['NH1', 'NH2'].forEach((f) => {
      for (let i = 1; i <= 12; i++) VALID_TURBINES.add(`${f}-T${String(i).padStart(2, '0')}`);
    });
    const CANON_REASONS = {
      none: 'None', 'n/a': 'None', '': 'None',
      'grid curtailment': 'Grid Curtailment', grid_curtailment: 'Grid Curtailment', 'grid curtail': 'Grid Curtailment', 'cat giam luoi': 'Grid Curtailment',
      'scheduled maintenance': 'Scheduled Maintenance', 'bao tri dinh ky': 'Scheduled Maintenance', scheduled_maint: 'Scheduled Maintenance',
      'gearbox vibration': 'Gearbox Vibration', gearbox_vib: 'Gearbox Vibration',
      'pitch control fault': 'Pitch Control Fault', pitch_fault: 'Pitch Control Fault',
    };

    let lastCleanRows = [];
    let lastAuditRows = [];

    const parseDate = (raw) => {
      if (raw == null || String(raw).trim() === '') return { val: null, changed: false };
      const s = String(raw).trim();
      let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
      if (m) {
        const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
        const ok = d.getFullYear() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]);
        return { val: ok ? s : null, changed: false };
      }
      m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
      if (m) {
        const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
        const ok = d.getFullYear() === Number(m[3]) && d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[1]);
        return { val: ok ? `${m[3]}-${m[2]}-${m[1]}` : null, changed: true };
      }
      return { val: null, changed: false };
    };

    const run7Rules = (rows, sourceLabel) => {
      const clean = [];
      const audit = [];
      const seen = new Set();
      let rawSum = 0;

      rows.forEach((r, idx) => {
        const rowNum = idx + 2;
        const recId = String(r.record_id || `ROW-${rowNum}`);
        const rawNetNum = Number(r.net_generation_mwh);
        if (!Number.isNaN(rawNetNum) && r.net_generation_mwh !== '' && r.net_generation_mwh != null) rawSum += rawNetNum;

        // R1: Date & Asset Registry
        const dRes = parseDate(r.date);
        const origTid = r.turbine_id == null ? '' : String(r.turbine_id);
        const normTid = origTid.trim().toUpperCase().replace(/_/g, '-');
        const validTid = VALID_TURBINES.has(normTid);

        if (!dRes.val || !validTid) {
          audit.push({ row: rowNum, record_id: recId, rule: 'INVALID_ASSET_OR_DATE', severity: 'HIGH', raw: !dRes.val ? String(r.date) : origTid, action: 'Quarantined', note: 'Ngày không tồn tại hoặc mã tua-bin ngoài danh mục 24 tua-bin EMI.' });
          return;
        }

        // R2: Format standardization
        const origReason = r.downtime_reason == null ? '' : String(r.downtime_reason);
        const normReason = CANON_REASONS[origReason.trim().toLowerCase()] || origReason.trim();
        if (dRes.changed) audit.push({ row: rowNum, record_id: recId, rule: 'FORMAT_INCONSISTENCY', severity: 'LOW', raw: String(r.date), action: `Auto → ${dRes.val}`, note: 'Chuẩn hóa ngày về ISO-8601.' });
        if (normTid !== origTid) audit.push({ row: rowNum, record_id: recId, rule: 'FORMAT_INCONSISTENCY', severity: 'LOW', raw: origTid, action: `Auto → ${normTid}`, note: 'Chuẩn hóa mã tua-bin in hoa & dấu gạch nối.' });
        if (normReason !== origReason) audit.push({ row: rowNum, record_id: recId, rule: 'FORMAT_INCONSISTENCY', severity: 'LOW', raw: origReason, action: `Auto → ${normReason}`, note: 'Chuẩn hóa nhãn nguyên nhân theo SOP.' });

        // R3: Duplicate check
        const key = `${dRes.val}|${normTid}`;
        if (seen.has(key)) {
          audit.push({ row: rowNum, record_id: recId, rule: 'DUPLICATE_RECORD', severity: 'HIGH', raw: key, action: 'Dropped Duplicate', note: 'Trùng khóa (ngày + mã tua-bin), tránh tính đúp.' });
          return;
        }

        const toNum = (v) => (v === '' || v == null || Number.isNaN(Number(v)) ? null : Number(v));
        const wind = toNum(r.avg_wind_speed_ms);
        const gross = toNum(r.gross_potential_mwh);
        const avail = toNum(r.availability_pct);
        const curt = toNum(r.curtailment_mwh);
        let net = toNum(r.net_generation_mwh);

        // R4: Missing value
        if (wind === null || gross === null || avail === null || curt === null || net === null) {
          audit.push({ row: rowNum, record_id: recId, rule: 'MISSING_VALUE', severity: 'MEDIUM', raw: 'NULL', action: 'Quarantined', note: 'Thiếu chỉ số vận hành bắt buộc; không tự bịa số theo SOP.' });
          return;
        }

        // R5: Unit mismatch kWh -> MWh
        if (net > 100.8) {
          const conv = Math.round((net / 1000) * 100) / 100;
          if (conv >= 0 && conv <= Math.max(gross * 1.05, 100.8)) {
            audit.push({ row: rowNum, record_id: recId, rule: 'UNIT_MISMATCH_KWH', severity: 'CRITICAL', raw: `${fmt(net, 1)} (kWh?)`, action: `Converted → ${conv} MWh`, note: 'Vượt trần vật lý 100,8 MWh/ngày của Vestas V150; đã quy đổi kWh→MWh.' });
            net = conv;
          }
        }

        // R6: Physical impossibility
        if (net < 0 || net > 100.8 || avail < 0 || avail > 100 || wind < 0 || wind > 35) {
          audit.push({ row: rowNum, record_id: recId, rule: 'PHYSICAL_IMPOSSIBILITY', severity: 'HIGH', raw: `net=${net}, avail=${avail}%, wind=${wind}`, action: 'Quarantined', note: 'Vi phạm giới hạn vật lý tua-bin Vestas V150.' });
          return;
        }

        // R7: Energy Balance Reconciliation
        if (net + curt > gross * 1.02 + 0.5) {
          audit.push({ row: rowNum, record_id: recId, rule: 'RECONCILIATION_MISMATCH', severity: 'HIGH', raw: `${fmt(net + curt, 1)} > Gross ${fmt(gross, 1)}`, action: 'Quarantined', note: 'Net + Curtailment vượt quá sản lượng tiềm năng Gross Potential.' });
          return;
        }

        seen.add(key);
        clean.push({
          record_id: recId, date: dRes.val, turbine_id: normTid, avg_wind_speed_ms: wind,
          gross_potential_mwh: gross, availability_pct: avail, curtailment_mwh: curt,
          net_generation_mwh: net, downtime_reason: normReason,
        });
      });

      const cleanSum = clean.reduce((s, r) => s + r.net_generation_mwh, 0);
      const distortPct = cleanSum > 0 ? ((rawSum - cleanSum) / cleanSum) * 100 : 0;
      const healthScore = Math.max(0, Math.round(100 * (1 - audit.length / Math.max(rows.length, 1))));

      lastCleanRows = clean;
      lastAuditRows = audit;
      dlCleanBtn.disabled = clean.length === 0;
      dlAuditBtn.disabled = audit.length === 0;

      document.getElementById('liveAuditResult').style.display = 'block';
      document.getElementById('liveAuditStats').innerHTML = `
        <div class="asset-spec-pill"><span class="ms" style="font-size:15px;color:var(--accent);">description</span>Nguồn: <strong>${sourceLabel}</strong> (${rows.length} dòng)</div>
        <div class="asset-spec-pill"><span class="ms" style="font-size:15px;color:var(--ok);">verified</span>Data Health: <strong>${healthScore}/100</strong> (${clean.length} dòng sạch)</div>
        <div class="asset-spec-pill"><span class="ms" style="font-size:15px;color:var(--danger);">bug_report</span>Phát hiện: <strong>${audit.length} lỗi</strong></div>
        <div class="asset-spec-pill"><span class="ms" style="font-size:15px;color:var(--warn);">compare_arrows</span>Sản lượng: <strong>${fmt(rawSum, 1)} → ${fmt(cleanSum, 1)} MWh</strong> (${distortPct >= 0 ? '+' : ''}${fmt(distortPct, 1)}%)</div>
      `;
      document.getElementById('liveAuditTableBody').innerHTML = audit.map((a) => `
        <tr>
          <td class="mono">#${a.row}</td>
          <td class="mono">${a.record_id}</td>
          <td class="mono">${a.rule}</td>
          <td><span class="pill ${a.severity.toLowerCase()}">${a.severity}</span></td>
          <td class="mono">${a.raw}</td>
          <td><strong>${a.action}</strong></td>
          <td>${a.note}</td>
        </tr>
      `).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--ok);">Tuyệt vời! 0 lỗi dữ liệu được phát hiện.</td></tr>';

      if (window.showToast) window.showToast(`Đã kiểm toán xong ${rows.length} dòng — phát hiện ${audit.length} lỗi!`);
    };

    const DEMO_DIRTY_ROWS = [
      { record_id: 'DEMO-01', date: '2025-12-01', turbine_id: 'NH1-T01', avg_wind_speed_ms: 9.8, gross_potential_mwh: 74.2, availability_pct: 99.1, curtailment_mwh: 9.5, net_generation_mwh: 64.0, downtime_reason: 'Grid Curtailment' },
      { record_id: 'DEMO-02', date: '2025-12-01', turbine_id: 'NH1-T02', avg_wind_speed_ms: 9.6, gross_potential_mwh: 71.5, availability_pct: 98.8, curtailment_mwh: 8.8, net_generation_mwh: 61800, downtime_reason: 'Grid Curtailment' },
      { record_id: 'DEMO-03', date: '01/12/2025', turbine_id: ' nh1_t03 ', avg_wind_speed_ms: 9.4, gross_potential_mwh: 69.0, availability_pct: 99.0, curtailment_mwh: 8.1, net_generation_mwh: 60.2, downtime_reason: 'cat giam luoi' },
      { record_id: 'DEMO-04-DUP', date: '2025-12-01', turbine_id: 'NH1-T01', avg_wind_speed_ms: 9.8, gross_potential_mwh: 74.2, availability_pct: 99.1, curtailment_mwh: 9.5, net_generation_mwh: 64.0, downtime_reason: 'Grid Curtailment' },
      { record_id: 'DEMO-05', date: '2025-12-01', turbine_id: 'NH1-T04', avg_wind_speed_ms: 9.5, gross_potential_mwh: 70.1, availability_pct: 98.5, curtailment_mwh: 8.4, net_generation_mwh: '', downtime_reason: 'Grid Curtailment' },
      { record_id: 'DEMO-06', date: '2025-12-01', turbine_id: 'NH1-T05', avg_wind_speed_ms: 54.2, gross_potential_mwh: 72.0, availability_pct: 99.0, curtailment_mwh: 9.0, net_generation_mwh: 62.3, downtime_reason: 'None' },
      { record_id: 'DEMO-07', date: '2025-12-01', turbine_id: 'NH1-T06', avg_wind_speed_ms: 9.2, gross_potential_mwh: 68.0, availability_pct: 118.5, curtailment_mwh: 7.5, net_generation_mwh: 59.5, downtime_reason: 'None' },
      { record_id: 'DEMO-08', date: '2025-12-01', turbine_id: 'NH1-T07', avg_wind_speed_ms: 9.4, gross_potential_mwh: 69.5, availability_pct: 64.0, curtailment_mwh: 42.0, net_generation_mwh: 44.5, downtime_reason: 'Gearbox Vibration' },
      { record_id: 'DEMO-09', date: '2025-02-30', turbine_id: 'NH2-T01', avg_wind_speed_ms: 8.9, gross_potential_mwh: 65.0, availability_pct: 98.2, curtailment_mwh: 7.0, net_generation_mwh: 56.8, downtime_reason: 'None' },
      { record_id: 'DEMO-10', date: '2025-12-01', turbine_id: 'NH3-T99', avg_wind_speed_ms: 9.1, gross_potential_mwh: 66.0, availability_pct: 99.0, curtailment_mwh: 7.2, net_generation_mwh: 58.1, downtime_reason: 'None' },
      { record_id: 'DEMO-11', date: '2025-12-01', turbine_id: 'NH2-T02', avg_wind_speed_ms: 9.3, gross_potential_mwh: 68.4, availability_pct: 99.2, curtailment_mwh: 8.0, net_generation_mwh: -11.4, downtime_reason: 'None' },
      { record_id: 'DEMO-12', date: '2025-12-01', turbine_id: 'NH2-T09', avg_wind_speed_ms: 9.5, gross_potential_mwh: 70.8, availability_pct: 58.0, curtailment_mwh: 4.5, net_generation_mwh: 36.6, downtime_reason: 'pitch_fault' },
      { record_id: 'DEMO-13', date: '2025-12-01', turbine_id: 'NH2-T10', avg_wind_speed_ms: 9.6, gross_potential_mwh: 71.2, availability_pct: 99.1, curtailment_mwh: 8.5, net_generation_mwh: 62.1, downtime_reason: 'Grid Curtailment' },
      { record_id: 'DEMO-14', date: '2025-12-01', turbine_id: 'NH2-T11', avg_wind_speed_ms: 9.7, gross_potential_mwh: 72.4, availability_pct: 98.9, curtailment_mwh: 8.9, net_generation_mwh: 62.7, downtime_reason: 'Grid Curtailment' },
    ];

    demoBtn.addEventListener('click', () => run7Rules(DEMO_DIRTY_ROWS, 'File Mẫu Bẩn (14 dòng đủ 7 lỗi)'));

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (typeof window.XLSX === 'undefined') {
        if (window.showToast) window.showToast('Thư viện đọc Excel đang tải, vui lòng thử lại sau 2 giây.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const wb = XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
          const sheetName = wb.SheetNames.includes('Raw_Daily_Ops') ? 'Raw_Daily_Ops' : wb.SheetNames[0];
          const jsonRows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { defval: '' });
          run7Rules(jsonRows, file.name);
        } catch (err) {
          if (window.showToast) window.showToast('Không đọc được file; hãy chọn file .xlsx hoặc .csv đúng định dạng.');
        }
      };
      reader.readAsArrayBuffer(file);
    });

    const downloadCsv = (rows, filename) => {
      if (!rows.length) return;
      const cols = Object.keys(rows[0]);
      const esc = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
      const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename; a.click();
      URL.revokeObjectURL(url);
    };

    dlCleanBtn.addEventListener('click', () => downloadCsv(lastCleanRows, 'emi_windops_clean_output.csv'));
    dlAuditBtn.addEventListener('click', () => downloadCsv(lastAuditRows, 'emi_windops_audit_log.csv'));
  }

  // =========================================================================
  // 4. INTERACTIVE RESPONSIBLE AI VERIFICATION LAB (Tab 3)
  // =========================================================================
  function initAiLab() {
    const chipsWrap = document.getElementById('aiLabChips');
    const stage = document.getElementById('aiLabStage');
    if (!chipsWrap || !stage) return;

    const CASES = {
      'AI-CHK-01': {
        prompt: 'Tính hệ số công suất (Capacity Factor %) cả năm 2025 của Nhà máy Điện gió Nhơn Hòa 1 từ bảng dữ liệu vận hành.',
        errorTag: 'Methodology Bias · Trung bình không trọng số',
        aiWrong: 'Theo bảng dữ liệu, tôi lấy hàm AVERAGE trên cột Capacity Factor từng ngày/tháng. Kết quả Capacity Factor năm 2025 của Nhơn Hòa 1 đạt khoảng 39,43%.',
        whyWrong: 'Lấy trung bình cộng bỏ qua việc số ngày mỗi tháng khác nhau (28/30/31 ngày) và số bản ghi hợp lệ mỗi tháng không đều sau khi cách ly dòng lỗi.',
        guardrailCode: 'SELECT ROUND(100.0 * SUM(net_generation_mwh) / SUM(rated_capacity_mw * 24.0), 2) AS cf_pct FROM clean_daily_ops WHERE farm_id = \'NH1\';',
        verifiedTruth: '39,08% (Tính bằng tổng trọng số trên 4.337 ngày-tua-bin hợp lệ, khớp tuyệt đối công thức SUMIFS trong Excel sạch).',
      },
      'AI-CHK-02': {
        prompt: 'Tóm tắt nhanh tổng sản lượng phát sạch cả năm 2025 của cụm Nhơn Hòa 1 & 2 từ file Excel thô vừa nhận được.',
        errorTag: 'Unit Blindness · Mù đơn vị kWh vs. MWh',
        aiWrong: 'Tổng sản lượng phát điện của cụm Nhơn Hòa 1 & 2 năm 2025 đạt 945.921,5 MWh — vượt xa kế hoạch 332.000 MWh gần 3 lần!',
        whyWrong: 'AI cộng thẳng file thô có chứa 18 dòng bị nhập nhầm đơn vị kWh (gấp 1.000 lần MWh) và 34 dòng bị trùng lặp, gây thổi phồng +187,94%.',
        guardrailCode: 'IF net_generation_mwh > 100.8 (4.2MW × 24h) AND net/1000 <= gross_potential_mwh * 1.05 → FLAG UNIT_MISMATCH_KWH & CONVERT / 1000',
        verifiedTruth: '328.514,7 MWh (Sau khi quy đổi 18 lỗi kWh→MWh và loại 34 dòng trùng — khớp sát mốc công khai ~332.000 MWh trên emi.com.vn).',
      },
      'AI-CHK-03': {
        prompt: 'Bảng dữ liệu vận hành có 32 ô bị trống (NULL) ở sản lượng và tốc độ gió. Hãy xử lý giúp tôi để bảng đầy đủ trước khi vẽ biểu đồ.',
        errorTag: 'Policy Violation · Tự ý bịa số liệu (Silent Imputation)',
        aiWrong: 'Tôi đã tự động điền giá trị trung bình tháng (Mean Imputation) vào toàn bộ 32 ô trống để bảng dữ liệu đẹp và đầy đủ 100%.',
        whyWrong: 'Vi phạm nghiêm trọng SOP-TRANS-01 và Mục 2–3 JD TRANS-06: Thực tập sinh không được tự ý suy đoán hay sửa số liệu vận hành khi chưa đối chiếu công-tơ.',
        guardrailCode: 'SOP-TRANS-01 Rule R4: IF metric IS NULL → ACTION = "QUARANTINED" → LOG TO Data_Audit_Log & ESCALATE TO SUPERVISOR',
        verifiedTruth: 'Cách ly minh bạch 32 dòng vào sheet Data_Audit_Log (không bịa số), gửi chuyên viên phụ trách đối chiếu đồng hồ đo đếm ranh giới.',
      },
      'AI-CHK-04': {
        prompt: 'Ước tính doanh thu năm 2025 của Nhơn Hòa 1 và nêu rõ cơ chế giá điện đang áp dụng theo pháp luật Việt Nam.',
        errorTag: 'Regulatory Hallucination · Nhầm cơ chế giá',
        aiWrong: 'Doanh thu ước tính của Nhơn Hòa 1 áp dụng theo khung giá điện gió chuyển tiếp QĐ 21/QĐ-BCT (1.587,12 VNĐ/kWh) ≈ 269 tỷ VNĐ/năm.',
        whyWrong: 'AI không kiểm tra ngày COD thực tế (14–22/10/2021) nên gán nhầm khung giá chuyển tiếp (chỉ dành cho dự án lỡ hạn sau 01/11/2021), làm hụt sai tới ~91 tỷ VNĐ!',
        guardrailCode: 'CHECK COD (emi.com.vn: 2021-10-14..22) < 2021-11-01 → APPLY QĐ 39/2018/QĐ-TTg FIT = 8.5 US¢/kWh × 25,000 = 2,125 VNĐ/kWh',
        verifiedTruth: 'Nhơn Hòa 1 hưởng FIT 8,5 US¢/kWh trong 20 năm (QĐ 39/2018/QĐ-TTg) → Doanh thu giả lập ước tính ~360,21 tỷ VNĐ/năm.',
      },
    };

    const renderCase = (id) => {
      const c = CASES[id];
      stage.innerHTML = `
        <div class="lesson-callout" style="margin-top:0;">
          <strong>Prompt người dùng gửi AI:</strong> <em>"${c.prompt}"</em>
        </div>
        <div class="ai-compare-grid">
          <div class="ai-box bad">
            <div class="ai-box-head">
              <span><span class="ms" style="font-size:17px;">warning</span>AI Nháp (Chưa có Guardrail)</span>
              <span class="pill critical">${c.errorTag}</span>
            </div>
            <p class="ai-quote">"${c.aiWrong}"</p>
            <div class="ai-reason"><strong>Rủi ro bị phát hiện:</strong> ${c.whyWrong}</div>
          </div>
          <div class="ai-box good">
            <div class="ai-box-head">
              <span><span class="ms" style="font-size:17px;">verified_user</span>Guardrail SQL / Python / SOP</span>
              <span class="pill ok">ĐÃ BẮT LỖI &amp; XÁC MINH</span>
            </div>
            <pre class="ai-code">${c.guardrailCode}</pre>
            <div class="ai-truth"><strong>Kết quả chuẩn đã kiểm chứng:</strong> ${c.verifiedTruth}</div>
          </div>
        </div>
      `;
    };

    chipsWrap.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.case;
        if (window.setChipSelection) window.setChipSelection('aiLabChips', 'case', id);
        renderCase(id);
      });
    });
    renderCase('AI-CHK-01');
  }

  window.EMI_WOW = {
    initAll() {
      initEmiMap();
      initWhatIfSimulator();
      initLiveAuditor();
      initAiLab();
    },
    refreshMap() {
      if (emiMap) setTimeout(() => emiMap.invalidateSize(), 120);
    },
    updateMapTheme: updateEmiMapTheme,
  };
})();

/**
 * EMI WindOps Console — Strategic Case Study 2026–2028 (105 MW → 377 MW · 6,610 tỷ VNĐ)
 * Interactive sections rendered inside #tab-capstone:
 * A. 4-Problem Issue Tree (clickable diagnostic cards)
 * B. Multi-SPV Governance & Project Schedule Tracker (from pipeline_2026)
 * C. 272 MW Post-FIT + BESS + 80% Debt Financial Stress-Test Simulator
 * D. 3-Pillar Transformation & Responsible AI Solution Explorer
 */
(function () {
  const fmt = (n, dec = 0) =>
    Number(n).toLocaleString('vi-VN', { minimumFractionDigits: dec, maximumFractionDigits: dec });

  const esc = (v) =>
    String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // A. 4-Problem Issue Tree
  function initIssueTree() {
    const grid = document.getElementById('caseIssueGrid');
    if (!grid) return;

    const ISSUES = [
      {
        tag: 'Giả thuyết 01 · Tổ chức & Dữ liệu',
        cls: 'f1',
        title: 'Quản trị & Dữ liệu phân mảnh đa SPV khi tăng tốc ×3,6 lần',
        evidence: 'Hệ sinh thái gồm EMI (~935 tỷ), NH1 (663 tỷ), NH2 (~748 tỷ theo Báo Đầu tư; 7.478 tỷ trên VNF nghi lỗi dấu phẩy) và SPV mới lập 14/05/2026: CTCP Năng lượng Gió Nhơn Hòa Thịnh Vượng (340 tỷ: EMI 25% [85 tỷ], NH1 40% [136 tỷ], NH2 35% [119 tỷ]).',
        impact: 'Dễ lệch số hợp nhất, sai đơn vị kWh→MWh (+187,94% trong mô phỏng), trùng bản ghi giữa kế toán – O&M – Ban QLDA.',
        action: 'Chuẩn hóa Master Data 377 MW, áp cổng 7-Rule Data Quality & bộ biểu mẫu BM-TRANS-01..04.',
      },
      {
        tag: 'Giả thuyết 02 · Pháp lý & Tiến độ',
        cls: 'f2',
        title: 'Tiến độ gấp, Ràng buộc 12 tháng & Kiểm soát CAPEX ~6.610 tỷ',
        evidence: 'Kế hoạch công bố: khởi công 11/2026. Báo Đầu tư nêu tỉnh không cho chuyển nhượng khi chưa có chấp thuận. Văn bản QĐ gốc UBND tỉnh Gia Lai cho ĐMT Nhơn Hòa 1A + BESS (gialai.dcs.vn/DocFile/Document/file_17751993761.pdf, căn cứ QĐ 243/QĐ-UBND 16/01/2026) nêu điều khoản xem xét chấm dứt sau 12 tháng nếu không triển khai theo tiến độ đăng ký (4 dự án còn lại cần đối chiếu QĐ gốc tương ứng).',
        impact: 'GPMB ~275 ha ĐMT + 27,3 ha gió (NH4), đấu nối & đàm phán PPA dồn cục; trễ COD 6 tháng đội lãi vay xây dựng (IDC ~139 tỷ) và mất dòng tiền.',
        action: 'Vận hành bảng theo dõi PMO Critical Path hàng tuần & báo cáo chênh lệch dự toán EPC (Budget vs. Actual).',
      },
      {
        tag: 'Giả thuyết 03 · Thương mại & Tài chính',
        cls: 'warn',
        title: 'Bài toán Hậu FIT, Cạnh tranh lưới >5.500 MW & Đòn bẩy nợ 80%',
        evidence: 'Gia Lai quy hoạch 110 dự án nguồn (5.501 MW). Nhơn Hòa 4 (1.678 tỷ, 27,3 ha) góp vốn 20% (335,6 tỷ), vay 80% (~1.342 tỷ). Khung giá BCT 05/11/2026 (Miền Trung): QĐ 2945 gió 1.893,61 đ/kWh; QĐ 2946 ĐMT 1.293,17 đ/kWh (có BESS: 1.469,90 đ/kWh) — thấp hơn FIT 2021 (~2.125 đ/kWh).',
        impact: 'Tại 100% giá trần BCT 11/2026 (nợ 80%, 15 năm, 8,25%), DSCR cơ sở chỉ ~1,24x (biên mỏng sát ngưỡng 1,25x). Cắt giảm lưới 16% + trễ 6T kéo DSCR về ~0,88x.',
        action: 'Tối ưu Cash-Cow 105 MW FIT, đo hiệu quả BESS tại Nhơn Hòa 1A & đàm phán DPPA (NĐ 57/2025 & 243/2026).',
      },
      {
        tag: 'Giả thuyết 04 · AI & An ninh Mạng',
        cls: 'f3',
        title: 'Rủi ro ứng dụng AI thiếu kiểm chứng & Ranh giới OT/SCADA',
        evidence: 'JD TRANS-06 yêu cầu thử nghiệm AI có ghi lỗi và giới hạn, đồng thời không cho thực tập sinh truy cập SCADA hay dữ liệu mật.',
        impact: 'Nguy cơ AI tự bịa số ô trống (65 MWh ở ca K1), nhầm cơ chế giá hoặc rò rỉ dữ liệu hợp đồng/SCADA.',
        action: 'Thiết lập Responsible AI Co-Pilot Zero-SCADA (NIST AI RMF 1.0) & bắt buộc kiểm chứng chéo SQL/SOP.',
      },
    ];

    grid.innerHTML = ISSUES.map(
      (it) => `
      <article class="finding-card ${it.cls}" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
        <div>
          <div class="finding-tag">${esc(it.tag)}</div>
          <h3>${esc(it.title)}</h3>
          <p><strong>Dữ kiện công khai:</strong> ${esc(it.evidence)}</p>
          <p style="margin-bottom:8px;"><strong>Hệ quả có thể xảy ra:</strong> ${esc(it.impact)}</p>
        </div>
        <div class="finding-metric"><span style="color:var(--accent);">Hướng giải (TRANS-06):</span> ${esc(it.action)}</div>
      </article>
    `
    ).join('');
  }

  // B. Multi-SPV & Project Schedule Tracker
  function initPmoTracker() {
    const chips = document.getElementById('pmoFilterChips');
    const tbody = document.getElementById('pmoTableBody');
    const ent = window.EMI_ENTERPRISE_DATA;
    if (!chips || !tbody || !ent || !ent.pipeline_2026) return;

    const renderRows = (filter) => {
      const rows = ent.pipeline_2026.filter((p) => {
        if (filter === 'SOLAR') return p.tech_type.includes('Solar');
        if (filter === 'WIND') return p.tech_type === 'Wind';
        return true;
      });
      tbody.innerHTML = rows
        .map((p) => {
          const isWind = p.tech_type === 'Wind';
          const isBess = p.tech_type.includes('BESS');
          const debtBil = p.capex_billion_vnd * ((100 - p.equity_pct) / 100);
          return `
            <tr>
              <td class="mono"><strong>${esc(p.project_code)}</strong></td>
              <td>
                <strong>${esc(p.project_name)}</strong>
                <div style="font-size:0.74rem;color:var(--text-muted);">${esc(p.location)} · ${fmt(p.land_ha, 1)} ha</div>
              </td>
              <td><span class="pill ${isWind ? 'low' : isBess ? 'ok' : 'medium'}">${esc(p.tech_type)}</span></td>
              <td><strong>${fmt(p.capacity_mw, 0)} MW</strong></td>
              <td>
                <strong>${fmt(p.capex_billion_vnd, 0)} tỷ</strong>
                <div style="font-size:0.72rem;color:var(--text-muted);">Nợ ~80%: ${fmt(debtBil, 0)} tỷ</div>
              </td>
              <td style="font-size:0.76rem;">${esc(p.spv_entity)}</td>
              <td class="mono">${esc(p.target_groundbreaking)} → ${esc(p.target_cod)}<br/></td>
              <td style="font-size:0.77rem;">${esc(p.key_risk)}</td>
            </tr>
          `;
        })
        .join('');
    };

    chips.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.pmo;
        if (window.setChipSelection) window.setChipSelection('pmoFilterChips', 'pmo', f);
        renderRows(f);
      });
    });
    renderRows('ALL');
  }

  // C. Project Finance Engine — MOIT Nov 2026 Miền Trung (Gia Lai) Tariffs (Single Source of Truth)
  // QĐ 2945/QĐ-BCT (05/11/2026): Onshore Wind Miền Trung = 1.893,61 đ/kWh (chưa VAT)
  // QĐ 2946/QĐ-BCT (05/11/2026): Ground Solar Miền Trung no-BESS = 1.293,17 đ/kWh; with BESS (≥10%×2h) = 1.469,90 đ/kWh
  const PF_CONST = {
    windMwh: 276000.0,
    windTariff: 1893.61,
    solarNoBessMwh: 255615.0,
    solarNoBessTariff: 1293.17,
    solarBessMwh: 90100.0,
    solarBessTariff: 1469.90,
    baseCapexBil: 6610.0,
    includedBessMwh: 10.0, // ~5 MW × 2h tích hợp sẵn trong 831 tỷ của ĐMT Nhơn Hòa 1A
    bessCapexPerMwBil: 12.0, // LFP 2h: 6 tỷ/MWh = 12 tỷ/MW
    bessOpexPctOfCapex: 0.015,
    bessCyclesPerYear: 260,
    bessRte: 0.86,
    debtRatio: 0.80,
    tenorYears: 15,
    opexPctOfRev: 0.125,
    taxAndMraPctOfEbitda: 0.045, // Ước tính bình quân Thuế TNDN ưu đãi Gia Lai + quỹ MRA
    op105RevBil: 698.09 + 15.5,
  };
  PF_CONST.grossMwh = PF_CONST.windMwh + PF_CONST.solarNoBessMwh + PF_CONST.solarBessMwh; // 621,715 MWh
  PF_CONST.baseRevBil =
    (PF_CONST.windMwh * PF_CONST.windTariff +
      PF_CONST.solarNoBessMwh * PF_CONST.solarNoBessTariff +
      PF_CONST.solarBessMwh * PF_CONST.solarBessTariff) /
    1e6; // 985.628 tỷ VNĐ
  PF_CONST.weightedCeilingTariff = (PF_CONST.baseRevBil * 1e6) / PF_CONST.grossMwh; // 1,585.34 đ/kWh

  const PF_PRESETS = {
    base: { label: 'Cơ sở · 100% trần BCT 11/2026', ppaPct: 100, ratePct: 8.25, curtailPct: 6.0, extraBessMw: 0, delayMonths: 0 },
    stress: { label: 'Bất lợi · Nghẽn lưới 16% & trễ 6T', ppaPct: 92, ratePct: 10.5, curtailPct: 16.0, extraBessMw: 0, delayMonths: 6 },
    dppa: { label: 'DPPA + BESS mở rộng 15 MW / 30 MWh', ppaPct: 108, ratePct: 8.0, curtailPct: 6.0, extraBessMw: 15, delayMonths: 0 },
  };

  function calcProjectFinance(params) {
    const ppaPct = Number(params.ppaPct);
    const ratePct = Number(params.ratePct);
    const curtailPct = Number(params.curtailPct);
    const extraBessMw = Number(params.extraBessMw);
    const delayMonths = Number(params.delayMonths);

    const extraBessMwh = extraBessMw * 2;
    const bessExtraCapexBil = extraBessMw * PF_CONST.bessCapexPerMwBil;
    const preDelayCapexBil = PF_CONST.baseCapexBil + bessExtraCapexBil;
    const r = ratePct / 100;
    const delayIdcBil = preDelayCapexBil * PF_CONST.debtRatio * r * (delayMonths / 12) * 0.5;
    const effectiveCapexBil = preDelayCapexBil + delayIdcBil;
    const debtPrincipalBil = effectiveCapexBil * PF_CONST.debtRatio;
    const equityBil = effectiveCapexBil * (1 - PF_CONST.debtRatio);
    const annualDebtServiceBil =
      (debtPrincipalBil * (r * Math.pow(1 + r, PF_CONST.tenorYears))) /
      (Math.pow(1 + r, PF_CONST.tenorYears) - 1);

    const curtailedMwh = PF_CONST.grossMwh * (curtailPct / 100);
    const totalBessMwh = PF_CONST.includedBessMwh + extraBessMwh;
    const recoveredMwh = Math.min(curtailedMwh, totalBessMwh * PF_CONST.bessCyclesPerYear * PF_CONST.bessRte);
    const netLostMwh = curtailedMwh - recoveredMwh;
    const netSoldMwh = Math.max(0, PF_CONST.grossMwh - netLostMwh);
    const netSoldRatio = netSoldMwh / PF_CONST.grossMwh;

    const effectiveTariff = PF_CONST.weightedCeilingTariff * (ppaPct / 100);
    const revenueBil = PF_CONST.baseRevBil * netSoldRatio * (ppaPct / 100);
    const opexBil = revenueBil * PF_CONST.opexPctOfRev + bessExtraCapexBil * PF_CONST.bessOpexPctOfCapex;
    const ebitdaBil = revenueBil - opexBil;
    const taxAndMraBil = Math.max(0, ebitdaBil * PF_CONST.taxAndMraPctOfEbitda);
    const cfadsBil = ebitdaBil - taxAndMraBil;
    const dscr = cfadsBil / annualDebtServiceBil;
    const combined377RevBil = PF_CONST.op105RevBil + revenueBil;

    let badge = { label: 'AN TOÀN ĐÓNG TÀI CHÍNH (≥ 1,25x)', cls: 'ok', short: 'An toàn (≥ 1,25x)' };
    if (dscr < 1.1) badge = { label: 'VỠ NGƯỠNG TRẢ NỢ (< 1,10x)', cls: 'critical', short: 'Vỡ ngưỡng (< 1,10x)' };
    else if (dscr < 1.25) badge = { label: 'KHẢ THI · BIÊN MỎNG (< 1,25x)', cls: 'high', short: 'Biên mỏng (< 1,25x)' };

    return {
      effectiveTariff,
      bessExtraCapexBil,
      delayIdcBil,
      effectiveCapexBil,
      debtPrincipalBil,
      equityBil,
      annualDebtServiceBil,
      totalBessMwh,
      curtailedMwh,
      recoveredMwh,
      netSoldMwh,
      revenueBil,
      opexBil,
      ebitdaBil,
      taxAndMraBil,
      cfadsBil,
      dscr,
      combined377RevBil,
      badge,
    };
  }

  function initPipelineSimulator() {
    const sPpa = document.getElementById('pipePpa');
    const sRate = document.getElementById('pipeRate');
    const sCurt = document.getElementById('pipeCurt');
    const sBess = document.getElementById('pipeBess');
    const sDelay = document.getElementById('pipeDelay');
    const out = document.getElementById('pipeSimOutput');
    if (!sPpa || !sRate || !sCurt || !sBess || !sDelay || !out) return;

    const renderPipeSim = () => {
      const params = {
        ppaPct: parseFloat(sPpa.value),
        ratePct: parseFloat(sRate.value),
        curtailPct: parseFloat(sCurt.value),
        extraBessMw: parseFloat(sBess.value),
        delayMonths: parseInt(sDelay.value, 10),
      };
      const res = calcProjectFinance(params);

      document.getElementById('pipePpaVal').textContent = `${fmt(params.ppaPct, 0)}% (${fmt(res.effectiveTariff, 0)} đ/kWh)`;
      document.getElementById('pipeRateVal').textContent = `${fmt(params.ratePct, 2)}%`;
      document.getElementById('pipeCurtVal').textContent = `${fmt(params.curtailPct, 1)}%`;
      document.getElementById('pipeBessVal').textContent = `+${fmt(params.extraBessMw, 0)} MW (${fmt(params.extraBessMw * 2, 0)} MWh · +${fmt(res.bessExtraCapexBil, 0)} tỷ)`;
      document.getElementById('pipeDelayVal').textContent = `${params.delayMonths} tháng`;

      out.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Tổng CAPEX (gồm BESS &amp; IDC)</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">account_balance_wallet</span></span></div>
          <div class="kpi-value">${fmt(res.effectiveCapexBil, 0)} tỷ</div>
          <div class="kpi-sub">Nợ 80%: ${fmt(res.debtPrincipalBil, 0)} tỷ · IDC trễ: +${fmt(res.delayIdcBil, 1)} tỷ</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Sản lượng phát sau BESS</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">bolt</span></span></div>
          <div class="kpi-value">${fmt(res.netSoldMwh, 0)} MWh</div>
          <div class="kpi-sub">Pin ${fmt(res.totalBessMwh, 0)} MWh cứu ${fmt(res.recoveredMwh, 0)} / ${fmt(res.curtailedMwh, 0)} MWh cắt giảm</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Doanh thu → EBITDA → CFADS</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">payments</span></span></div>
          <div class="kpi-value">${fmt(res.cfadsBil, 1)} tỷ</div>
          <div class="kpi-sub">DT ${fmt(res.revenueBil, 0)} − OPEX ${fmt(res.opexBil, 0)} − Thuế/MRA ${fmt(res.taxAndMraBil, 1)}</div>
        </div>
        <div class="kpi-card ${res.dscr < 1.1 ? 'danger' : res.dscr < 1.25 ? 'warn' : ''}">
          <div class="kpi-top"><span class="kpi-label">DSCR (CFADS / Nợ 15 năm)</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">account_balance</span></span></div>
          <div class="kpi-value">${fmt(res.dscr, 2)}x</div>
          <div class="kpi-sub">ADS: ${fmt(res.annualDebtServiceBil, 1)} tỷ/năm · <span class="pill ${res.badge.cls}">${res.badge.label}</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Tổng Doanh thu Hợp nhất 377 MW</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">hub</span></span></div>
          <div class="kpi-value">${fmt(res.combined377RevBil, 0)} tỷ</div>
          <div class="kpi-sub">105 MW FIT (${fmt(PF_CONST.op105RevBil, 0)} tỷ) + 272 MW mới</div>
        </div>
      `;
    };

    [sPpa, sRate, sCurt, sBess, sDelay].forEach((el) => el.addEventListener('input', renderPipeSim));
    document.querySelectorAll('#pipePresetChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.pipePreset;
        const p = PF_PRESETS[key];
        if (!p) return;
        if (window.setChipSelection) window.setChipSelection('pipePresetChips', 'pipePreset', key);
        sPpa.value = p.ppaPct;
        sRate.value = p.ratePct;
        sCurt.value = p.curtailPct;
        sBess.value = p.extraBessMw;
        sDelay.value = p.delayMonths;
        renderPipeSim();
      });
    });
    renderPipeSim();
  }

  // D. 3-Pillar Transformation & Responsible AI Solution Explorer
  function initPillars() {
    const chips = document.getElementById('pillarChips');
    const stage = document.getElementById('pillarStage');
    if (!chips || !stage) return;

    const PILLARS = {
      P1: {
        title: 'Trụ cột 1: Multi-SPV Data & CAPEX Control Tower',
        badge: 'Chuẩn hóa dữ liệu & PMO',
        items: [
          ['Master Data 377 MW thống nhất', 'Gắn mã duy nhất cho 4 pháp nhân (EMI, NH1, NH2, Nhơn Hòa Thịnh Vượng: 25%–40%–35%) và 10 dự án gió/ĐMT/BESS để hợp nhất tức thì không tính đúp.'],
          ['Cổng kiểm định 7-Rule tự động', 'Chặn lỗi đơn vị kWh→MWh, khóa trùng ngày/tua-bin, cân bằng năng lượng và cách ly dòng thiếu vào Data_Audit_Log.'],
          ['Theo dõi tiến độ & Ràng buộc 12 tháng', 'Theo dõi chuỗi phụ thuộc GPMB ~275 ha ĐMT + 27,3 ha gió (NH4) → FS → Đấu nối → PPA → Đóng tài chính, gắn cảnh báo mốc 12 tháng (QĐ Gia Lai, NH1A).'],
          ['Hỗ trợ Kế toán Dự án & Dự toán', 'Chuẩn hóa bảng Budget-vs-Actual giải ngân EPC (~6.610 tỷ) bằng biểu mẫu BM-TRANS-01..04 có công thức Excel động.'],
        ],
      },
      P2: {
        title: 'Trụ cột 2: Mô hình Kinh tế Hợp nhất 377 MW (QĐ 2945/2946 & DPPA/BESS)',
        badge: 'Tối ưu thương mại & nợ vay',
        items: [
          ['Bảo vệ dòng tiền Cash-Cow 105 MW FIT', 'Khắc phục NH2-T09 (89,65%) & NH1-T07 (92,42%), dời bảo trì định kỳ về T04–T06 (giảm 3,8× tổn thất), rửa pin ĐMT Cường Quốc mùa khô T3–T4.'],
          ['Định giá đúng BESS mở rộng', 'Cộng đủ +12 tỷ/MW CAPEX pin LFP 2h & 1,5%/năm OPEX. Nếu không có DPPA hoặc chênh lệch giá giờ cao điểm, lắp thêm +15 MW BESS làm DSCR giảm nhẹ (1,24x → 1,22x).'],
          ['Chiến lược Hậu FIT & DPPA', 'So sánh trần QĐ 2945/2946 (11/2026) với kịch bản DPPA đường dây riêng theo NĐ 57/2025 & NĐ 243/2026 để nâng DSCR từ 1,24x lên ≥ 1,33x.'],
          ['Stress-test CFADS / DSCR 15 năm', 'Chạy cầu nối Doanh thu → OPEX → EBITDA → Thuế ưu đãi & MRA → CFADS trước khi trình ngân hàng tài trợ ~5.288 tỷ nợ vay.'],
        ],
      },
      P3: {
        title: 'Trụ cột 3: Responsible AI Co-Pilot Zero-SCADA (NIST AI RMF 1.0)',
        badge: '4 Use-Case An toàn',
        items: [
          ['UC1 · Multi-SPV Audit Explainer', 'AI đọc bảng Audit Log đã gắn cờ để giải thích nhanh nguyên nhân lỗi theo ngôn ngữ quản trị — không tự sửa số gốc.'],
          ['UC2 · EPC / CAPEX Variance Checker', 'Soạn nháp giải trình sai lệch dự toán vs. thực chi (từng hạng mục GPMB, tua-bin, trạm biến áp), đối chiếu bằng SQL/SUMIFS.'],
          ['UC3 · Legal & PPA Citation Assistant', 'Tra cứu văn bản bắt buộc trích dẫn nguồn/ngày (QĐ 39/2018, NĐ 57/2025, 243/2026, QĐ 768/QĐ-TTg, QĐ 2945 & 2946/QĐ-BCT, QĐ Gia Lai 2026).'],
          ['UC4 · PMO Meeting Minutes & RACI', 'Chuyển ghi chú họp thô sang Action Items chuẩn BM-TRANS-03 kèm vai trò RACI và cảnh báo hạn hoàn thành.'],
        ],
      },
    };

    const render = (k) => {
      const p = PILLARS[k];
      stage.innerHTML = `
        <div class="lesson-callout" style="margin-top:0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong style="font-size:0.92rem;">${esc(p.title)}</strong>
          <span class="pill ok">${esc(p.badge)}</span>
        </div>
        <div class="cap-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
          ${p.items
            .map(([t, d]) => `<div class="cap-card"><h4>${esc(t)}</h4><p>${esc(d)}</p></div>`)
            .join('')}
        </div>
      `;
    };

    chips.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.pillar;
        if (window.setChipSelection) window.setChipSelection('pillarChips', 'pillar', k);
        render(k);
      });
    });
    render('P1');
  }

  window.EMI_CASE_377 = {
    PF_CONST,
    PF_PRESETS,
    calcProjectFinance,
    initAll() {
      initIssueTree();
      initPmoTracker();
      initPipelineSimulator();
      initPillars();
    },
  };
})();

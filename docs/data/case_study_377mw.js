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
        evidence: 'Hệ sinh thái gồm EMI (~935 tỷ), NH1 (663 tỷ), NH2 (~749 tỷ) và SPV mới lập 14/05/2026: Nhơn Hòa Thịnh Vượng (340 tỷ); đang tuyển đồng thời Kế toán dự án, Dự toán & GĐ Nhân sự.',
        impact: 'Dễ lệch số hợp nhất, sai đơn vị kWh→MWh (+187,94% trong mô phỏng), trùng bản ghi giữa kế toán – O&M – Ban QLDA.',
        action: 'Chuẩn hóa Master Data 377 MW, áp cổng 7-Rule Data Quality & bộ biểu mẫu BM-TRANS-01..04.',
      },
      {
        tag: 'Giả thuyết 02 · Pháp lý & Tiến độ',
        cls: 'f2',
        title: 'Tiến độ gấp & Kiểm soát CAPEX ~6.610 tỷ',
        evidence: 'Kế hoạch công bố: thủ tục và mặt bằng tháng 5–10/2026, khởi công 11/2026. Tỉnh không cho chuyển nhượng dự án hoặc vốn góp khi chưa có chấp thuận bằng văn bản (Báo Đầu tư).',
        impact: 'GPMB gần 275 ha ĐMT (Ia Le), đấu nối & đàm phán PPA dồn cục; trễ COD 6 tháng làm tăng lãi vay & mất dòng tiền.',
        action: 'Vận hành bảng theo dõi PMO Critical Path hàng tuần & báo cáo chênh lệch dự toán EPC (Budget vs. Actual).',
      },
      {
        tag: 'Giả thuyết 03 · Thương mại & Tài chính',
        cls: 'warn',
        title: 'Bài toán Hậu FIT, Cạnh tranh lưới >5.500 MW & Đòn bẩy nợ 80%',
        evidence: 'Gia Lai quy hoạch 110 dự án nguồn (5.501 MW). Nhơn Hòa 4 (1.678 tỷ) góp vốn 20% (335,6 tỷ), vay 80% (~1.342 tỷ). Các dự án 2026–2028 không còn giá FIT ưu đãi.',
        impact: 'Giá hậu FIT thấp + cắt giảm lưới mùa gió đỉnh (14,34% mô phỏng) + lãi suất cao dễ kéo DSCR dưới 1,10x.',
        action: 'Tối ưu Cash-Cow 105 MW FIT, thí điểm BESS tại Nhơn Hòa 1A & đánh giá DPPA theo NĐ 57/2025 & 243/2026.',
      },
      {
        tag: 'Giả thuyết 04 · AI & An ninh Mạng',
        cls: 'f3',
        title: 'Rủi ro ứng dụng AI thiếu kiểm chứng & Ranh giới OT/SCADA',
        evidence: 'JD TRANS-06 yêu cầu thử nghiệm AI có ghi lỗi và giới hạn, đồng thời không cho thực tập sinh truy cập SCADA hay dữ liệu mật.',
        impact: 'Nguy cơ AI tự bịa số ô trống, nhầm cơ chế giá FIT vs. chuyển tiếp hoặc rò rỉ dữ liệu hợp đồng/SCADA.',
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

  // C. Interactive 272 MW Post-FIT + BESS + 80% Debt Stress-Test Simulator
  function initPipelineSimulator() {
    const sPpa = document.getElementById('pipePpa');
    const sRate = document.getElementById('pipeRate');
    const sCurt = document.getElementById('pipeCurt');
    const sBess = document.getElementById('pipeBess');
    const sDelay = document.getElementById('pipeDelay');
    const out = document.getElementById('pipeSimOutput');
    if (!sPpa || !sRate || !sCurt || !sBess || !sDelay || !out) return;

    // Verified 2026 pipeline totals: 272 MW, 6,610 tỷ CAPEX, 80% debt (5,288 tỷ), est 621,715 MWh/yr gross
    const P = {
      capexBil: 6610.0,
      debtBil: 6610.0 * 0.8,
      equityBil: 6610.0 * 0.2,
      loanYears: 12,
      grossMwh: 621715.0,
      opexPctOfRev: 0.14,
      op105RevBil: 698.09 + 15.5, // Operating 100 MW Wind + 5 MWp Solar
    };

    const renderPipeSim = () => {
      const ppa = parseFloat(sPpa.value); // VND/kWh
      const ratePct = parseFloat(sRate.value); // %
      const curtPct = parseFloat(sCurt.value); // %
      const bessPct = parseFloat(sBess.value); // % of curtailed energy recovered
      const delayMo = parseInt(sDelay.value, 10);

      document.getElementById('pipePpaVal').textContent = `${fmt(ppa, 0)} đ/kWh`;
      document.getElementById('pipeRateVal').textContent = `${fmt(ratePct, 2)}%`;
      document.getElementById('pipeCurtVal').textContent = `${fmt(curtPct, 1)}%`;
      document.getElementById('pipeBessVal').textContent = `${fmt(bessPct, 0)}%`;
      document.getElementById('pipeDelayVal').textContent = `${delayMo} tháng`;

      const curtailedMwh = P.grossMwh * (curtPct / 100);
      const recoveredMwh = curtailedMwh * (bessPct / 100) * 0.86;
      const netMwh = Math.max(0, P.grossMwh - curtailedMwh + recoveredMwh);
      const revBil = (netMwh * ppa) / 1e6; // MWh * (VND/kWh * 1000) / 1e9 = /1e6
      const ebitdaBil = revBil * (1 - P.opexPctOfRev);

      // Annual amortizing debt service (PMT) on 80% debt over 12 years
      const r = ratePct / 100;
      const debtServiceBil = (P.debtBil * r) / (1 - Math.pow(1 + r, -P.loanYears));
      const dscr = ebitdaBil / debtServiceBil;

      // Delay cost: lost EBITDA prorated + incremental interest carry on debt during delay
      const delayCostBil = (delayMo / 12) * (ebitdaBil + P.debtBil * r * 0.5);
      const combined377Rev = P.op105RevBil + revBil;

      let dscrBadge = { label: 'AN TOÀN ĐÓNG TÀI CHÍNH (≥ 1,25x)', cls: 'ok' };
      if (dscr < 1.1) dscrBadge = { label: 'RỦI RO CAO / VỠ COVENANT (< 1,10x)', cls: 'critical' };
      else if (dscr < 1.25) dscrBadge = { label: 'BIÊN MỎNG — CẦN ĐÀM PHÁN DPPA/BESS', cls: 'high' };

      out.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Sản lượng 272 MW sau BESS</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">bolt</span></span></div>
          <div class="kpi-value">${fmt(netMwh, 0)} MWh</div>
          <div class="kpi-sub">BESS cứu ${fmt(recoveredMwh, 0)} MWh (cắt giảm ${fmt(curtailedMwh, 0)} MWh)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Doanh thu &amp; EBITDA 272 MW</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">payments</span></span></div>
          <div class="kpi-value">${fmt(revBil, 0)} tỷ</div>
          <div class="kpi-sub">EBITDA ước tính: <strong>${fmt(ebitdaBil, 0)} tỷ VNĐ/năm</strong></div>
        </div>
        <div class="kpi-card ${dscr < 1.1 ? 'danger' : dscr < 1.25 ? 'warn' : ''}">
          <div class="kpi-top"><span class="kpi-label">Pipeline DSCR (Nợ 80% / 12 năm)</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">account_balance</span></span></div>
          <div class="kpi-value">${fmt(dscr, 2)}x</div>
          <div class="kpi-sub"><span class="pill ${dscrBadge.cls}">${dscrBadge.label}</span></div>
        </div>
        <div class="kpi-card ${delayMo >= 6 ? 'danger' : delayMo > 0 ? 'warn' : ''}">
          <div class="kpi-top"><span class="kpi-label">Chi phí cơ hội trễ COD</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">schedule</span></span></div>
          <div class="kpi-value">${fmt(delayCostBil, 0)} tỷ</div>
          <div class="kpi-sub">${delayMo === 0 ? 'Đúng tiến độ (02/2028 hoặc 08/2028, tùy nguồn)' : `Trễ ${delayMo} tháng (hụt EBITDA + lãi thi công)`}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Tổng Doanh thu Hợp nhất 377 MW</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">hub</span></span></div>
          <div class="kpi-value">${fmt(combined377Rev, 0)} tỷ</div>
          <div class="kpi-sub">105 MW FIT (${fmt(P.op105RevBil, 0)} tỷ) + 272 MW mới</div>
        </div>
      `;
    };

    [sPpa, sRate, sCurt, sBess, sDelay].forEach((el) => el.addEventListener('input', renderPipeSim));
    document.querySelectorAll('#pipePresetChips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.pipePreset;
        if (window.setChipSelection) window.setChipSelection('pipePresetChips', 'pipePreset', p);
        if (p === 'base') {
          sPpa.value = 1480; sRate.value = 9.0; sCurt.value = 10.0; sBess.value = 20; sDelay.value = 0;
        } else if (p === 'stress') {
          sPpa.value = 1280; sRate.value = 11.0; sCurt.value = 18.0; sBess.value = 0; sDelay.value = 6;
        } else if (p === 'dppa') {
          sPpa.value = 1680; sRate.value = 8.5; sCurt.value = 8.0; sBess.value = 35; sDelay.value = 0;
        }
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
          ['Master Data 377 MW thống nhất', 'Gắn mã duy nhất cho 4 pháp nhân (EMI, NH1, NH2, Nhơn Hòa Thịnh Vượng) và 10 dự án gió/ĐMT/BESS để hợp nhất tức thì không tính đúp.'],
          ['Cổng kiểm định 7-Rule tự động', 'Chặn lỗi đơn vị kWh→MWh, khóa trùng ngày/tua-bin, cân bằng năng lượng và cách ly dòng thiếu vào Data_Audit_Log.'],
          ['Theo dõi tiến độ dự án', 'Theo dõi chuỗi phụ thuộc GPMB 275 ha → FS → Đấu nối → PPA → Đóng tài chính, cảnh báo khi một mắt xích trễ.'],
          ['Hỗ trợ Kế toán Dự án & Dự toán', 'Chuẩn hóa bảng Budget-vs-Actual giải ngân EPC (~6.610 tỷ) bằng biểu mẫu BM-TRANS-01..04 có công thức Excel động.'],
        ],
      },
      P2: {
        title: 'Trụ cột 2: Mô hình Kinh tế Hợp nhất 377 MW (FIT + DPPA/BESS)',
        badge: 'Tối ưu thương mại & nợ vay',
        items: [
          ['Bảo vệ dòng tiền Cash-Cow 105 MW FIT', 'Khắc phục NH2-T09 (89,65%) & NH1-T07 (92,42%), dời bảo trì định kỳ về T04–T06 (giảm 3,8× tổn thất), rửa pin ĐMT Cường Quốc mùa khô T3–T4.'],
          ['Bài học thí điểm BESS Nhơn Hòa 1A', 'Đo hiệu quả dịch chuyển phụ tải (RTE ~86%), giảm cắt giảm lưới giờ đỉnh trưa/đêm làm mẫu nhân rộng cho 272 MW.'],
          ['Chiến lược Hậu FIT & DPPA', 'Chuẩn bị kịch bản bán điện trực tiếp theo NĐ 57/2025 & NĐ 243/2026 (gỡ trần giá đường dây riêng, mở rộng KCN/KCX).'],
          ['Stress-test DSCR Đòn bẩy 80%', 'Chạy nhạy cảm giá PPA × lãi suất × cắt giảm × trễ COD trước khi trình ngân hàng thẩm định tài trợ dự án (~5.288 tỷ nợ).'],
        ],
      },
      P3: {
        title: 'Trụ cột 3: Responsible AI Co-Pilot Zero-SCADA (NIST AI RMF 1.0)',
        badge: '4 Use-Case An toàn',
        items: [
          ['UC1 · Multi-SPV Audit Explainer', 'AI đọc bảng Audit Log đã gắn cờ để giải thích nhanh nguyên nhân lỗi theo ngôn ngữ quản trị — không tự sửa số gốc.'],
          ['UC2 · EPC / CAPEX Variance Checker', 'Soạn nháp giải trình sai lệch dự toán vs. thực chi (từng hạng mục GPMB, tua-bin, trạm biến áp), đối chiếu bằng SQL/SUMIFS.'],
          ['UC3 · Legal & PPA Citation Assistant', 'Tra cứu văn bản bắt buộc trích dẫn nguồn/ngày (QĐ 39/2018, NĐ 57/2025, 243/2026, QĐ 768/QĐ-TTg, QĐ Gia Lai 04/2026).'],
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
    initAll() {
      initIssueTree();
      initPmoTracker();
      initPipelineSimulator();
      initPillars();
    },
  };
})();

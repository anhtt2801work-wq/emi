/**
 * EMI WindOps Console — Strategic Case Study 2026–2028 (105 MW → 377 MW · 6,610 tỷ VNĐ)
 * Interactive sections rendered inside #tab-capstone:
 * A. 4-Problem Issue Tree (clickable diagnostic cards)
 * B. Multi-SPV Governance & PMO 12-Month Critical Path Tracker (from pipeline_2026)
 * C. 272 MW Post-FIT + BESS + 80% Debt Financial Stress-Test Simulator
 * D. 3-Pillar Transformation & Responsible AI Solution Explorer
 * E. 5-Minute Interview Pitch Script & 10 Tough Q&As Accordion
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
        tag: 'Vấn đề 01 · Tổ chức & Dữ liệu',
        cls: 'f1',
        title: 'Quản trị & Dữ liệu phân mảnh đa SPV khi tăng tốc ×3,6 lần',
        evidence: 'Hệ sinh thái gồm EMI (~935 tỷ), NH1 (663 tỷ), NH2 (~749 tỷ) và SPV mới lập 14/05/2026: Nhơn Hòa Thịnh Vượng (340 tỷ); đang tuyển đồng thời Kế toán dự án, Dự toán & GĐ Nhân sự.',
        impact: 'Dễ lệch số hợp nhất, sai đơn vị kWh→MWh (+187,94% trong mô phỏng), trùng bản ghi giữa kế toán – O&M – Ban QLDA.',
        action: 'Chuẩn hóa Master Data 377 MW, áp cổng 7-Rule Data Quality & bộ biểu mẫu BM-TRANS-01..04.',
      },
      {
        tag: 'Vấn đề 02 · Pháp lý & Tiến độ',
        cls: 'f2',
        title: 'Lằn ranh đỏ 12 tháng (04/2027) & Kiểm soát CAPEX ~6.610 tỷ',
        evidence: 'QĐ UBND Gia Lai (04/2026) nêu rõ: sau 12 tháng không triển khai đúng tiến độ có thể bị xem xét thu hồi dự án; cấm chuyển nhượng/đổi sở hữu khi chưa được chấp thuận.',
        impact: 'GPMB gần 275 ha ĐMT (Ia Le), đấu nối & đàm phán PPA dồn cục; trễ COD 6 tháng làm đội lãi vay & mất hàng trăm tỷ dòng tiền.',
        action: 'Vận hành bảng theo dõi PMO Critical Path hàng tuần & báo cáo chênh lệch dự toán EPC (Budget vs. Actual).',
      },
      {
        tag: 'Vấn đề 03 · Thương mại & Tài chính',
        cls: 'warn',
        title: 'Bài toán Hậu FIT, Cạnh tranh lưới >5.500 MW & Đòn bẩy nợ 80%',
        evidence: 'Gia Lai quy hoạch 110 dự án nguồn (5.501 MW). Nhơn Hòa 4 (1.678 tỷ) góp vốn 20% (335,6 tỷ), vay 80% (~1.342 tỷ). Các dự án 2026–2028 không còn giá FIT ưu đãi.',
        impact: 'Giá hậu FIT thấp + cắt giảm lưới mùa gió đỉnh (14,34% mô phỏng) + lãi suất cao dễ kéo DSCR dưới 1,10x.',
        action: 'Tối ưu Cash-Cow 105 MW FIT, thí điểm BESS tại Nhơn Hòa 1A & đánh giá DPPA theo NĐ 57/2025 & 243/2026.',
      },
      {
        tag: 'Vấn đề 04 · AI & An ninh Mạng',
        cls: 'f3',
        title: 'Rủi ro ứng dụng AI thiếu kiểm chứng & Ranh giới OT/SCADA',
        evidence: 'Ban Tái cơ cấu & Chuyển đổi AI vừa hình thành; nhu cầu tăng năng suất báo cáo cao nhưng tuyệt đối phải tuân thủ bảo mật dữ liệu nội bộ & hệ thống OT.',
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
          <p><strong>Bằng chứng công khai:</strong> ${esc(it.evidence)}</p>
          <p style="margin-bottom:8px;"><strong>Hệ quả kinh doanh:</strong> ${esc(it.impact)}</p>
        </div>
        <div class="finding-metric"><span style="color:var(--accent);">Hướng giải (TRANS-06):</span> ${esc(it.action)}</div>
      </article>
    `
    ).join('');
  }

  // B. Multi-SPV & PMO 12-Month Critical Path Tracker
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
              <td class="mono">${esc(p.target_groundbreaking)} → ${esc(p.target_cod)}<br/><span class="pill critical" style="margin-top:3px;">Hạn 12T: ${esc(p.revoc_deadline)}</span></td>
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
          <div class="kpi-sub">${delayMo === 0 ? 'Đúng tiến độ T02–T08/2028' : `Trễ ${delayMo} tháng (hụt EBITDA + lãi thi công)`}</div>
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
          ['PMO 12-Month Critical Path', 'Theo dõi chuỗi phụ thuộc GPMB 275 ha → FS → Đấu nối → PPA → Đóng tài chính để không vi phạm mốc 04/2027 của UBND Gia Lai.'],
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
          ['UC4 · PMO Meeting Minutes & RACI', 'Chuyển ghi chú họp thô sang Action Items chuẩn BM-TRANS-03 kèm vai trò RACI và cảnh báo mốc hạn 12 tháng.'],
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

  // E. 5-Minute Interview Pitch & 10 Hard Q&As Accordion
  function initPitchAndQa() {
    const pitchEl = document.getElementById('pitchTimeline');
    const qaEl = document.getElementById('hardQaList');
    if (pitchEl) {
      const beats = [
        ['0:00 – 1:00', 'Bối cảnh 3,6× của EMI', 'Trình bày thông tin công khai 04–05/2026 (105 MW → 377 MW, ~6.610 tỷ CAPEX, SPV Thịnh Vượng) để chứng minh hiểu rõ lý do EMI lập Ban Tái cơ cấu & Chuyển đổi AI.'],
        ['1:00 – 2:30', 'Live Demo Thực chiến', 'Bật Tour 60s: mở Power Curve NH2-T09, chạy Live Auditor bắt 7 lỗi trên 14 dòng bẩn và chạy SQL Q7 hợp nhất 377 MW ngay trên trình duyệt.'],
        ['2:30 – 4:00', 'Case Study & Stress-Test', 'Kéo thanh trượt 272 MW (giá Hậu FIT, lãi suất 11%, cắt giảm 18%, trễ COD 6 tháng) chỉ ra điểm gãy DSCR và vai trò của BESS/DPPA.'],
        ['4:00 – 5:00', 'Chốt Cam kết TRANS-06', 'Khẳng định kỷ luật bảo mật Zero-SCADA (Mục 3 JD), tinh thần làm thật từ việc nhỏ (Excel/SQL/SOP) và để lại công cụ dùng được ngay.'],
      ];
      pitchEl.innerHTML = beats
        .map(([time, title, desc]) => `
          <div class="flow-step">
            <div class="step-idx">${esc(time)}</div>
            <h4>${esc(title)}</h4>
            <p>${esc(desc)}</p>
          </div>
        `)
        .join('');
    }

    if (qaEl) {
      const QAS = [
        ['1. Làm sao em biết EMI vừa mở rộng 272 MW và lập SPV mới?', 'Em chỉ sử dụng nguồn báo chí kinh tế & văn bản công khai (emi.com.vn, Báo Đầu Tư, VnEconomy, VietnamPlus, Vietstock, QĐ UBND Gia Lai 04–05/2026) có ghi rõ ngày tra cứu 30/12/2026. Em tuyệt đối không tiếp cận hay suy đoán dữ liệu mật nội bộ.'],
        ['2. Với vị trí thực tập sinh, em đóng góp thực tế gì cho bài toán 6.610 tỷ?', 'Em không làm thay quyết định tài chính của lãnh đạo mà giải đúng phần nền tảng trong JD: chuẩn hóa biểu mẫu PMO/dự toán (BM-TRANS-01..04), kiểm định dữ liệu mẫu tránh sai số +187,94%, theo dõi mốc hạn 12 tháng và xây AI co-pilot kiểm chứng chéo bằng SQL/Excel.'],
        ['3. Nếu cắt giảm lưới Gia Lai chạm 18% thì thứ tự ưu tiên giải pháp là gì?', 'Ngắn hạn: nâng Availability NH2-T09/NH1-T07 về ≥97% và dời bảo trì sang T04–T06 (chi phí gần 0). Trung hạn: tối ưu vận hành thí điểm BESS ở Nhơn Hòa 1A. Dài hạn: nghiên cứu DPPA theo NĐ 57/2025 & 243/2026 cho giai đoạn hậu FIT.'],
        ['4. Vì sao cần tách SPV CTCP NLG Nhơn Hòa Thịnh Vượng cho Nhơn Hòa 4?', 'Trong tài trợ dự án (Project Finance), tách SPV giúp cô lập rủi ro nợ vay 80% (~1.342 tỷ), minh bạch tỷ lệ vốn góp (EMI 25%, NH1 35%, NH2 35%) và đáp ứng điều kiện thế chấp tài sản độc lập của ngân hàng.'],
        ['5. Làm sao bảo đảm AI không bịa số khi tóm tắt báo cáo EPC/vận hành?', 'Theo nguyên tắc Deterministic First, AI Second: luôn chạy Python/SQL/Excel để tính ra con số gốc (Ground Truth) trước, sau đó mới dùng AI để viết diễn giải/nháp và ghi nhật ký kiểm chứng chéo vào BM-TRANS-02.'],
        ['6. Điểm khác biệt lớn nhất giữa dữ liệu mô phỏng và dữ liệu thật của EMI là gì?', 'Các giả định tỷ giá (25.000), FIT (8,5 / 8,38 US¢), lãi suất (9%), kỳ hạn vay (12 năm) và phân bố ngày/gió đều được gắn nhãn Simulated. Khi vào làm thật, chỉ cần thay file đầu vào được cấp quyền và hợp đồng PPA/term-sheet thật là bộ khung kiểm toán & SQL chạy lại ngay.'],
        ['7. Mốc 12 tháng (04/2027) của UBND Gia Lai rủi ro nhất ở mắt xích nào?', 'Rủi ro nằm ở hiệu ứng domino pháp lý: thẩm định FS → GPMB 275 ha (đặc biệt ĐMT Nhơn Hòa 2: 135 ha) → thỏa thuận đấu nối → PPA → đóng tài chính 80%. PMO Tracker cần đánh dấu đỏ ngay khi bất kỳ mắt xích nào trễ >2 tuần.'],
        ['8. Gió và ĐMT áp mái/đất của EMI bù trừ cho nhau thế nào?', 'Mùa khô T02–T05 tại Tây Nguyên gió suy yếu (CF gió Q2 tụt ~17–21%) nhưng bức xạ GHI đạt đỉnh (CF ĐMT ~19–21%), giúp ổn định dòng tiền năm. Tuy nhiên phải theo dõi chỉ số PR mùa khô để xử lý bụi bẩn tấm pin kịp thời.'],
        ['9. Nếu nhận file Excel nội bộ để làm sạch, quy tắc bảo mật đầu tiên em áp dụng là gì?', 'Kiểm tra phạm vi phân quyền (không đụng SCADA/PII, không dùng tài khoản chung), lưu vết thay đổi qua Data_Audit_Log (không ghi đè file gốc) và ẩn danh hóa tuyệt đối trước khi đưa vào công cụ AI được công ty cho phép.'],
        ['10. Đầu ra hữu hình em để lại sau kỳ thực tập là gì?', 'Gồm 4 bàn giao dùng lại được ngay: quy trình SOP-TRANS-01, workbook Excel 4 biểu mẫu chuẩn TRANS-06, pipeline Python 7-Rule + bộ truy vấn SQL đối chiếu, và báo cáo kiểm chứng các thử nghiệm AI kèm đề xuất mở rộng.'],
      ];
      qaEl.innerHTML = QAS.map(
        ([q, a], idx) => `
        <details class="qa-item" ${idx === 0 ? 'open' : ''}>
          <summary class="qa-q">${esc(q)}</summary>
          <div class="qa-a">${esc(a)}</div>
        </details>
      `
      ).join('');
    }
  }

  window.EMI_CASE_377 = {
    initAll() {
      initIssueTree();
      initPmoTracker();
      initPipelineSimulator();
      initPillars();
      initPitchAndQa();
    },
  };
})();

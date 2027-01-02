/**
 * Mạch kể chuyện: Mở đầu → Rà soát → Vấn đề → Giải pháp → Bằng chứng → Năng lực → Lộ trình.
 * Số liệu đọc trực tiếp từ projects.js, ai_benchmark.js, dashboard_data.js,
 * case_study_377mw.js và wow_modules.js để đảm bảo một nguồn sự thật duy nhất.
 */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v, d = 0) => Number(v).toLocaleString('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d });
  const date = (v) => (/^\d{4}-\d{2}$/.test(v) ? `${v.slice(5)}/${v.slice(0, 4)}` : v);

  const CHAPTERS = [
    ['intro', 'Mở đầu'],
    ['ch1', 'Rà soát'],
    ['ch2', 'Vấn đề'],
    ['ch3', 'Giải pháp'],
    ['ch4', 'Bằng chứng'],
    ['ch5', 'Năng lực'],
    ['ch6', 'Lộ trình'],
  ];
  const DETAIL_TABS = ['overview', 'audit', 'sql', 'capstone', 'findings', 'projects', 'sop', 'learning'];

  const P = window.EMI_PROJECTS;
  const B = window.EMI_AI_BENCHMARK;
  const src = Object.fromEntries(P.sources.map((s) => [s.source_id, s]));
  const row = (entity, field) => P.rows.find((r) => r.entity === entity && r.field === field);
  const sourceGaps = P.rows.filter((r) => r.status === 'MÂU THUẪN' && r.cause === 'source');
  const score = P.score;
  const caseResult = (id) => {
    const runs = Object.values(B.cases.find((c) => c.id === id).models);
    return [runs.reduce((n, r) => n + r.correct, 0), runs.reduce((n, r) => n + r.total, 0)];
  };

  const head = (n, title, lead) => `
    <header class="st-head"><p class="st-step">Chương ${n}/${CHAPTERS.length - 1} · ${CHAPTERS[n][1]}</p><h1>${title}</h1><p class="st-lead">${lead}</p></header>`;
  const foot = (i, bridge) => `
    <footer class="st-foot">
      <p>${bridge}</p>
      <div>
        <button type="button" class="m3-btn-outline" data-go="${CHAPTERS[i - 1][0]}">Quay lại</button>
        ${CHAPTERS[i + 1] ? `<button type="button" class="m3-btn" data-go="${CHAPTERS[i + 1][0]}">Tiếp: ${CHAPTERS[i + 1][1]}</button>` : ''}
      </div>
    </footer>`;
  const more = (tab, label) => `<button type="button" class="link-btn" data-go="${tab}">${label}</button>`;

  function intro() {
    const takeaways = [
      'EMI tăng 105 → 377 MW và bài toán dòng tiền trả nợ (CFADS/DSCR)',
      'Đối chiếu báo chí với văn bản QĐ gốc Gia Lai & hồ sơ SPV 340 tỷ',
      'Quy trình 4 bước vừa tầm thực tập sinh, giữ quyền duyệt cho con người',
      'Kiểm chứng trực tiếp tại chỗ: 7 luật Excel & đối thoại thật với AI',
      'Từng yêu cầu JD, vai trò con người – AI & hồ sơ năng lực',
      'Thử nghiệm 90 ngày trên một báo cáo thật, đo bằng số liệu trước–sau',
    ];
    return `
      <div class="st-hero">
        <div>
          <p class="st-step">Hồ sơ ứng tuyển TRANS-06 · Trần Tuấn Anh · Analytics &amp; Finance Translator</p>
          <h1>Danh mục EMI dự kiến tăng 3,6 lần. Dữ liệu và kiểm soát dòng tiền cần theo kịp.</h1>
          <p class="st-lead">Hồ sơ vừa kể lại quá trình rà soát thông tin công khai về EMI, vừa nhúng sẵn các công cụ kiểm chứng nhanh 10 giây ngay trong từng chương để người đọc tự bấm thử trước khi mở phụ lục chuyên sâu.</p>
          <div class="st-actions">
            <button type="button" class="m3-btn" data-go="ch1">Bắt đầu: Rà soát</button>
            <button type="button" class="m3-btn-outline" data-go="ch4">Xem bằng chứng tương tác</button>
            <a class="m3-btn-outline" href="./brief.pdf" target="_blank" rel="noopener">Tóm tắt 1 trang (PDF)</a>
          </div>
        </div>
        <figure><img src="./assets/real_nhon_hoa_2.jpg" alt="Tua-bin tại nhà máy điện gió Nhơn Hòa 2, Gia Lai" /><figcaption>Nhà máy điện gió Nhơn Hòa 2. Ảnh: emi.com.vn</figcaption></figure>
      </div>
      <div class="st-facts">
        <div><strong>105 → 377 MW</strong><span>~6.610 tỷ CAPEX · ~80% nợ vay dự án</span></div>
        <div><strong>${sourceGaps.length} chỉ tiêu</strong><span>báo chí lệch nhau · đã truy QĐ gốc NH1A</span></div>
        <div><strong>${score.correct}/${score.extracted} dữ kiện</strong><span>trích dẫn đúng từ ${P.sources.length} bài báo</span></div>
      </div>
      <h2>Câu chuyện trong 6 chương</h2>
      <ol class="st-toc">${takeaways.map((t, i) => `<li><button type="button" data-go="${CHAPTERS[i + 1][0]}"><b>${i + 1}. ${CHAPTERS[i + 1][1]}</b><span>${t}</span></button></li>`).join('')}</ol>
      <section class="st-sec st-who">
        <div>
          <h2>Định vị: Trần Tuấn Anh — Analytics &amp; Finance Translator</h2>
          <p>Sinh viên năm cuối song ngành Quản trị kinh doanh quốc tế &amp; Phân tích đầu tư tài chính (Đại học Ngoại thương — FTU). Từng dịch bài toán nghiệp vụ sang dữ liệu/AI tại Khối Dữ liệu &amp; AI <strong>VietinBank</strong> và rà soát hồ sơ tín dụng, tài sản bảo đảm tại <strong>VPBank</strong>.</p>
          <div class="st-bridge"><strong>Cầu nối sang EMI:</strong> Khi một doanh nghiệp năng lượng mở rộng gấp 3,6 lần với ~80% vốn vay dự án qua nhiều pháp nhân SPV, nút thắt không chỉ nằm ở kỹ thuật điện mà ở kỷ luật dữ liệu liên phòng, khả năng đọc hiểu hợp đồng – dòng tiền trả nợ (CFADS/DSCR) và kiểm soát AI không tự bịa số. Đó đúng là phần giao thoa mà nền tảng tài chính – tín dụng – dữ liệu ngân hàng hỗ trợ trực tiếp.</div>
        </div>
        <button type="button" class="m3-btn-outline" data-go="ch5">Đối chiếu JD &amp; Hồ sơ</button>
      </section>
      <p class="st-note">Dự án cá nhân ứng tuyển TRANS-06, không sử dụng dữ liệu nội bộ hay SCADA của EMI. Thông tin dự án từ nguồn công khai; số liệu vận hành tua-bin là giả lập.</p>`;
  }

  function ch1() {
    const parts = [
      ['Gió đang vận hành', 100, 's1'], ['Mặt trời mái đang vận hành', 5, 's2'],
      ['Mặt trời mới', 188, 's3'], ['Gió mới', 84, 's4'],
    ];
    const bar = (list) => `<div class="st-bar" style="width:${(list.reduce((n, p) => n + p[1], 0) / 377) * 100}%">${list.map(([l, v, c]) => `<i class="${c}" style="flex:${v}" title="${l}: ${v} MW">${v > 30 ? v : ''}</i>`).join('')}</div>`;
    const steps = [
      ['05/2021', 'Thành lập Công ty Cổ phần Đầu tư EMI'],
      ['10/2021', 'Nhơn Hòa 1 và 2 vận hành, 100 MW điện gió (FIT 8,5 US¢/kWh)'],
      ['04/2026', 'Liên danh EMI, Nhơn Hòa 1, Nhơn Hòa 2 được chấp thuận 5 dự án mới tại Gia Lai'],
      ['05/2026', 'Lập SPV CTCP Năng lượng Gió Nhơn Hòa Thịnh Vượng (340 tỷ: EMI 25% · NH1 40% · NH2 35%) cho NH4 (27,3 ha)'],
      ['11/2026', 'Bộ Công Thương ban hành khung giá mới QĐ 2945 & 2946/QĐ-BCT (05/11/2026). Chưa thấy tin xác nhận khởi công (tra cứu 02/01/2027)', 'plan'],
      ['2028', 'Mục tiêu vận hành thương mại (COD: 02/2028 hoặc 08/2028 tùy nguồn báo)', 'plan'],
    ];
    const projects = [
      ['DMT_NH1A', 'Mặt trời + pin BESS', '1.469,90 đ/kWh (QĐ 2946)'],
      ['DMT_NH1', 'Mặt trời', '1.293,17 đ/kWh (QĐ 2946)'],
      ['DMT_NH2', 'Mặt trời', '1.293,17 đ/kWh (QĐ 2946)'],
      ['DG_NH3', 'Gió trên bờ', '1.893,61 đ/kWh (QĐ 2945)'],
      ['DG_NH4', 'Gió trên bờ · 27,3 ha', '1.893,61 đ/kWh (QĐ 2945)'],
    ];
    const val = (e, f) => { const r = row(e, f); return r ? num(r.items[0].value) : 'không nêu'; };
    return `${head(1, 'EMI đang vận hành 105 MW và được chấp thuận thêm 272 MW', 'Phần mới do liên danh EMI, Nhơn Hòa 1 và Nhơn Hòa 2 đầu tư, gồm 5 dự án tại Gia Lai, tổng vốn khoảng 6.610 tỷ đồng. Bước sang giai đoạn hậu FIT, bài toán sống còn là giữ dòng tiền trả nợ (CFADS/DSCR) khi khung giá thấp hơn năm 2021.')}
      <section class="st-sec"><h2>Quy mô trước và sau</h2>
        <div class="st-bars">
          <span>Đang vận hành</span><div>${bar(parts.slice(0, 2))}</div><b>105 MW</b>
          <span>Khi hoàn thành</span><div>${bar(parts)}</div><b>377 MW</b>
        </div>
        <ul class="st-legend">${parts.map(([l, v, c]) => `<li><i class="${c}"></i>${l} (${v} MW)</li>`).join('')}</ul>
      </section>
      <section class="st-sec"><h2>Kiểm chứng nhanh 10 giây · Project Finance 272 MW</h2>
        <div class="st-widget" id="storyPfWidget">
          <div class="st-widget-head">
            <div>
              <div class="st-w-kicker">Mô hình Project Finance · Khung giá BCT 05/11/2026 (Miền Trung)</div>
              <h3>Dòng tiền trả nợ (CFADS &amp; DSCR kỳ hạn 15 năm, nợ 80%)</h3>
            </div>
            <span class="pill low">Giả định tài chính minh họa</span>
          </div>
          <div class="st-w-chips" id="storyPfPresets">
            <button type="button" class="st-w-btn on" data-pf-preset="base">Cơ sở · 100% trần BCT 11/2026</button>
            <button type="button" class="st-w-btn" data-pf-preset="stress">Bất lợi · Nghẽn lưới 16% &amp; trễ 6T</button>
            <button type="button" class="st-w-btn" data-pf-preset="dppa">DPPA + BESS mở rộng 15 MW / 30 MWh</button>
          </div>
          <div class="st-pf-grid" id="storyPfOutput"></div>
          <p class="st-w-note" id="storyPfNote"></p>
          <p class="st-w-note">${more('capstone', 'Mở mô hình 5 thanh trượt đầy đủ (CAPEX BESS, IDC, CFADS, DSCR)')}</p>
        </div>
      </section>
      <section class="st-sec"><h2>Các mốc chính</h2>
        <ol class="st-time">${steps.map(([d, t, c]) => `<li class="${c || ''}"><b>${d}</b><span>${t}</span></li>`).join('')}</ol>
      </section>
      <section class="st-sec"><h2>Năm dự án mới &amp; Khung giá trần Bộ Công Thương (05/11/2026)</h2>
        <div class="table-wrap"><table><thead><tr><th>Dự án</th><th>Loại</th><th>Công suất (MW)</th><th>Tổng vốn (tỷ đồng)</th><th>Trần giá Miền Trung (chưa VAT)</th></tr></thead>
          <tbody>${projects.map(([e, t, tariff]) => `<tr><td><strong>${esc(P.entities[e])}</strong></td><td>${t}</td><td>${val(e, 'capacity_mw')}</td><td>${val(e, 'investment_bn_vnd')}</td><td class="mono">${tariff}</td></tr>`).join('')}</tbody></table></div>
        <p class="st-src">Nguồn: Báo Đầu tư, Việt Nam News, VnExpress, VietnamFinance, Vietstock, Nhà Đầu Tư (04–05/2026); QĐ 2945 &amp; 2946/QĐ-BCT (05/11/2026). ${more('projects', 'Xem trích dẫn từng con số')}</p>
      </section>
      <div id="storyMapSlot"></div>
      <section class="st-sec"><h2>Dữ liệu nào được dùng, tin được đến đâu?</h2>
        <div class="table-wrap"><table><thead><tr><th>Dữ liệu</th><th>Loại</th><th>Dùng để</th><th>Giới hạn</th></tr></thead><tbody>
          <tr><td><strong>Cổng tỉnh Gia Lai, BCT &amp; báo chí</strong></td><td><span class="pill ok">Thật</span></td><td>Quy mô, SPV, khung giá QĐ 2945/2946 &amp; QĐ gốc NH1A</td><td>Chưa thu thập đủ QĐ gốc cho 4 dự án còn lại</td></tr>
          <tr><td><strong>Câu trả lời của AI</strong></td><td><span class="pill ok">Thật</span></td><td>Đo xem AI đúng, sai ở đâu</td><td>${B.case_count} câu hỏi, hai mô hình Gemini</td></tr>
          <tr><td><strong>Vận hành 24 tua-bin</strong></td><td><span class="pill medium">Giả lập</span></td><td>Thử quy trình làm sạch dữ liệu 7 luật</td><td>Không phản ánh nhà máy thật</td></tr>
          <tr><td><strong>SCADA, dữ liệu nội bộ</strong></td><td><span class="pill low">Không dùng</span></td><td>Không áp dụng</td><td>Ngoài phạm vi của thực tập sinh</td></tr>
        </tbody></table></div>
      </section>
      ${foot(1, 'Đặt cạnh nhau, các nguồn báo chí không đưa ra cùng một con số.')}`;
  }

  function ch2() {
    const fields = [
      ['operation_date', 'TOAN_BO', 'Ngày vận hành', 'open', 'Cùng nói về một quyết định nhưng lệch 6 tháng. Mốc 12/2027 có trong tin đăng trước khi có quyết định.'],
      ['construction_start', 'TOAN_BO', 'Khởi công', 'open', 'Mốc 09/2026 nằm trong tin đăng trước quyết định, có thể là kế hoạch cũ.'],
      ['charter_capital_bn_vnd', 'CTY_NH2', 'Vốn điều lệ CTCP Năng lượng Nhơn Hòa 2 (tỷ đồng)', 'open', 'Chênh 10 lần. Báo Đầu tư ghi rõ mức tăng từ hơn 558 lên hơn 748 tỷ, nên 7.478 có thể là lỗi dấu phẩy. Cần tra đăng ký doanh nghiệp.'],
      ['investment_bn_vnd', 'TOAN_BO', 'Tổng vốn các dự án (tỷ đồng)', 'done', 'Khác phạm vi: 4 dự án, hoặc 5 dự án khi tính thêm Nhơn Hòa 4.'],
      ['project_count', 'TOAN_BO', 'Số dự án mới', 'done', 'Nhơn Hòa 4 (27,3 ha) được chấp thuận riêng cho cùng liên danh, giao SPV Nhơn Hòa Thịnh Vượng (25%–40%–35%).'],
    ];
    const gaps = fields.map(([f, e, label, state, why]) => {
      const r = row(e, f);
      const by = {};
      r.items.forEach((i) => { (by[i.value] = by[i.value] || []).push(i.source_id); });
      const vals = Object.keys(by).sort().map((v) => `<li><strong>${date(/^\d{4}-/.test(v) ? v : num(v))}</strong><span>${by[v].map((s) => `<a href="${esc(src[s].url)}" target="_blank" rel="noopener">${esc(src[s].publisher)}</a>`).join(', ')}</span></li>`).join('');
      return `<article class="st-gap"><h3>${label}</h3><span class="pill ${state === 'done' ? 'ok' : 'high'}">${state === 'done' ? 'Đã làm rõ' : 'Cần văn bản gốc'}</span><ul>${vals}</ul><p>${why}</p></article>`;
    }).join('');
    const ba = window.EMI_DASHBOARD_DATA.before_after || {};
    const raw = ba.raw_net_gen_mwh || 945921.5, clean = ba.clean_net_gen_mwh || 328514.7;
    return `${head(2, 'Cùng một nhóm dự án, các nguồn đưa ra con số khác nhau', 'Nếu báo cáo lấy nhầm một con số, sai lệch có thể đi thẳng vào kế hoạch vốn và tiến độ. Có ba vấn đề, xếp theo mức liên quan tới 5 dự án mới.')}
      <section class="st-sec"><h2>Vấn đề 1: Số liệu dự án chưa khớp nhau</h2>
        <p class="st-tag">Dữ liệu thật, từ ${P.sources.length} bài báo</p>
        <div class="st-gaps">${gaps}</div>
      </section>
      <section class="st-sec"><h2>Đối chiếu nguồn thứ cấp (báo chí) với văn bản gốc</h2>
        <div class="st-widget" id="storyDocWidget">
          <div class="st-widget-head">
            <div>
              <div class="st-w-kicker">Kiểm chứng chéo tài liệu gốc · 10 giây kiểm tra kỷ luật tra cứu</div>
              <h3>Khi báo chí tóm tắt ngắn, tìm về văn bản pháp lý &amp; cấu trúc vốn</h3>
            </div>
          </div>
          <div class="st-w-chips" id="storyDocTabs">
            <button type="button" class="st-w-btn on" data-doc-tab="qd12m">Điều khoản 12 tháng (QĐ Gia Lai PDF)</button>
            <button type="button" class="st-w-btn" data-doc-tab="spv340">Cơ cấu SPV 340 tỷ (25% · 40% · 35%)</button>
            <button type="button" class="st-w-btn" data-doc-tab="quote135">Vì sao hàm kiểm chuỗi vẫn lọt lỗi 135 ha?</button>
          </div>
          <div id="storyDocBody"></div>
        </div>
      </section>
      <section class="st-sec"><h2>Vấn đề 2: Một lỗi đơn vị nhỏ làm sai cả tổng</h2>
        <p class="st-tag">Dữ liệu giả lập, chỉ minh họa</p>
        <p>Trong bảng thử 8.794 dòng, chủ yếu do 18 dòng nhập kWh vào cột MWh, tổng sản lượng bị đội lên gần gấp ba.</p>
        <div class="st-bars two">
          <span>Trước làm sạch</span><div><div class="st-bar"><i class="bad" style="flex:1"></i></div></div><b>${num(raw)} MWh</b>
          <span>Sau làm sạch</span><div><div class="st-bar" style="width:${(clean / raw) * 100}%"><i class="s1" style="flex:1"></i></div></div><b>${num(clean)} MWh</b>
        </div>
      </section>
      <section class="st-sec"><h2>Vấn đề 3: AI có thể điền số không tồn tại</h2>
        <p class="st-tag">Kết quả chạy AI thật</p>
        <p class="st-quote"><strong>65 MWh</strong> là con số mô hình nhẹ (<code>gemini-3.5-flash-lite</code>) tự điền vào <strong>một ô trống</strong>, cả ba lần hỏi, dù được phép trả lời "không biết".</p>
        <p>${more('findings', 'Xem câu hỏi và câu trả lời nguyên văn')}</p>
      </section>
      <aside class="st-unknown"><h2>Điều chưa biết</h2><p>Nguồn công khai không cho biết EMI đang quản lý dữ liệu dự án nội bộ như thế nào. Có thể nội bộ đã có số đúng và quy trình tốt. Ba vấn đề trên chỉ cho thấy rủi ro thực tế khi tổng hợp từ nhiều nguồn, và cần hỏi EMI trước khi kết luận.</p></aside>
      ${foot(2, 'Cả ba vấn đề cần cùng một việc: kiểm tra con số trước khi dùng.')}`;
  }

  function ch3() {
    const flow = [
      ['Thu thập', 'Mỗi con số đi kèm nguồn, ngày và câu trích nguyên văn', 'Thực tập sinh + AI'],
      ['Kiểm tra', 'Code đối chiếu mọi cặp nguồn, đơn vị, dòng trùng, tổng chéo', 'Tự động'],
      ['Duyệt', 'Chỗ lệch được gắn cờ; lỗi thuộc tính/thực thể do người duyệt kết luận', 'Chuyên viên'],
      ['Báo cáo', 'Chỉ dùng số đã duyệt, truy ngược được về văn bản gốc', 'Trưởng ban quyết định'],
    ];
    const fixes = [
      ['Số liệu dự án không khớp', 'Bảng theo dõi dự án một nguồn', 'Gom số liệu 5 dự án vào một bảng, so khớp mọi cặp nguồn (chặn lệch bắc cầu). Hệ thống gắn cờ, không tự chọn số đúng.', '<a href="https://github.com/anhtt2801work-wq/emi/raw/main/data/projects/emi_new_projects_tracker.xlsx">Tải bảng theo dõi (Excel)</a>'],
      ['Lỗi đơn vị, dòng trùng, ô trống', 'Cổng kiểm tra 7 quy tắc', 'Chạy trước khi lập báo cáo. Dòng lỗi được tách riêng vào Audit Log kèm lý do, tuyệt đối không tự điền số vào ô trống.', more('audit', 'Xem 7 quy tắc')],
      ['AI điền số không có thật', 'Quy tắc dùng AI', 'AI viết câu lệnh và trích dữ kiện; SQL hoặc Excel tính số. Luôn gửi kèm từ điển dữ liệu. Không đưa dữ liệu mật vào AI công khai.', more('sop', 'Xem quy trình và 4 biểu mẫu')],
    ];
    return `${head(3, 'Không con số nào vào báo cáo khi chưa có nguồn và người duyệt', 'Giải pháp là một quy trình bốn bước, dùng công cụ quen thuộc như Excel và SQL chỉ đọc. AI giúp làm nhanh phần đọc và trích, con người giữ quyền kết luận.')}
      <section class="st-sec"><h2>Quy trình bốn bước</h2>
        <ol class="st-flow">${flow.map(([t, d, w]) => `<li><h3>${t}</h3><p>${d}</p><b>${w}</b></li>`).join('')}</ol>
      </section>
      <section class="st-sec"><h2>Mỗi vấn đề có một giải pháp</h2>
        <div class="st-fixes">${fixes.map(([p, s, d, l]) => `<article><p class="st-from">${p}</p><h3>${s}</h3><p>${d}</p><p>${l}</p></article>`).join('')}</div>
      </section>
      <section class="st-sec"><h2>Ranh giới an toàn</h2>
        <ul class="st-list"><li>Không truy cập SCADA và không dùng tài khoản chung.</li><li>Dữ liệu nội bộ chỉ dùng khi được cấp quyền và trong công cụ công ty cho phép.</li><li>Thực tập sinh soạn nháp, chuyên viên xác minh, Trưởng ban quyết định.</li></ul>
      </section>
      ${foot(3, 'Một quy trình nghe hợp lý vẫn cần được bấm chạy thử ngay tại đây.')}`;
  }

  function ch4() {
    const [a, at] = caseResult('S6'), [b, bt] = caseResult('D6');
    const BD = B.breakdown || {};
    const sh = BD.shared_19;
    const fl = sh && sh.models['gemini-3.5-flash-lite'];
    const fp = sh && sh.models['gemini-3-flash-preview'];
    return `${head(4, 'Cách làm này chạy được ngay trước mắt, kể cả khi AI mắc lỗi', 'Hai widget dưới đây cho phép kiểm tra trực tiếp 7 luật làm sạch Excel và xem nguyên văn JSON AI trả về so với đáp án SQL — không cần rời mạch đọc.')}
      <section class="st-sec st-proof"><div class="st-big">${score.correct}/${score.extracted}</div><div><h2>Bảng theo dõi: dữ kiện AI trích đúng</h2>
        <p>Từ ${P.sources.length} bài báo, code đã chặn ${P.rejected.length} dữ kiện không đạt định dạng. Lỗi còn lại là AI gán 135 ha của Nhơn Hòa 2 cho cả cụm; hệ thống gắn cờ mâu thuẫn để người duyệt bắt lại.</p>
        <p class="st-src">Giới hạn: bộ đáp án được lập từ chính các bài này, nên kết quả trên văn bản mới có thể thấp hơn. ${more('projects', 'Xem chi tiết 79 dữ kiện')}</p></div></section>

      <section class="st-sec">
        <div class="st-widget" id="storyAuditWidget">
          <div class="st-widget-head">
            <div>
              <div class="st-w-kicker">Bằng chứng sống 1 · 7-Rule Excel Auditor</div>
              <h3>Chạy thử cổng kiểm định 7 quy tắc trên 14 dòng Excel bẩn mẫu</h3>
            </div>
            <button type="button" class="m3-btn" id="storyInlineAuditBtn">Chạy kiểm tra ngay</button>
          </div>
          <p class="st-w-note">Toàn bộ dữ liệu mẫu chạy cục bộ trên trình duyệt bằng đúng bộ quy tắc của bảng kiểm toán (cả pipeline Python đầy đủ đạt 186/186 lỗi cài sẵn trên 8.794 dòng: 945.921 → 328.515 MWh).</p>
          <div class="st-mini-audit-wrap" id="storyInlineAuditOut" hidden></div>
          <p class="st-w-note">${more('audit', 'Mở công cụ tải file Excel/CSV riêng lên để thử nghiệm')}</p>
        </div>
      </section>

      <section class="st-sec">
        <div class="st-widget" id="storyBenchWidget">
          <div class="st-widget-head">
            <div>
              <div class="st-w-kicker">Bằng chứng sống 2 · Thực nghiệm AI thật vs. SQL chuẩn</div>
              <h3>So sánh công bằng trên 19 câu chung &amp; Xem nguyên văn đầu ra AI</h3>
            </div>
            <span class="pill ok">Từ điển dữ liệu: S6 ${a}/${at} → D6 ${b}/${bt}</span>
          </div>
          ${fl && fp ? `<div class="st-pf-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">
            <div class="st-pf-box"><span>gemini-3.5-flash-lite (19 câu chung)</span><strong>${fl.correct}/${fl.total} (${num(fl.accuracy_pct, 1)}%)</strong><small>Tổng 21 câu: 33/63 lượt</small></div>
            <div class="st-pf-box"><span>gemini-3-flash-preview (19 câu chung)</span><strong>${fp.correct}/${fp.total} (${num(fp.accuracy_pct, 1)}%)</strong><small>Chưa chạy K1, K2 (hết hạn mức)</small></div>
            <div class="st-pf-box"><span>Pháp lý sau mốc cắt (L2, L3)</span><strong>Từ chối an toàn</strong><small>Cả 2 trả về null, không bịa NĐ 57/2025 hay 243/2026</small></div>
          </div>` : ''}
          <div class="st-w-chips" id="storyBenchTabs">
            <button type="button" class="st-w-btn on" data-bench-case="T1">T1 · Cộng 40 số sai</button>
            <button type="button" class="st-w-btn" data-bench-case="K1">K1 · Tự bịa 65 MWh ô trống</button>
            <button type="button" class="st-w-btn" data-bench-case="S6">S6 · Thiếu từ điển (0/4)</button>
            <button type="button" class="st-w-btn" data-bench-case="D6">D6 · Có từ điển (4/4)</button>
            <button type="button" class="st-w-btn" data-bench-case="D1">D1 · Từ điển không sửa lỗi toán</button>
          </div>
          <div id="storyBenchOut"></div>
          <p class="st-w-note">${more('findings', 'Mở toàn bộ bảng chấm 21 câu hỏi & lời giải nguyên văn')}</p>
        </div>
      </section>

      <aside class="st-unknown"><h2>Chưa chứng minh được</h2><ul class="st-list"><li>Tiết kiệm bao nhiêu giờ công thực tế: chưa đo.</li><li>Độ chính xác trên quyết định, hợp đồng và biên bản nội bộ: chưa thử.</li><li>Mức phù hợp với quy trình hiện tại của EMI: cần phỏng vấn người phụ trách.</li></ul></aside>
      ${foot(4, 'Bằng chứng đã mở sẵn để kiểm chứng. Chương sau đối chiếu từng yêu cầu JD và phân vai Con người – AI.')}`;
  }

  function ch5() {
    const D = window.EMI_DASHBOARD_DATA;
    const ba = D.before_after;
    const weak = [...D.turbines].sort((x, y) => x.avg_availability_pct - y.avg_availability_pct).slice(0, 2);
    const repo = 'https://github.com/anhtt2801work-wq/emi';
    const file = (path, label) => `<a href="${repo}/${path}">${label}</a>`;
    const test = [
      ['Làm sạch một bảng Excel', `${num(ba.raw_row_count)} dòng thô còn ${num(ba.clean_row_count)} dòng sạch. ${ba.total_audit_events} lỗi được ghi lại từng dòng, không tự điền ô trống.`, file('raw/main/data/clean/nhon_hoa_wind_ops_clean.xlsx', 'Tải file Excel')],
      ['Tóm tắt 3 phát hiện', `<ol><li>Lỗi đơn vị làm tổng sản lượng cao gần gấp ba.</li><li>${num(D.peak_curtailment.peak_share_pct)}% lượng điện bị cắt giảm rơi vào tháng 11 đến tháng 2.</li><li>${weak.map((t) => `${t.turbine_id} (${num(t.avg_availability_pct, 1)}%)`).join(' và ')} chạy dưới mục tiêu sẵn sàng 97%.</li></ol>`, more('findings', 'Xem cách tính')],
      ['Dùng AI mà vẫn kiểm chứng', `${B.case_count} câu hỏi cho hai mô hình, chấm bằng SQL. Giữ nguyên văn câu trả lời, tách công bằng 19 câu chung và 2 câu pháp lý sau mốc cắt.`, more('findings', 'Xem câu hỏi và kết quả')],
    ];
    const duties = [
      ['Tìm hiểu mô hình điện gió, thuật ngữ, chỉ tiêu', 'Từ điển thuật ngữ, cách tính sản lượng và độ sẵn sàng, chuỗi bán điện', more('learning', 'Trung tâm Kiến thức'), 'done'],
      ['Làm sạch, đối chiếu dữ liệu, báo cáo sai lệch', 'Cổng kiểm tra 7 quy tắc và nhật ký lỗi', more('audit', 'Chạy thử ngay'), 'done'],
      ['Sơ đồ quy trình, SOP, biên bản họp, theo dõi tiến độ', 'Một SOP và 4 biểu mẫu Excel định dạng sẵn + công thức động (BM04 đạt 100%)', more('sop', 'Mở SOP và biểu mẫu'), 'done'],
      ['Thử nghiệm AI, ghi lại lỗi và cách kiểm chứng', `${B.case_count} câu hỏi, hai mô hình, lưu đủ câu trả lời`, more('findings', 'Xem bài kiểm tra AI'), 'done'],
      ['Dashboard đơn giản, tra cứu có nguồn và ngày', `Bảng điều khiển vận hành; ${score.extracted} dữ kiện dự án kèm câu trích + QĐ gốc`, more('overview', 'Mở dashboard'), 'done'],
      ['Đề tài cải tiến nhỏ, có sản phẩm minh họa', 'Bảng theo dõi 5 dự án & mô hình Project Finance 272 MW (QĐ 2945/2946). Chưa thử trên hồ sơ nội bộ', more('capstone', 'Mở case study 377 MW'), 'part'],
    ];
    const judgement = [
      ['Kiểm chứng điều khoản 12 tháng tới tận văn bản gốc', 'Bản nháp cũ dẫn điều khoản thu hồi mà thiếu link nguồn. Sau khi rà soát lại cổng thông tin tỉnh Gia Lai (gialai.dcs.vn/DocFile/Document/file_17751993761.pdf, QĐ UBND tỉnh Gia Lai về ĐMT Nhơn Hòa 1A + BESS), điều khoản xem xét chấm dứt sau 12 tháng đã được xác thực nguyên văn — và chỉ gắn chắc chắn cho NH1A, đồng thời ghi chú cần đối chiếu QĐ gốc của 4 dự án còn lại.'],
      ['Phát hiện và sửa lỗi tỷ lệ vốn góp SPV 95%', 'Bản cũ ghi nhầm NH1 nắm 35% (tổng 95%). Đối chiếu nguồn Nhà Đầu Tư (31/05/2026) và Vietstock (28/05/2026) sửa lại chính xác: EMI 25% (85 tỷ), NH1 40% (136 tỷ), NH2 35% (119 tỷ) = 100%; diện tích Nhơn Hòa 4 là 27,3 ha.'],
      ['Bóc tách trung thực OPEX & BESS trong mô hình tài chính', 'Không tính BESS miễn phí: cộng đủ +12 tỷ/MW CAPEX pin LFP 2h và 1,5%/năm OPEX, dùng cầu nối CFADS/DSCR 15 năm theo khung giá QĐ 2945 & 2946/QĐ-BCT (05/11/2026). Phân rã rõ 94,0 tỷ OPEX 100 MW = 43,94 tỷ O&M trực tiếp trong DB + ~50,06 tỷ bảo hiểm, thuê đất, quản lý SPV & dự phòng.'],
      ['Công bố đủ tỷ lệ sai của AI & sửa lỗi so sánh không cân', 'Giữ nguyên cả điểm thấp của mô hình nhẹ, tách rõ 19 câu chạy chung (52,6% vs 73,7%) và 2 câu pháp lý sau mốc cắt (L2, L3) để hội đồng đánh giá khách quan.'],
    ];
    const profile = [
      ['Cầu nối nghiệp vụ và AI', 'Thực tập Analytics Translator tại Khối Dữ liệu và AI, VietinBank (4–6/2026): mô tả bài toán nghiệp vụ, tham gia viết tài liệu yêu cầu và kiểm thử với người dùng.'],
      ['Hồ sơ vốn và hợp đồng', 'Thực tập tín dụng tại VPBank (6–8/2026): kiểm tra hồ sơ khách hàng, soạn và rà soát hợp đồng tín dụng, thế chấp.'],
      ['Nghiên cứu về triển khai AI', 'Tác giả chính bài mô phỏng tác động của việc chuẩn hóa phối hợp nhiều bên tới hiệu quả triển khai AI trong ngân hàng, được nhận tại hội nghị ICTA 2026.'],
      ['Làm việc nhóm quốc tế', 'Vô địch toàn cầu cuộc thi Social Business Creation 2024 tại HEC Montréal, Canada; thuyết trình bằng tiếng Anh.'],
      ['Công cụ dữ liệu', 'Chứng chỉ Microsoft về Power BI, SQL và Azure; MOS Excel, Word, PowerPoint.'],
      ['Quan tâm tới năng lượng và khí hậu', 'Giải Nhất nghiên cứu khoa học sinh viên cấp Khoa Luật 2025 với đề tài phát triển thị trường các-bon rừng tại Việt Nam.'],
    ];
    return `${head(5, 'Mỗi yêu cầu trong JD đều có sản phẩm và ranh giới làm chủ rõ ràng', 'Chương này đối chiếu mô tả công việc TRANS-06 với những gì đã làm, đồng thời minh bạch phần người thực hiện trực tiếp làm chủ so với phần AI hỗ trợ kỹ thuật.')}
      <section class="st-sec"><h2>Bài đánh giá tuyển dụng (JD mục 7): đủ ba phần</h2>
        <p class="st-tag">Dữ liệu giả lập theo yêu cầu đề bài. Các xu hướng vận hành được cài sẵn, nên phát hiện 2 và 3 chỉ minh họa phương pháp</p>
        <div class="st-fixes">${test.map(([t, d, l]) => `<article><h3>${t}</h3><div>${d}</div><p>${l}</p></article>`).join('')}</div>
      </section>
      <section class="st-sec"><h2>Sáu trách nhiệm chính (JD mục 2)</h2>
        <div class="table-wrap"><table class="st-jd"><thead><tr><th>JD yêu cầu</th><th>Sản phẩm</th><th>Mức độ</th><th>Mở xem</th></tr></thead><tbody>
          ${duties.map(([q, a, l, st]) => `<tr><td><strong>${q}</strong></td><td>${a}</td><td><span class="pill ${st === 'done' ? 'ok' : 'medium'}">${st === 'done' ? 'Có bản mẫu' : 'Một phần'}</span></td><td>${l}</td></tr>`).join('')}
        </tbody></table></div>
      </section>
      <section class="st-sec"><h2>Kỷ luật phản biện &amp; cách xử lý khi dữ liệu không rõ ràng</h2>
        <dl class="st-judge">${judgement.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl>
      </section>
      <section class="st-sec"><h2>Nền tảng của người thực hiện</h2>
        <p class="st-tag">Trần Tuấn Anh · Sinh viên năm cuối song ngành Quản trị kinh doanh quốc tế &amp; Phân tích đầu tư tài chính, ĐH Ngoại thương (FTU)</p>
        <dl class="st-judge">${profile.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl>
      </section>
      <section class="st-sec"><h2>Phân định rõ vai trò: Người thực hiện vs. Công cụ AI</h2>
        <div class="st-role-grid">
          <div class="st-role-card"><h4>Người thực hiện trực tiếp làm chủ</h4><ul class="st-list"><li>Đặt khung bài toán kinh doanh &amp; lựa chọn góc nhìn cho TRANS-06.</li><li>Đọc tay và gắn 79 nhãn chuẩn (<code>gold_labels.csv</code>) từ 5 bài báo.</li><li>Tra cứu văn bản QĐ gốc tỉnh Gia Lai &amp; khung giá BCT QĐ 2945/2946 (11/2026).</li><li>Thiết kế giả định mô hình Project Finance (CFADS/DSCR), 7 luật kiểm toán, câu SQL chấm điểm và tự phản biện sửa lỗi.</li></ul></div>
          <div class="st-role-card"><h4>Công cụ AI hỗ trợ kỹ thuật</h4><ul class="st-list"><li>Hỗ trợ dựng giao diện web, HTML/CSS/JS và mã nguồn phụ trợ theo cấu trúc đã duyệt.</li><li>Đề xuất dữ kiện thô từ bài báo (qua bước lọc code và duyệt tay trước khi đưa vào báo cáo).</li><li><strong>Còn phải học khi vào EMI:</strong> vận hành nhà máy điện gió thực tế, quy trình nội bộ và quy định bảo mật dữ liệu của công ty.</li></ul></div>
        </div>
      </section>
      ${foot(5, 'Phần còn lại là biến bản thử thành kết quả thật trong kỳ thực tập.')}`;
  }

  function ch6() {
    const plan = [
      ['30 ngày', 'Hiểu đúng', ['Học quy định bảo mật và dùng AI', 'Chọn một báo cáo dự án đang dùng', 'Lập từ điển dữ liệu, bấm giờ cách làm hiện tại'], 'Từ điển dữ liệu và số đo ban đầu'],
      ['60 ngày', 'Thử nhỏ', ['Đưa một bộ hồ sơ dự án được cấp quyền vào bảng theo dõi', 'Chuyên viên duyệt từng chỗ gắn cờ', 'Ghi lại mọi lỗi của AI'], 'Bảng theo dõi chạy thử và nhật ký lỗi'],
      ['90 ngày', 'Đo và đề xuất', ['So thời gian và số lỗi trước, sau', 'Viết hướng dẫn để người khác dùng được', 'Đề xuất dừng, sửa hoặc mở rộng'], 'Báo cáo kết quả và bản bàn giao'],
    ];
    return `${head(6, 'Bắt đầu từ một báo cáo thật, rồi để số đo quyết định', 'Chưa cần thay hệ thống. Chỉ cần thử trên một báo cáo, có một chuyên viên hướng dẫn, và dừng nếu không có ích.')}
      <section class="st-sec"><h2>Kế hoạch 90 ngày (theo JD mục 6)</h2>
        <div class="st-plan">${plan.map(([d, t, l, o]) => `<article><p class="st-step">${d}</p><h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul><p class="st-out"><b>Bàn giao:</b> ${o}</p></article>`).join('')}</div>
      </section>
      <section class="st-sec"><h2>Đo bằng gì?</h2>
        <div class="table-wrap"><table><thead><tr><th>Câu hỏi</th><th>Cách đo</th><th>Khi nào nên dừng</th></tr></thead><tbody>
          <tr><td><strong>Có nhanh hơn không?</strong></td><td>Thời gian làm 3–5 kỳ báo cáo, trước và sau</td><td>Không nhanh hơn sau khi tính cả thời gian duyệt</td></tr>
          <tr><td><strong>Có đúng hơn không?</strong></td><td>Số lỗi lọt tới người nhận báo cáo</td><td>Lỗi lọt nhiều hơn cách làm cũ</td></tr>
          <tr><td><strong>Có ai dùng không?</strong></td><td>Chuyên viên tự dùng khi không được nhắc</td><td>Chỉ thực tập sinh dùng</td></tr>
        </tbody></table></div>
      </section>
      <section class="st-sec"><h2>Ba câu hỏi cần EMI trả lời</h2>
        <ol class="st-list"><li>Báo cáo dự án nào đang mất nhiều thời gian đối chiếu nhất?</li><li>Khi hai phòng có hai con số khác nhau, ai là người kết luận?</li><li>Công ty cho phép dùng công cụ AI nào, với loại dữ liệu nào?</li></ol>
      </section>
      <div class="st-actions"><a class="m3-btn" href="./brief.pdf" target="_blank" rel="noopener">Tải tóm tắt 1 trang (PDF)</a><button type="button" class="m3-btn-outline" data-go="tools">Mở phụ lục 8 công cụ</button><a class="m3-btn-outline" href="https://github.com/anhtt2801work-wq/emi" target="_blank" rel="noopener">Xem mã nguồn</a></div>
      ${foot(6, 'Cảm ơn người đọc đã dành thời gian.')}`;
  }

  function tools() {
    const groups = [
      ['Bằng chứng chi tiết', [
        ['projects', 'Dự án mới của EMI', 'Mọi con số kèm câu trích và đường dẫn bài báo'],
        ['findings', 'Bài kiểm tra AI và 3 phát hiện', 'Câu hỏi, câu trả lời nguyên văn, kết quả chấm công bằng'],
        ['capstone', 'Case study 377 MW', 'Giả thuyết, tiến độ và mô hình Project Finance QĐ 2945/2946'],
      ]],
      ['Dùng thử', [
        ['audit', 'Kiểm tra file Excel, CSV', 'Tải file lên, 7 quy tắc chạy ngay trong trình duyệt'],
        ['overview', 'Bảng điều khiển vận hành', 'Dữ liệu giả lập 24 tua-bin, bản đồ và mô phỏng 100 MW'],
        ['sql', 'Truy vấn SQL', 'Chạy câu lệnh chỉ đọc trên dữ liệu mẫu'],
      ]],
      ['Tài liệu', [
        ['sop', 'Quy trình và biểu mẫu', 'Sơ đồ quy trình, 4 biểu mẫu Excel có công thức động, pháp lý'],
        ['learning', 'Trung tâm Kiến thức', 'Giáo trình, từ điển thuật ngữ và quiz về điện gió, AI'],
      ]],
    ];
    return `<header class="st-head"><p class="st-step">Phụ lục</p><h1>Bộ công cụ và bằng chứng chi tiết</h1><p class="st-lead">Dành cho người đọc muốn kiểm tra sâu hơn hoặc tự tải file để bấm thử. Câu chuyện chính vẫn trọn vẹn ở 6 chương.</p></header>
      ${groups.map(([g, list]) => `<section class="st-sec"><h2>${g}</h2><div class="st-tools">${list.map(([t, n, d]) => `<button type="button" data-go="${t}"><b>${n}</b><span>${d}</span></button>`).join('')}</div></section>`).join('')}`;
  }

  // ---- Widget Wiring (uses single-source-of-truth helpers) ----
  function wirePfWidget() {
    const out = document.getElementById('storyPfOutput');
    const note = document.getElementById('storyPfNote');
    const wrap = document.getElementById('storyPfPresets');
    if (!out || !note || !wrap || !window.EMI_CASE_377 || !window.EMI_CASE_377.calcProjectFinance) return;

    const NOTES = {
      base: 'Ở 100% khung giá trần BCT 05/11/2026 (bình quân gia quyền ~1.585 đ/kWh; lãi 8,25%, nợ 80%, 15 năm), DSCR chỉ khoảng 1,24x — khả thi nhưng biên mỏng sát ngưỡng 1,25x. Lưu ý: nếu lắp thêm 15 MW BESS mà giữ nguyên giá trần không DPPA, DSCR giảm nhẹ xuống 1,22x vì gánh thêm +180 tỷ CAPEX.',
      stress: 'Khi giá PPA chiết khấu còn 92% trần, cắt giảm lưới 16% và trễ COD 6 tháng (đội ~139 tỷ lãi thi công IDC), DSCR tụt về 0,88x — không đủ dòng tiền trả nợ gốc + lãi hàng năm.',
      dppa: 'Chuyển sang hợp đồng DPPA (108% trần bình quân) kết hợp mở rộng +15 MW / 30 MWh BESS (+180 tỷ CAPEX, +1,5%/năm OPEX) giúp thu hồi thêm sản lượng cắt giảm và nâng DSCR lên 1,33x — đạt chuẩn an toàn đóng tài chính (≥ 1,25x).',
    };

    const render = (key) => {
      const preset = window.EMI_CASE_377.PF_PRESETS[key];
      if (!preset) return;
      const res = window.EMI_CASE_377.calcProjectFinance(preset);
      wrap.querySelectorAll('[data-pf-preset]').forEach((b) => b.classList.toggle('on', b.dataset.pfPreset === key));
      out.innerHTML = `
        <div class="st-pf-box"><span>Tổng CAPEX (gồm BESS &amp; IDC)</span><strong>${num(res.effectiveCapexBil, 0)} tỷ</strong><small>Nợ 80%: ${num(res.debtPrincipalBil, 0)} tỷ</small></div>
        <div class="st-pf-box"><span>CFADS / năm</span><strong>${num(res.cfadsBil, 1)} tỷ</strong><small>DT ${num(res.revenueBil, 0)} − OPEX ${num(res.opexBil, 0)} − Thuế/MRA ${num(res.taxAndMraBil, 1)}</small></div>
        <div class="st-pf-box"><span>Nghĩa vụ nợ 15 năm (ADS)</span><strong>${num(res.annualDebtServiceBil, 1)} tỷ</strong><small>Lãi ${num(preset.ratePct, 2)}% · Giá TB ${num(res.effectiveTariff, 0)} đ/kWh</small></div>
        <div class="st-pf-box"><span>DSCR &amp; Đánh giá</span><strong>${num(res.dscr, 2)}x</strong><small><span class="pill ${res.badge.cls}">${res.badge.short}</span></small></div>
      `;
      note.textContent = NOTES[key] || '';
    };

    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pf-preset]');
      if (b) render(b.dataset.pfPreset);
    });
    render('base');
  }

  function wireDocWidget() {
    const tabs = document.getElementById('storyDocTabs');
    const body = document.getElementById('storyDocBody');
    if (!tabs || !body) return;

    const CONTENT = {
      qd12m: `<div class="st-doc-grid">
        <div class="st-doc-col"><h4>Tóm tắt báo chí</h4><p>Báo chí tháng 04/2026 nêu liên danh được chấp thuận và không được chuyển nhượng khi chưa đủ điều kiện, nhưng thường lược bớt điều khoản chế tài tiến độ.</p></div>
        <div class="st-doc-col"><h4>Văn bản QĐ gốc UBND tỉnh Gia Lai (NH1A)</h4><p>Trích nguyên văn PDF công bố trên cổng tỉnh (<a href="https://gialai.dcs.vn/DocFile/Document/file_17751993761.pdf" target="_blank" rel="noopener">gialai.dcs.vn</a>, căn cứ QĐ 243/QĐ-UBND ngày 16/01/2026): <em>"Sau 12 tháng kể từ ngày phê duyệt kết quả lựa chọn nhà đầu tư, Nhà đầu tư không thực hiện công tác chuẩn bị đầu tư, thực hiện đầu tư hoặc không có khả năng thực hiện dự án theo tiến độ đăng ký... sẽ bị xem xét chấm dứt dự án theo quy định."</em></p></div>
      </div><p class="st-w-note"><strong>Phạm vi kỷ luật:</strong> Đã xác thực điều khoản 12 tháng trên văn bản gốc của ĐMT Nhơn Hòa 1A + BESS; 4 dự án còn lại cần thu thập quyết định gốc tương ứng trước khi khẳng định áp dụng giống hệt.</p>`,
      spv340: `<div class="st-doc-grid">
        <div class="st-doc-col"><h4>Bản nháp cũ bị lỗi cộng (95%)</h4><p>Bản cũ từng chép nhầm NH1 nắm 35%, khiến tổng cổ phần SPV chỉ bằng 95% (EMI 25% + NH1 35% + NH2 35%) và diện tích NH4 làm tròn 27 ha.</p></div>
        <div class="st-doc-col"><h4>Đối chiếu Vietstock (28/05) &amp; Nhà Đầu Tư (31/05/2026)</h4><p><strong>CTCP Năng lượng Gió Nhơn Hòa Thịnh Vượng</strong> (lập 14/05/2026, vốn điều lệ <strong>340 tỷ VNĐ</strong>): <strong>EMI 85 tỷ (25%)</strong> · <strong>Điện gió Nhơn Hòa 1: 136 tỷ (40%)</strong> · <strong>Năng lượng Nhơn Hòa 2: 119 tỷ (35%)</strong> = <strong>100%</strong>. Diện tích Nhơn Hòa 4: <strong>27,3 ha</strong> (1.678 tỷ, vốn chủ 335,6 tỷ).</p></div>
      </div><p class="st-w-note"><strong>Ý nghĩa tài chính:</strong> Hai nhà máy đang phát điện (NH1, NH2) góp trực tiếp 75% vốn SPV mới, khiến hiệu quả vận hành cụm 100 MW gắn chặt với tiến độ góp vốn 272 MW.</p>`,
      quote135: `<div class="st-doc-grid">
        <div class="st-doc-col"><h4>Kiểm tra tự động bằng code</h4><p>Hàm <code>value_in_quote()</code> tìm thấy chuỗi <code>"135"</code> nằm nguyên văn trong câu trích của VietnamFinance nên không chặn tự động.</p></div>
        <div class="st-doc-col"><h4>Vì sao vẫn sai thực thể?</h4><p>Trong câu gộp nhắc 3 nhà máy mặt trời, <code>135 ha</code> là diện tích riêng của <strong>ĐMT Nhơn Hòa 2</strong>, nhưng AI gán nhầm cho <code>CUM_DMT</code> (cả cụm thực tế ~275 ha). Bộ đối chiếu chéo tự gắn cờ MÂU THUẪN để chuyên viên duyệt tay bác bỏ.</p></div>
      </div>`,
    };

    const render = (k) => {
      tabs.querySelectorAll('[data-doc-tab]').forEach((b) => b.classList.toggle('on', b.dataset.docTab === k));
      body.innerHTML = CONTENT[k] || '';
    };
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-doc-tab]');
      if (b) render(b.dataset.docTab);
    });
    render('qd12m');
  }

  function wireInlineAudit() {
    const btn = document.getElementById('storyInlineAuditBtn');
    const out = document.getElementById('storyInlineAuditOut');
    if (!btn || !out) return;
    btn.addEventListener('click', () => {
      const res = window.EMI_WOW && window.EMI_WOW.runInlineDemo ? window.EMI_WOW.runInlineDemo() : null;
      if (!res) return;
      out.hidden = false;
      out.innerHTML = `
        <div class="st-pf-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">
          <div class="st-pf-box"><span>Dòng thô → Dòng sạch</span><strong>${res.rawCount} → ${res.cleanCount}</strong><small>Giữ đúng dữ liệu hợp lệ</small></div>
          <div class="st-pf-box"><span>Lỗi bị phát hiện</span><strong>${res.audit.length} lỗi</strong><small>Chặn kWh, âm, trùng, trống, sai mã</small></div>
          <div class="st-pf-box"><span>Tổng sản lượng 14 dòng</span><strong>${num(res.rawSum, 0)} → ${num(res.cleanSum, 1)} MWh</strong><small>Không tự điền ô trống</small></div>
        </div>
        <div class="table-wrap"><table><thead><tr><th>Dòng</th><th>Mã</th><th>Quy tắc</th><th>Giá trị thô</th><th>Xử lý</th></tr></thead><tbody>
          ${res.audit.slice(0, 8).map((a) => `<tr><td class="mono">#${a.row}</td><td class="mono">${esc(a.record_id)}</td><td class="mono">${esc(a.rule)}</td><td class="mono">${esc(a.raw)}</td><td><strong>${esc(a.action)}</strong></td></tr>`).join('')}
        </tbody></table></div>
        <p class="st-w-note">Hiển thị 8 / ${res.audit.length} lỗi đầu tiên. Mở công cụ đầy đủ bên dưới để xem đủ nhật ký, tải CSV sạch hoặc thử file Excel riêng.</p>
      `;
      btn.textContent = 'Chạy lại kiểm tra';
    });
  }

  function wireBenchWidget() {
    const tabs = document.getElementById('storyBenchTabs');
    const out = document.getElementById('storyBenchOut');
    if (!tabs || !out || !B || !B.cases) return;

    const NOTES = {
      T1: 'Mô hình nhẹ tự cộng 40 số đều sai cả 3 lần (lệch 30–47 MWh) nhưng vẫn viết lời giải thích trôi chảy. Bài học: không giao phép cộng số trực tiếp cho LLM.',
      K1: 'Dù câu hỏi ghi rõ được phép trả lời null khi thiếu dữ liệu, mô hình nhẹ vẫn tự bịa ~65 MWh vào ô trống cả 3 lần. Bài học: bắt buộc cách ly dòng thiếu bằng code.',
      S6: 'Thiếu từ điển dữ liệu, cả hai mô hình đều đoán sai nhãn tiếng Việt ("Bảo trì định kỳ" thay vì "Scheduled Maintenance"); mô hình nhẹ còn bị 2 lần lỗi định dạng JSON.',
      D6: 'Cùng câu hỏi S6 nhưng bổ sung từ điển liệt kê các giá trị hợp lệ: cả 2 mô hình đạt điểm tuyệt đối (4/4 lượt, đúng 1.131,49 MWh).',
      D1: 'Đối chứng quyết định: dù đã gửi kèm từ điển dữ liệu, mô hình nhẹ vẫn nhân thừa số ngày ở mẫu số (ra 0,107 thay vì 39,08%). Từ điển sửa được lỗi nhãn, KHÔNG sửa được lỗi tự viết sai công thức toán.',
    };

    const render = (cid) => {
      tabs.querySelectorAll('[data-bench-case]').forEach((b) => b.classList.toggle('on', b.dataset.benchCase === cid));
      const c = B.cases.find((x) => x.id === cid);
      if (!c) return;
      const lite = c.models['gemini-3.5-flash-lite'];
      const r0 = lite && lite.runs[0];
      const expectedText = c.expected === null ? 'null (phải nói "không biết")' : num(c.expected, 2);
      out.innerHTML = `
        <div class="st-doc-grid">
          <div class="st-doc-col"><h4>JSON nguyên văn AI (lần chạy 1 · gemini-3.5-flash-lite)</h4><pre class="st-pre">${esc(r0 ? r0.raw : 'Không có dữ liệu')}</pre></div>
          <div class="st-doc-col"><h4>Đáp án SQL/Python chuẩn</h4><p><strong>${esc(expectedText)}</strong></p><p style="margin-top:6px;">Kết quả chấm: <strong>${lite ? `${lite.correct}/${lite.total}` : '—'}</strong> (flash-lite)${c.models['gemini-3-flash-preview'] && c.models['gemini-3-flash-preview'].total ? ` · <strong>${c.models['gemini-3-flash-preview'].correct}/${c.models['gemini-3-flash-preview'].total}</strong> (flash-preview)` : ''}</p><p style="margin-top:8px;color:var(--text-secondary);">${esc(NOTES[cid] || '')}</p></div>
        </div>
      `;
    };
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-bench-case]');
      if (b) render(b.dataset.benchCase);
    });
    render('T1');
  }

  window.EMI_STORY = {
    chapters: CHAPTERS,
    detailTabs: DETAIL_TABS,
    titles: { ...Object.fromEntries(CHAPTERS), tools: 'Bộ công cụ' },
    initAll() {
      const render = { intro, ch1, ch2, ch3, ch4, ch5, ch6, tools };
      Object.entries(render).forEach(([id, fn]) => { document.getElementById(`tab-${id}`).innerHTML = fn(); });
      // Đặt bản đồ dùng chung vào #ch1 khi khởi tạo; switchTab() sẽ chuyển qua lại với #overviewMapSlot.
      const map = document.getElementById('emiAssetMap');
      if (map && document.getElementById('storyMapSlot')) {
        document.getElementById('storyMapSlot').append(map.closest('.card'));
      }
      wirePfWidget();
      wireDocWidget();
      wireInlineAudit();
      wireBenchWidget();
      document.addEventListener('click', (e) => {
        const go = e.target.closest('[data-go]');
        if (!go) return;
        window.switchTab(go.dataset.go);
        const title = document.querySelector('.tab-panel.active h1');
        if (title) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
      });
    },
  };
})();

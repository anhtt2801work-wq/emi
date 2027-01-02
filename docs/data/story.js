/**
 * Mạch kể chuyện: Mở đầu → Rà soát → Vấn đề → Giải pháp → Bằng chứng → Lộ trình.
 * Số liệu đọc từ projects.js, ai_benchmark.js và dashboard_data.js để luôn khớp với các tab chi tiết.
 */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v, d = 0) => Number(v).toLocaleString('vi-VN', { maximumFractionDigits: d });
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
      'EMI có 105 MW đang vận hành và 272 MW dự án mới',
      'Số liệu về các dự án mới chưa khớp nhau',
      'Mỗi con số có nguồn, được kiểm tra và có người duyệt',
      'Đã thử trên báo chí công khai và dữ liệu giả lập',
      'Từng yêu cầu trong JD được đối chiếu với sản phẩm đã làm',
      'Bắt đầu từ một báo cáo thật, đo kết quả sau 90 ngày',
    ];
    return `
      <div class="st-hero">
        <div>
          <p class="st-step">Bài làm ứng tuyển TRANS-06 · Trần Tuấn Anh</p>
          <h1>Danh mục EMI dự kiến tăng 3,6 lần. Dữ liệu dự án cần theo kịp.</h1>
          <p class="st-lead">Bài làm rà soát thông tin công khai về EMI, chỉ ra chỗ số liệu chưa khớp, rồi thử một cách kiểm tra có AI hỗ trợ và con người duyệt.</p>
          <div class="st-actions">
            <button type="button" class="m3-btn" data-go="ch1">Bắt đầu: Rà soát</button>
            <button type="button" class="m3-btn-outline" data-go="ch5">Xem năng lực theo JD</button>
            <a class="m3-btn-outline" href="./brief.pdf">Tóm tắt 1 trang (PDF)</a>
          </div>
        </div>
        <figure><img src="./assets/real_nhon_hoa_2.jpg" alt="Tua-bin tại nhà máy điện gió Nhơn Hòa 2, Gia Lai" /><figcaption>Nhà máy điện gió Nhơn Hòa 2. Ảnh: emi.com.vn</figcaption></figure>
      </div>
      <div class="st-facts">
        <div><strong>105 → 377 MW</strong><span>nếu cả 5 dự án mới hoàn thành</span></div>
        <div><strong>${sourceGaps.length} chỉ tiêu</strong><span>được các báo nêu khác nhau</span></div>
        <div><strong>${score.correct}/${score.extracted} dữ kiện</strong><span>AI trích đúng từ ${P.sources.length} bài báo</span></div>
      </div>
      <h2>Câu chuyện trong 6 chương</h2>
      <ol class="st-toc">${takeaways.map((t, i) => `<li><button type="button" data-go="${CHAPTERS[i + 1][0]}"><b>${i + 1}. ${CHAPTERS[i + 1][1]}</b><span>${t}</span></button></li>`).join('')}</ol>
      <section class="st-sec st-who"><div><h2>Người thực hiện: Trần Tuấn Anh</h2>
        <p>Sinh viên năm cuối song ngành Quản trị kinh doanh quốc tế và Phân tích đầu tư tài chính, Đại học Ngoại thương. Từng làm cầu nối giữa nghiệp vụ và đội AI tại Khối Dữ liệu và AI, VietinBank.</p></div>
        <button type="button" class="m3-btn-outline" data-go="ch5">Xem hồ sơ và đối chiếu JD</button></section>
      <p class="st-note">Đây là dự án cá nhân, không phải sản phẩm của EMI. Mã nguồn được viết với sự hỗ trợ của AI.</p>`;
  }

  function ch1() {
    const parts = [
      ['Gió đang vận hành', 100, 's1'], ['Mặt trời mái đang vận hành', 5, 's2'],
      ['Mặt trời mới', 188, 's3'], ['Gió mới', 84, 's4'],
    ];
    const bar = (list) => `<div class="st-bar" style="width:${(list.reduce((n, p) => n + p[1], 0) / 377) * 100}%">${list.map(([l, v, c]) => `<i class="${c}" style="flex:${v}" title="${l}: ${v} MW">${v > 30 ? v : ''}</i>`).join('')}</div>`;
    const steps = [
      ['05/2021', 'Thành lập Công ty Cổ phần Đầu tư EMI'],
      ['10/2021', 'Nhơn Hòa 1 và 2 vận hành, 100 MW điện gió'],
      ['04/2026', 'Liên danh EMI, Nhơn Hòa 1, Nhơn Hòa 2 được chấp thuận làm nhà đầu tư các dự án mới'],
      ['05/2026', 'Lập công ty dự án Nhơn Hòa Thịnh Vượng cho Điện gió Nhơn Hòa 4'],
      ['11/2026', 'Khởi công theo kế hoạch. Chưa tìm thấy tin xác nhận (tra cứu 31/12/2026)', 'plan'],
      ['2028', 'Vận hành theo kế hoạch', 'plan'],
    ];
    const projects = [['DMT_NH1A', 'Mặt trời + pin'], ['DMT_NH1', 'Mặt trời'], ['DMT_NH2', 'Mặt trời'], ['DG_NH3', 'Gió'], ['DG_NH4', 'Gió']];
    const val = (e, f) => { const r = row(e, f); return r ? num(r.items[0].value) : 'không nêu'; };
    return `${head(1, 'EMI đang vận hành 105 MW và được chấp thuận thêm 272 MW', 'Phần mới do liên danh EMI, Nhơn Hòa 1 và Nhơn Hòa 2 đầu tư, gồm 5 dự án tại Gia Lai, tổng vốn khoảng 6.610 tỷ đồng. Mỗi dự án có hồ sơ, tiến độ và vốn vay riêng cần theo dõi.')}
      <section class="st-sec"><h2>Quy mô trước và sau</h2>
        <div class="st-bars">
          <span>Đang vận hành</span><div>${bar(parts.slice(0, 2))}</div><b>105 MW</b>
          <span>Khi hoàn thành</span><div>${bar(parts)}</div><b>377 MW</b>
        </div>
        <ul class="st-legend">${parts.map(([l, v, c]) => `<li><i class="${c}"></i>${l} (${v} MW)</li>`).join('')}</ul>
      </section>
      <section class="st-sec"><h2>Các mốc chính</h2>
        <ol class="st-time">${steps.map(([d, t, c]) => `<li class="${c || ''}"><b>${d}</b><span>${t}</span></li>`).join('')}</ol>
      </section>
      <section class="st-sec"><h2>Năm dự án mới</h2>
        <div class="table-wrap"><table><thead><tr><th>Dự án</th><th>Loại</th><th>Công suất (MW)</th><th>Tổng vốn (tỷ đồng)</th></tr></thead>
          <tbody>${projects.map(([e, t]) => `<tr><td><strong>${esc(P.entities[e])}</strong></td><td>${t}</td><td>${val(e, 'capacity_mw')}</td><td>${val(e, 'investment_bn_vnd')}</td></tr>`).join('')}</tbody></table></div>
        <p class="st-src">Nguồn: Báo Đầu tư, Việt Nam News, VnExpress, VietnamFinance, Vietstock (04–05/2026). ${more('projects', 'Xem trích dẫn từng con số')}</p>
      </section>
      <div id="storyMapSlot"></div>
      <section class="st-sec"><h2>Dữ liệu nào được dùng, tin được đến đâu?</h2>
        <div class="table-wrap"><table><thead><tr><th>Dữ liệu</th><th>Loại</th><th>Dùng để</th><th>Giới hạn</th></tr></thead><tbody>
          <tr><td><strong>Website EMI và báo chí</strong></td><td><span class="pill ok">Thật</span></td><td>Quy mô, vốn, tiến độ dự án</td><td>Chưa đối chiếu với quyết định gốc</td></tr>
          <tr><td><strong>Câu trả lời của AI</strong></td><td><span class="pill ok">Thật</span></td><td>Đo xem AI đúng, sai ở đâu</td><td>${B.case_count} câu hỏi, hai mô hình</td></tr>
          <tr><td><strong>Vận hành 24 tua-bin</strong></td><td><span class="pill medium">Giả lập</span></td><td>Thử quy trình làm sạch dữ liệu</td><td>Không phản ánh nhà máy thật</td></tr>
          <tr><td><strong>SCADA, dữ liệu nội bộ</strong></td><td><span class="pill low">Không dùng</span></td><td>Không áp dụng</td><td>Ngoài phạm vi của thực tập sinh</td></tr>
        </tbody></table></div>
      </section>
      ${foot(1, 'Đặt cạnh nhau, các nguồn này không đưa ra cùng một con số.')}`;
  }

  function ch2() {
    const fields = [
      ['operation_date', 'TOAN_BO', 'Ngày vận hành', 'open', 'Cùng nói về một quyết định nhưng lệch 6 tháng. Mốc 12/2027 có trong tin đăng trước khi có quyết định.'],
      ['construction_start', 'TOAN_BO', 'Khởi công', 'open', 'Mốc 09/2026 nằm trong tin đăng trước quyết định, có thể là kế hoạch cũ.'],
      ['charter_capital_bn_vnd', 'CTY_NH2', 'Vốn điều lệ CTCP Năng lượng Nhơn Hòa 2 (tỷ đồng)', 'open', 'Chênh 10 lần. Báo Đầu tư ghi rõ mức tăng từ hơn 558 lên hơn 748 tỷ, nên 7.478 có thể là lỗi dấu phẩy. Cần tra đăng ký doanh nghiệp.'],
      ['investment_bn_vnd', 'TOAN_BO', 'Tổng vốn các dự án (tỷ đồng)', 'done', 'Khác phạm vi: 4 dự án, hoặc 5 dự án khi tính thêm Nhơn Hòa 4.'],
      ['project_count', 'TOAN_BO', 'Số dự án mới', 'done', 'Nhơn Hòa 4 được chấp thuận riêng cho cùng liên danh, theo Vietstock.'],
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
        <p class="st-quote"><strong>65 MWh</strong> là con số một mô hình AI đưa ra cho <strong>một ô trống</strong>, cả ba lần hỏi, dù được phép trả lời "không biết".</p>
        <p>${more('findings', 'Xem câu hỏi và câu trả lời nguyên văn')}</p>
      </section>
      <aside class="st-unknown"><h2>Điều chưa biết</h2><p>Nguồn công khai không cho biết EMI đang quản lý dữ liệu dự án như thế nào. Có thể nội bộ đã có số đúng và quy trình tốt. Ba vấn đề trên chỉ cho thấy rủi ro khi tổng hợp từ nhiều nguồn, và cần hỏi EMI trước khi kết luận.</p></aside>
      ${foot(2, 'Cả ba vấn đề cần cùng một việc: kiểm tra con số trước khi dùng.')}`;
  }

  function ch3() {
    const flow = [
      ['Thu thập', 'Mỗi con số đi kèm nguồn, ngày và câu trích', 'Thực tập sinh + AI'],
      ['Kiểm tra', 'Code đối chiếu câu trích, đơn vị, dòng trùng, tổng', 'Tự động'],
      ['Duyệt', 'Chỗ lệch được gắn cờ, chuyên viên kết luận', 'Chuyên viên'],
      ['Báo cáo', 'Chỉ dùng số đã duyệt, truy ngược được nguồn', 'Trưởng ban quyết định'],
    ];
    const fixes = [
      ['Số liệu dự án không khớp', 'Bảng theo dõi dự án một nguồn', 'Gom số liệu 5 dự án vào một bảng. Chỗ lệch tự nổi lên, có cột để chuyên viên ghi kết luận. Hệ thống không tự chọn số đúng.', '<a href="https://github.com/anhtt2801work-wq/emi/raw/main/data/projects/emi_new_projects_tracker.xlsx">Tải bảng theo dõi (Excel)</a>'],
      ['Lỗi đơn vị, dòng trùng, ô trống', 'Cổng kiểm tra 7 quy tắc', 'Chạy trước khi làm báo cáo. Dòng lỗi được tách riêng và ghi lý do, không tự điền số thay thế.', more('audit', 'Xem 7 quy tắc')],
      ['AI điền số không có thật', 'Quy tắc dùng AI', 'AI viết câu lệnh và trích dữ kiện; SQL hoặc Excel tính số. Luôn gửi kèm từ điển dữ liệu. Không đưa dữ liệu mật vào AI công khai.', more('sop', 'Xem quy trình và 4 biểu mẫu')],
    ];
    return `${head(3, 'Không con số nào vào báo cáo khi chưa có nguồn và người duyệt', 'Giải pháp là một quy trình bốn bước, dùng công cụ quen thuộc như Excel. AI giúp làm nhanh phần đọc và trích, con người giữ quyền kết luận.')}
      <section class="st-sec"><h2>Quy trình bốn bước</h2>
        <ol class="st-flow">${flow.map(([t, d, w]) => `<li><h3>${t}</h3><p>${d}</p><b>${w}</b></li>`).join('')}</ol>
      </section>
      <section class="st-sec"><h2>Mỗi vấn đề có một giải pháp</h2>
        <div class="st-fixes">${fixes.map(([p, s, d, l]) => `<article><p class="st-from">${p}</p><h3>${s}</h3><p>${d}</p><p>${l}</p></article>`).join('')}</div>
      </section>
      <section class="st-sec"><h2>Ranh giới an toàn</h2>
        <ul class="st-list"><li>Không truy cập SCADA và không dùng tài khoản chung.</li><li>Dữ liệu nội bộ chỉ dùng khi được cấp quyền và trong công cụ công ty cho phép.</li><li>Thực tập sinh soạn nháp, chuyên viên xác minh, Trưởng ban quyết định.</li></ul>
      </section>
      ${foot(3, 'Một quy trình nghe hợp lý vẫn cần được chạy thử.')}`;
  }

  function ch4() {
    const [a, at] = caseResult('S6'), [b, bt] = caseResult('D6');
    const models = Object.entries(B.summary);
    return `${head(4, 'Cách làm này chạy được trên dữ liệu thử, kể cả khi AI mắc lỗi', 'Từng giải pháp đã được chạy thử, kết quả xấu cũng được giữ lại. Bước tiếp theo là thử trên dữ liệu thật của EMI.')}
      <section class="st-sec st-proof"><div class="st-big">${score.correct}/${score.extracted}</div><div><h2>Bảng theo dõi: dữ kiện AI trích đúng</h2>
        <p>Từ ${P.sources.length} bài báo, code đã chặn ${P.rejected.length} dữ kiện không đạt. Lỗi còn lại là AI gán 135 ha của một dự án cho cả cụm; hệ thống gắn cờ chỗ này để người duyệt.</p>
        <p class="st-src">Giới hạn: bộ đáp án được lập từ chính các bài này, nên kết quả trên văn bản mới có thể thấp hơn. ${more('projects', 'Xem chi tiết')}</p></div></section>
      <section class="st-sec st-proof"><div class="st-big">186</div><div><h2>Cổng kiểm tra: lỗi được tìm lại</h2>
        <p>Pipeline tìm đủ các lỗi được cài sẵn trong 8.794 dòng dữ liệu giả lập và ghi lý do cho từng lỗi.</p>
        <p class="st-src">Giới hạn: chưa thử trên lỗi ngoài thực tế. <button type="button" class="link-btn" id="storyDemoBtn">Chạy thử với 14 dòng mẫu</button></p></div></section>
      <section class="st-sec st-proof"><div class="st-big">${a}/${at} → ${b}/${bt}</div><div><h2>Quy tắc dùng AI: thêm từ điển dữ liệu</h2>
        <p>Cùng một câu hỏi về tổn thất do bảo trì, AI sai ở mọi lần khi thiếu từ điển dữ liệu và đúng ở mọi lần khi có.</p>
        <p class="st-src">Từ điển không sửa được mọi lỗi. Tính chung ${B.case_count} câu hỏi: ${models.map(([m, s]) => `${esc(m)} đúng ${s.correct}/${s.total} lượt`).join(', ')}. ${more('findings', 'Xem cả bài kiểm tra')}</p></div></section>
      <aside class="st-unknown"><h2>Chưa chứng minh được</h2><ul class="st-list"><li>Tiết kiệm bao nhiêu thời gian: chưa đo.</li><li>Độ chính xác trên quyết định, hợp đồng và biên bản nội bộ: chưa thử.</li><li>Mức phù hợp với cách làm việc hiện tại của EMI: cần hỏi.</li></ul></aside>
      ${foot(4, 'Kết quả đã có. Còn lại là câu hỏi: người làm có hợp với vị trí này không?')}`;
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
      ['Dùng AI mà vẫn kiểm chứng', `${B.case_count} câu hỏi cho hai mô hình, chấm bằng SQL. Giữ nguyên văn câu trả lời, kể cả câu sai.`, more('findings', 'Xem câu hỏi và kết quả')],
    ];
    const duties = [
      ['Tìm hiểu mô hình điện gió, thuật ngữ, chỉ tiêu', 'Từ điển thuật ngữ, cách tính sản lượng và độ sẵn sàng, chuỗi bán điện', more('learning', 'Trung tâm Kiến thức'), 'done'],
      ['Làm sạch, đối chiếu dữ liệu, báo cáo sai lệch', 'Cổng kiểm tra 7 quy tắc và nhật ký lỗi', more('audit', 'Chạy thử ngay'), 'done'],
      ['Sơ đồ quy trình, SOP, biên bản họp, theo dõi tiến độ', 'Một SOP và 4 biểu mẫu Excel, có mẫu biên bản họp', more('sop', 'Mở SOP và biểu mẫu'), 'done'],
      ['Thử nghiệm AI, ghi lại lỗi và cách kiểm chứng', `${B.case_count} câu hỏi, hai mô hình, lưu đủ câu trả lời`, more('findings', 'Xem bài kiểm tra AI'), 'done'],
      ['Dashboard đơn giản, tra cứu có nguồn và ngày', `Bảng điều khiển vận hành; ${score.extracted} dữ kiện dự án kèm câu trích`, more('overview', 'Mở dashboard'), 'done'],
      ['Đề tài cải tiến nhỏ, có sản phẩm minh họa', 'Bảng theo dõi 5 dự án mới. Chưa thử trên hồ sơ nội bộ', more('projects', 'Mở bảng theo dõi'), 'part'],
    ];
    const judgement = [
      ['Một con số không tìm lại được nguồn', 'Bỏ hẳn. Bản nháp case study từng ghi điều khoản thu hồi dự án sau 12 tháng; vì không tìm lại được nguồn, chi tiết này đã bị gỡ.'],
      ['Hai nguồn báo chí lệch nhau 10 lần', 'Nêu con số có căn cứ hơn và lý do, nhưng vẫn để chuyên viên kết luận theo văn bản gốc.'],
      ['AI trả lời sai nhiều', 'Công bố cả tỷ lệ sai, rồi đổi cách dùng: AI viết câu lệnh, SQL tính số.'],
      ['Chưa đo được thời gian tiết kiệm', 'Không đưa ra con số ước lượng. Thay vào đó là cách đo trong 90 ngày.'],
    ];
    const profile = [
      ['Cầu nối nghiệp vụ và AI', 'Thực tập Analytics Translator tại Khối Dữ liệu và AI, VietinBank (4–6/2026): mô tả bài toán nghiệp vụ, tham gia viết tài liệu yêu cầu và kiểm thử với người dùng.'],
      ['Hồ sơ vốn và hợp đồng', 'Thực tập tín dụng tại VPBank (6–8/2026): kiểm tra hồ sơ khách hàng, soạn và rà soát hợp đồng tín dụng, thế chấp.'],
      ['Nghiên cứu về triển khai AI', 'Tác giả chính bài mô phỏng tác động của việc chuẩn hóa phối hợp nhiều bên tới hiệu quả triển khai AI trong ngân hàng, được nhận tại hội nghị ICTA 2026.'],
      ['Làm việc nhóm quốc tế', 'Vô địch toàn cầu cuộc thi Social Business Creation 2024 tại HEC Montréal, Canada; thuyết trình bằng tiếng Anh.'],
      ['Công cụ dữ liệu', 'Chứng chỉ Microsoft về Power BI, SQL và Azure; MOS Excel, Word, PowerPoint.'],
      ['Quan tâm tới năng lượng và khí hậu', 'Giải Nhất nghiên cứu khoa học sinh viên cấp Khoa Luật 2025 với đề tài phát triển thị trường các-bon rừng tại Việt Nam.'],
    ];
    return `${head(5, 'Mỗi yêu cầu trong JD đều có sản phẩm để kiểm tra', 'Chương này đối chiếu mô tả công việc TRANS-06 với những gì đã làm. Mỗi dòng có đường dẫn để mở sản phẩm, và chỗ chưa làm được cũng ghi rõ.')}
      <section class="st-sec"><h2>Bài đánh giá tuyển dụng (JD mục 7): đủ ba phần</h2>
        <p class="st-tag">Dữ liệu giả lập theo yêu cầu đề bài. Các xu hướng vận hành được cài sẵn, nên phát hiện 2 và 3 chỉ minh họa phương pháp</p>
        <div class="st-fixes">${test.map(([t, d, l]) => `<article><h3>${t}</h3><div>${d}</div><p>${l}</p></article>`).join('')}</div>
      </section>
      <section class="st-sec"><h2>Sáu trách nhiệm chính (JD mục 2)</h2>
        <div class="table-wrap"><table class="st-jd"><thead><tr><th>JD yêu cầu</th><th>Sản phẩm</th><th>Mức độ</th><th>Mở xem</th></tr></thead><tbody>
          ${duties.map(([q, a, l, st]) => `<tr><td><strong>${q}</strong></td><td>${a}</td><td><span class="pill ${st === 'done' ? 'ok' : 'medium'}">${st === 'done' ? 'Có bản mẫu' : 'Một phần'}</span></td><td>${l}</td></tr>`).join('')}
        </tbody></table></div>
      </section>
      <section class="st-sec"><h2>Cách xử lý khi dữ liệu không rõ ràng</h2>
        <dl class="st-judge">${judgement.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl>
      </section>
      <section class="st-sec"><h2>Nền tảng của người thực hiện</h2>
        <p class="st-tag">Trần Tuấn Anh, sinh viên năm cuối song ngành Quản trị kinh doanh quốc tế và Phân tích đầu tư tài chính, Đại học Ngoại thương</p>
        <dl class="st-judge">${profile.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl>
      </section>
      <aside class="st-unknown"><h2>AI làm gì, người làm gì, còn phải học gì?</h2><ul class="st-list">
        <li><strong>AI hỗ trợ:</strong> viết phần lớn mã nguồn và soạn nháp nội dung, qua công cụ Claude Code.</li>
        <li><strong>Người thực hiện:</strong> chọn đề tài, người đọc và cách trình bày, rồi duyệt trước khi công bố.</li>
        <li><strong>Còn phải học:</strong> vận hành nhà máy điện gió thực tế, quy trình nội bộ và quy định bảo mật của EMI.</li></ul></aside>
      ${foot(5, 'Phần còn lại là biến bản thử thành kết quả thật trong kỳ thực tập.')}`;
  }

  function ch6() {
    const plan = [
      ['30 ngày', 'Hiểu đúng', ['Học quy định bảo mật và dùng AI', 'Chọn một báo cáo dự án đang dùng', 'Lập từ điển dữ liệu, bấm giờ cách làm hiện tại'], 'Từ điển dữ liệu và số đo ban đầu'],
      ['60 ngày', 'Thử nhỏ', ['Đưa một bộ hồ sơ dự án được cấp quyền vào bảng theo dõi', 'Chuyên viên duyệt từng chỗ gắn cờ', 'Ghi lại mọi lỗi của AI'], 'Bảng theo dõi chạy thử và nhật ký lỗi'],
      ['90 ngày', 'Đo và đề xuất', ['So thời gian và số lỗi trước, sau', 'Viết hướng dẫn để người khác dùng được', 'Đề xuất dừng, sửa hoặc mở rộng'], 'Báo cáo kết quả và bản bàn giao'],
    ];
    return `${head(6, 'Bắt đầu từ một báo cáo thật, rồi để số đo quyết định', 'Chưa cần thay hệ thống. Chỉ cần thử trên một báo cáo, có một chuyên viên hướng dẫn, và dừng nếu không có ích.')}
      <section class="st-sec"><h2>Kế hoạch 90 ngày</h2>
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
      <div class="st-actions"><a class="m3-btn" href="./brief.pdf">Tải tóm tắt 1 trang (PDF)</a><button type="button" class="m3-btn-outline" data-go="tools">Mở bộ công cụ</button><a class="m3-btn-outline" href="https://github.com/anhtt2801work-wq/emi">Xem mã nguồn</a></div>
      ${foot(6, 'Cảm ơn người đọc đã dành thời gian.')}`;
  }

  function tools() {
    const groups = [
      ['Bằng chứng chi tiết', [
        ['projects', 'Dự án mới của EMI', 'Mọi con số kèm câu trích và đường dẫn bài báo'],
        ['findings', 'Bài kiểm tra AI và 3 phát hiện', 'Câu hỏi, câu trả lời nguyên văn, kết quả chấm'],
        ['capstone', 'Case study 377 MW', 'Giả thuyết, tiến độ và mô phỏng tài chính theo giả định'],
      ]],
      ['Dùng thử', [
        ['audit', 'Kiểm tra file Excel, CSV', 'Tải file lên, 7 quy tắc chạy ngay trong trình duyệt'],
        ['overview', 'Bảng điều khiển vận hành', 'Dữ liệu giả lập 24 tua-bin và mô phỏng kịch bản'],
        ['sql', 'Truy vấn SQL', 'Chạy câu lệnh chỉ đọc trên dữ liệu mẫu'],
      ]],
      ['Tài liệu', [
        ['sop', 'Quy trình và biểu mẫu', 'Sơ đồ quy trình, 4 biểu mẫu Excel, tra cứu pháp lý'],
        ['learning', 'Trung tâm Kiến thức', 'Giáo trình, từ điển thuật ngữ và quiz về điện gió, AI'],
      ]],
    ];
    return `<header class="st-head"><p class="st-step">Phụ lục</p><h1>Bộ công cụ và bằng chứng chi tiết</h1><p class="st-lead">Dành cho người muốn kiểm tra kỹ hơn hoặc tự bấm thử. Không cần đọc phần này để hiểu câu chuyện chính.</p></header>
      ${groups.map(([g, list]) => `<section class="st-sec"><h2>${g}</h2><div class="st-tools">${list.map(([t, n, d]) => `<button type="button" data-go="${t}"><b>${n}</b><span>${d}</span></button>`).join('')}</div></section>`).join('')}`;
  }

  window.EMI_STORY = {
    chapters: CHAPTERS,
    detailTabs: DETAIL_TABS,
    titles: { ...Object.fromEntries(CHAPTERS), tools: 'Bộ công cụ' },
    initAll() {
      const render = { intro, ch1, ch2, ch3, ch4, ch5, ch6, tools };
      Object.entries(render).forEach(([id, fn]) => { document.getElementById(`tab-${id}`).innerHTML = fn(); });
      // Bản đồ tương tác dùng chung: đặt vào chương Rà soát.
      const map = document.getElementById('emiAssetMap');
      if (map) document.getElementById('storyMapSlot').append(map.closest('.card'));
      document.addEventListener('click', (e) => {
        const go = e.target.closest('[data-go]');
        if (!go) return;
        window.switchTab(go.dataset.go);
        // Đưa tiêu điểm tới tiêu đề mới cho người dùng bàn phím và trình đọc màn hình
        const title = document.querySelector('.tab-panel.active h1');
        if (title) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
      });
      document.getElementById('storyDemoBtn').addEventListener('click', () => {
        window.switchTab('audit');
        document.getElementById('runDemoAuditBtn').click();
        document.getElementById('liveAuditResult').scrollIntoView({ block: 'center' });
      });
    },
  };
})();

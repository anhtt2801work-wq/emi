/**
 * Hai phần dựa trên kết quả chạy thật (không có số viết tay trong file này):
 *  - Bài kiểm tra AI   ← docs/data/ai_benchmark.js (src/ai_benchmark.py)
 *  - Dự án mới của EMI ← docs/data/projects.js     (src/project_tracker.py)
 */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v) => (typeof v === 'number' ? v.toLocaleString('vi-VN', { maximumFractionDigits: 2 }) : v);
  const date = (v) => (/^\d{4}-\d{2}$/.test(v) ? `${v.slice(5)}/${v.slice(0, 4)}` : v);
  const show = (v) => (v === null || v === undefined ? 'không trả lời' : esc(date(num(v))));
  const kpi = (label, value, sub, icon, cls = '') => `
    <div class="kpi-card ${cls}">
      <div class="kpi-top"><span class="kpi-label">${label}</span><span class="kpi-icon"><span class="ms" style="font-size:17px;">${icon}</span></span></div>
      <div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div>
    </div>`;

  function initBenchmark() {
    const B = window.EMI_AI_BENCHMARK;
    if (!B) return;
    const models = Object.keys(B.summary);
    const BD = B.breakdown || {};
    const shared = BD.shared_19;
    const legalNote = BD.post_cutoff_legal ? BD.post_cutoff_legal.note : '';
    document.getElementById('benchKpis').innerHTML =
      models.map((m) => {
        const s = B.summary[m];
        const sh = shared && shared.models && shared.models[m];
        const sub = sh
          ? `Trên ${shared.count} câu chung: <strong>${sh.correct}/${sh.total} (${String(sh.accuracy_pct).replace('.', ',')}%)</strong> · Tổng ${s.cases_run}/${B.case_count} câu`
          : `câu trả lời đúng · ${s.cases_run}/${B.case_count} câu hỏi đã chạy`;
        return kpi(esc(m), `${s.correct}/${s.total}`, sub, 'smart_toy');
      }).join('') +
      (BD.post_cutoff_legal
        ? kpi(
            'Pháp lý sau mốc cắt (L2, L3)',
            'Từ chối đúng',
            esc(legalNote),
            'policy',
            'warn'
          )
        : '');
    document.getElementById('benchHead').innerHTML =
      `<tr><th>Mã</th><th>Câu hỏi</th><th>Đáp án kiểm chứng</th>${models.map((m) => `<th>${esc(m)}</th>`).join('')}</tr>`;
    let lastGroup = '';
    document.getElementById('benchBody').innerHTML = B.cases.map((c) => {
      const head = c.group === lastGroup ? '' : `<tr><td colspan="${3 + models.length}"><strong>${esc(c.group)}</strong></td></tr>`;
      lastGroup = c.group;
      const cells = models.map((m) => {
        const r = c.models[m];
        if (!r.total) return '<td>chưa chạy</td>';
        const cls = r.correct === r.total ? 'ok' : r.correct ? 'medium' : 'critical';
        return `<td><span class="pill ${cls}">${r.correct}/${r.total} đúng</span></td>`;
      }).join('');
      return `${head}<tr>
        <td class="mono">${c.id}</td>
        <td><button type="button" class="link-btn" data-bench="${c.id}">${esc(c.title)}</button></td>
        <td class="mono">${c.expected === null ? 'phải nói "không biết"' : show(c.expected)}</td>${cells}</tr>`;
    }).join('');

    const open = (id) => {
      const c = B.cases.find((x) => x.id === id);
      const el = document.getElementById('benchDetail');
      el.innerHTML = `
        <h3 style="font-size:0.94rem;margin-bottom:8px;">${c.id} · ${esc(c.title)}</h3>
        <details><summary>Nguyên văn câu hỏi gửi cho AI</summary><pre class="ai-code">${esc(c.prompt)}</pre></details>
        ${models.map((m) => c.models[m].runs.map((r) => `
          <div class="bench-run"><strong>${esc(m)}</strong> · lần ${r.run} ·
            <span class="pill ${r.verdict === 'ĐÚNG' ? 'ok' : 'critical'}">${r.verdict}</span> chấm được: <span class="mono">${show(r.value)}</span>
            <pre class="ai-code">${esc(r.raw)}</pre></div>`).join('')).join('')}`;
      el.hidden = false;
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    document.getElementById('benchBody').addEventListener('click', (e) => {
      const b = e.target.closest('[data-bench]');
      if (b) open(b.dataset.bench);
    });
  }

  function initProjects() {
    const P = window.EMI_PROJECTS;
    if (!P) return;
    const src = Object.fromEntries(P.sources.map((s) => [s.source_id, s]));
    const conflicts = P.rows.filter((r) => r.status === 'MÂU THUẪN');
    const aiErrors = conflicts.filter((r) => r.cause === 'ai').length;
    const facts = P.rows.reduce((n, r) => n + r.items.length, 0);
    const S = P.score;
    document.getElementById('projKpis').innerHTML =
      kpi('Dữ kiện có trích dẫn', facts, `từ ${P.sources.length} bài báo công khai`, 'format_quote') +
      kpi('Chỗ được gắn cờ', conflicts.length, `${conflicts.length - aiErrors} chỗ các báo nói khác nhau, ${aiErrors} chỗ do AI trích nhầm`, 'compare_arrows', 'warn') +
      kpi('AI trích đúng', `${S.correct}/${S.extracted}`, `tìm được ${S.correct}/${S.gold} dữ kiện trong nhãn chuẩn`, 'fact_check') +
      kpi('Dữ kiện bị chặn', P.rejected.length, 'sai định dạng hoặc trích dẫn không khớp', 'block');

    const link = (id) => `<a href="${esc(src[id].url)}" target="_blank" rel="noopener">${esc(src[id].publisher)}</a>`;
    document.getElementById('projConflicts').innerHTML = conflicts.map((r) => `
      <tr><td><strong>${esc(P.entities[r.entity])}</strong><br/>${esc(P.fields[r.field])}</td>
        <td>${r.items.map((i) => `<div><span class="mono"><strong>${show(i.value)}</strong></span> · ${link(i.source_id)}</div>`).join('')}</td>
        <td>${esc(r.note || 'Chưa có ghi chú')}</td></tr>`).join('');

    const shown = ['DMT_NH1', 'DMT_NH1A', 'DMT_NH2', 'DG_NH3', 'DG_NH4'];
    const fields = ['capacity_mw', 'investment_bn_vnd', 'equity_bn_vnd', 'area_ha', 'annual_mwh'];
    document.getElementById('projHead').innerHTML = `<tr><th>Dự án</th>${fields.map((f) => `<th>${esc(P.fields[f])}</th>`).join('')}</tr>`;
    document.getElementById('projBody').innerHTML = shown.map((e) => `<tr><td><strong>${esc(P.entities[e])}</strong></td>${fields.map((f) => {
      const row = P.rows.find((r) => r.entity === e && r.field === f);
      if (!row) return '<td>không nêu</td>';
      const vals = [...new Set(row.items.map((i) => i.value))];
      const title = row.items.map((i) => `${src[i.source_id].publisher}: "${i.quote}"`).join('\n\n');
      return `<td title="${esc(title)}"><span class="mono">${vals.map(show).join(' / ')}</span><br/><span class="cell-sub">${new Set(row.items.map((i) => i.source_id)).size} nguồn</span></td>`;
    }).join('')}</tr>`).join('');

    document.getElementById('projChecks').innerHTML = P.cross_checks.map((c) => `
      <tr><td>${esc(c.check)}</td><td class="mono">${show(c.sum_of_parts)}</td><td class="mono">${show(c.reported_total)}</td>
        <td><span class="pill ${c.ok ? 'ok' : 'critical'}">${c.ok ? 'Khớp' : 'Lệch'}</span></td></tr>`).join('');
  }

  window.EMI_EVIDENCE = { initAll() { initBenchmark(); initProjects(); } };
})();

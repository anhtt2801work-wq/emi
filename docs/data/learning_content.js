window.EMI_LEARNING_CONTENT = {
  lessons: [
    {
      title: 'Module 1: Tài chính Dự án, Vận hành & Kỹ thuật Điện gió Chuyên sâu',
      subtitle: 'Tuần 1 · Nguồn: EMI (emi.com.vn), Vestas V150 LCA, IEC 61400-26-1:2019, IRENA & NREL',
      readTime: '~12 phút đọc',
      html: `
        <h5><span class="ms" style="font-size:18px;color:var(--accent);">account_balance</span>1. Mô hình Tài chính Dự án Điện gió (Project Finance) &amp; Bài toán Số thật Nhơn Hòa 1</h5>
        <p>Khác với doanh nghiệp thương mại hay sản xuất thông thường, chủ đầu tư điện gió độc lập (<strong>IPP — Independent Power Producer</strong>) như <strong>EMI</strong> thường triển khai từng nhà máy thông qua một pháp nhân dự án riêng (<em>SPV — Special Purpose Vehicle</em>, ví dụ: <em>Công ty CP Điện gió Nhơn Hòa 1</em>) với cấu trúc tài trợ dự án (<em>Non-Recourse Project Finance</em>):</p>
        <ul>
          <li><strong>Cấu trúc vốn điển hình:</strong> <strong>70–75% Vốn vay ngân hàng (Debt)</strong> kỳ hạn 12–15 năm + <strong>25–30% Vốn chủ sở hữu (Equity)</strong>, trong khi hợp đồng mua bán điện (PPA) kéo dài <strong>20 năm</strong>.</li>
          <li><strong>Cơ cấu chi phí cực kỳ lệch về đầu kỳ:</strong> <strong>CAPEX chiếm 75–85%</strong> tổng chi phí vòng đời (tua-bin Vestas chiếm ~65–70% CAPEX; phần còn lại là móng trụ, đường nội bộ, cáp 33kV, TBA 33/220kV, đường dây 220kV). <strong>OPEX hàng năm thấp</strong> (~10–15% doanh thu: hợp đồng O&amp;M, bảo hiểm tài sản, thuê đất, quản lý) vì nhiên liệu gió miễn phí → <strong>Biên EBITDA đạt 82–88%</strong>.</li>
          <li><strong>Chỉ số sống còn với ngân hàng — DSCR (Debt Service Coverage Ratio):</strong> <span class="mono">DSCR = CFADS / (Nợ gốc + Lãi vay đến hạn)</span>. Ngân hàng thường yêu cầu <strong>DSCR ≥ 1,20x – 1,30x</strong> tính trên kịch bản sản lượng thận trọng <strong>P90</strong>. Nếu cắt giảm lưới hoặc sự cố tua-bin kéo dòng tiền xuống dưới ngưỡng cam kết (<em>Lock-up DSCR</em>), dòng tiền sẽ bị giữ lại trả nợ (<em>Cash Sweep</em>), cổ đông không được chia cổ tức.</li>
        </ul>
        <div class="lesson-callout">
          <strong>Ví dụ minh họa quy mô tài chính cho Nhơn Hòa 1 (50 MW — giả định tham khảo chuẩn ngành):</strong><br/>
          • Tổng mức đầu tư ước tính (CAPEX ~1,6 triệu USD/MW): ~<strong>80 triệu USD (~2.000 tỷ VNĐ)</strong> (vay ~1.400 tỷ, vốn chủ ~600 tỷ).<br/>
          • Doanh thu năm giả lập (169.511 MWh × 2,125 triệu VNĐ/MWh): ~<strong>360,2 tỷ VNĐ/năm</strong>.<br/>
          • Chi phí vận hành OPEX (~12–15%): ~<strong>45–50 tỷ VNĐ/năm</strong> → EBITDA ~<strong>310 tỷ VNĐ/năm</strong>.<br/>
          • <em>Hệ quả quản trị:</em> Cứ <strong>1% sản lượng bị mất</strong> (~1.695 MWh) làm bốc hơi ngay <strong>~3,6 tỷ VNĐ lợi nhuận trước thuế</strong> (vì chi phí gần như cố định!). Do đó giảm 2–3% tổn thất O&amp;M/Curtailment mang lại giá trị hàng chục tỷ đồng mỗi năm.
        </div>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">wind_power</span>2. Vật lý &amp; Kỹ thuật Tua-bin Vestas V150-4.2MW (Hiểu để làm việc với Kỹ sư O&amp;M)</h5>
        <figure class="visual-figure">
          <img src="./assets/wind_turbine_anatomy.jpg" alt="Sơ đồ cắt lớp cấu tạo tua-bin điện gió trên bờ (Rotor 150m, Pitch, Gearbox, Generator, Yaw, TBA 33/220kV)" loading="lazy" onclick="openLightbox(this.src, this.alt)" />
          <figcaption>
            <span><strong>Cấu tạo tua-bin điện gió trên bờ (minh họa dòng Vestas V150):</strong> Cánh rotor 150m → Pitch System → Main Shaft → Gearbox → Generator → Cáp lực xuống TBA 33/220kV.</span>
            <span class="mono">Bấm để phóng to</span>
          </figcaption>
        </figure>
        <p>Công suất cơ học tua-bin khai thác từ gió tuân theo phương trình khí động học cốt lõi: <span class="mono">P = 0,5 × ρ × A × v³ × Cp</span></p>
        <ul>
          <li><strong>ρ (Mật độ không khí — kg/m³):</strong> Ở mực nước biển là 1,225 kg/m³. Tại cao nguyên <strong>Gia Lai (độ cao ~600–800 m)</strong>, không khí loãng hơn <strong>~7–9%</strong> → khi đối chiếu sản lượng thực tế với đường cong công suất chuẩn của hãng Vestas, kỹ sư luôn phải hiệu chỉnh mật độ khí (<em>Air Density Correction</em>).</li>
          <li><strong>A (Diện tích quét cánh — m²):</strong> Với đường kính rotor <strong>150 m</strong> (bán kính 75 m), <span class="mono">A = π × 75² ≈ 17.671 m²</span> (lớn hơn 2,4 sân bóng đá chuẩn FIFA) — lý do Vestas V150 thu gió cực tốt ở vùng gió trung bình.</li>
          <li><strong>v³ (Lập phương tốc độ gió):</strong> Tốc độ gió tăng chỉ <strong>10%</strong> làm năng lượng gió tăng <strong>33,1%</strong> (<span class="mono">1,1³ = 1,331</span>). Điều này giải thích vì sao mùa gió Đông Bắc T11–T02 (9–9,7 m/s) phát gấp ~3 lần mùa gió thấp T04–T06 (5,2–5,7 m/s).</li>
          <li><strong>Cp (Hệ số khai thác khí động học):</strong> Giới hạn vật lý tuyệt đối (<em>Betz Limit</em>) là <strong>59,3%</strong>; tua-bin thương mại hiện đại đạt ~45–48%.</li>
        </ul>

        <div class="table-wrap" style="margin-bottom:12px;">
          <table>
            <thead><tr><th>Vùng Power Curve</th><th>Dải tốc độ gió</th><th>Cơ chế vận hành thực tế</th><th>Ý nghĩa kiểm toán dữ liệu</th></tr></thead>
            <tbody>
              <tr><td><strong>Vùng 1 (Dưới Cut-in)</strong></td><td>&lt; 3,0 m/s</td><td>Gió không đủ thắng ma sát/mô-men khởi động; tua-bin đứng chờ (<em>Standby</em>).</td><td>Nếu gió TB &lt; 2 m/s mà sản lượng phát cao bất thường → cờ lỗi cảm biến gió (Anemometer).</td></tr>
              <tr><td><strong>Vùng 2 (Tăng trưởng)</strong></td><td>3,0 – 11,0 m/s</td><td>Tối ưu tốc độ quay &amp; góc Pitch để giữ Cp cực đại; công suất tăng mạnh theo <strong>v³</strong>.</td><td>Vùng nhạy cảm nhất với sai lệch hướng gió (<em>Yaw Misalignment</em>) và bám bẩn cánh.</td></tr>
              <tr><td><strong>Vùng 3 (Định mức — Rated)</strong></td><td>11,0 – 22,5/25 m/s</td><td>Đạt công suất tối đa 4,2 MW; hệ thống <strong>Pitch</strong> xoay cánh xả bớt gió (<em>Feathering</em>) để giữ công suất phẳng, bảo vệ hộp số.</td><td>Trần vật lý ngày: <strong>4,2 MW × 24h = 100,8 MWh/ngày</strong>. Bất kỳ dòng nào &gt; 100,8 MWh chắc chắn lỗi đơn vị (kWh) hoặc lỗi ghi nhận.</td></tr>
              <tr><td><strong>Vùng 4 (Trên Cut-out)</strong></td><td>&gt; 25,0 m/s</td><td>Tự động xoay cánh song song gió và hãm dừng khẩn cấp để bảo vệ kết cấu khi bão.</td><td>Tốc độ gió &gt; 35 m/s trong file ngày là giá trị bất khả thi vật lý cần cách ly.</td></tr>
            </tbody>
          </table>
        </div>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">waterfall_chart</span>3. Chuỗi Tổn thất Sản lượng (Gross → Net Waterfall) &amp; 3 Loại Availability (IEC 61400-26-1:2019)</h5>
        <p>Từ tiềm năng gió lý thuyết đến sản lượng thực tế ghi nhận trên công-tơ ranh giới thanh toán với EVN/EPTC, một nhà máy điện gió luôn đi qua <strong>5 lớp tổn thất</strong>:</p>
        <ol style="padding-left:18px;font-size:0.83rem;margin-bottom:10px;">
          <li style="margin-bottom:4px;"><strong>Wake Loss (5–10%):</strong> Hiệu ứng dòng xoáy — tua-bin đứng trước hút năng lượng làm giảm tốc độ và tăng nhiễu động gió tới tua-bin đứng sau.</li>
          <li style="margin-bottom:4px;"><strong>Availability Loss (2–4%):</strong> Dừng máy do bảo trì định kỳ (<em>Scheduled Maintenance</em>) hoặc sự cố thiết bị (lỗi <strong>Pitch</strong> xảy ra thường xuyên nhất nhưng sửa nhanh; lỗi <strong>Gearbox / Main Bearing</strong> hiếm hơn nhưng thời gian chờ cẩu &amp; phụ tùng dài nhất, gây thiệt hại lớn nhất).</li>
          <li style="margin-bottom:4px;"><strong>Electrical &amp; Substation Loss (2–3%):</strong> Tổn thất trên cáp ngầm 33kV, máy biến áp nâng áp 33/220kV và đường dây đấu nối 220kV (~5 km).</li>
          <li style="margin-bottom:4px;"><strong>Environmental / Performance Loss (1–2%):</strong> Suy giảm khí động học do bám bụi/côn trùng trên cánh, lệch hướng Yaw, giới hạn tiếng ồn.</li>
          <li style="margin-bottom:4px;"><strong>Grid Curtailment Loss (5–15% tại Tây Nguyên):</strong> Tổn thất do lưới truyền tải 220kV quá tải, NSMO yêu cầu giảm phát dù tua-bin hoàn toàn khỏe mạnh.</li>
        </ol>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Chỉ số Availability</th><th>Công thức / Bản chất</th><th>Ai dùng &amp; Để làm gì?</th></tr></thead>
            <tbody>
              <tr><td><strong>Time-based (TBA)</strong></td><td><span class="mono">Giờ sẵn sàng / Tổng giờ kỳ</span> (mục tiêu ≥ 97%)</td><td>Kỹ sư vận hành theo dõi độ ổn định thiết bị theo chuẩn <strong>IEC 61400-26-1:2019</strong>.</td></tr>
              <tr><td><strong>Production-based (PBA)</strong></td><td><span class="mono">Sản lượng thực tế / (Thực tế + Sản lượng mất do dừng máy)</span></td><td>Ban Lãnh đạo &amp; Tài chính dùng để đo <strong>đúng thiệt hại doanh thu</strong> (dừng 1 ngày T12 thiệt hại gấp 3,8 lần dừng 1 ngày T05).</td></tr>
              <tr><td><strong>Contractual Availability</strong></td><td>Tính theo điều khoản hợp đồng O&amp;M (thường loại trừ lỗi lưới, cắt giảm NSMO, bão)</td><td>Dùng để tính <strong>thưởng / phạt (Liquidated Damages)</strong> với nhà thầu bảo trì OEM (như Vestas).</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      title: 'Module 2: Thị trường Điện, Điều độ NSMO & Pháp lý Điện gió Việt Nam (2024–2026)',
      subtitle: 'Tuần 2 · Nguồn: Chính phủ, Luật Điện lực 61/2024, QĐ 39/2018, QĐ 768/QĐ-TTg, NĐ 57/2025 & NĐ 243/2026',
      readTime: '~12 phút đọc',
      html: `
        <h5><span class="ms" style="font-size:18px;color:var(--accent);">hub</span>1. Hệ sinh thái Ngành điện, NSMO &amp; Quy trình Điều độ – Đối soát Sản lượng</h5>
        <p>Để hiểu dữ liệu vận hành điện gió chảy từ đâu ra và tạo thành tiền như thế nào, cần nắm rõ <strong>4 thực thể</strong> và <strong>2 luồng vận hành</strong> tại Việt Nam:</p>
        <ul>
          <li><strong>NSMO (tách từ A0 tháng 08/2024 theo QĐ 752/QĐ-TTg &amp; QĐ 353/QĐ-UBQLV):</strong> Trực thuộc Bộ Công Thương, vận hành hệ thống điện quốc gia và thị trường điện cạnh tranh (VWEM). NSMO lập lịch huy động ngày tới (<em>Day-Ahead Schedule</em> theo <strong>48 chu kỳ 30 phút/ngày</strong>) và gửi tín hiệu <strong>AGC (Automatic Generation Control)</strong> xuống RTU/SCADA nhà máy khi cần cắt giảm công suất.</li>
          <li><strong>EVNNPT (Tổng công ty Truyền tải điện Quốc gia):</strong> Quản lý vận hành lưới 220kV–500kV. Cụm Nhơn Hòa 1 &amp; 2 đấu nối qua TBA 220kV Nhơn Hòa vào đường dây 220kV <strong>TBA 500kV Pleiku 2 – TBA 220kV Krông Buk</strong>.</li>
          <li><strong>EVN / EPTC (Công ty Mua bán điện):</strong> Bên mua điện ký hợp đồng PPA với nhà máy điện gió.</li>
          <li><strong>Quy trình đối soát thanh toán (Monthly Settlement):</strong> Cuối mỗi tháng, chủ đầu tư và EPTC chốt chỉ số <strong>công-tơ ranh giới</strong> (công-tơ chính + dự phòng tại điểm đấu nối 220kV) → lập Biên bản xác nhận sản lượng → xuất hóa đơn VAT (quy đổi tỷ giá trung tâm NHNN với dự án FIT) → thanh toán theo PPA. <em>Lưu ý BA:</em> Số liệu công-tơ thanh toán thường thấp hơn tổng sản lượng đo tại đầu cực 24 tua-bin SCADA khoảng 2–3% do tổn thất cáp 33kV và máy biến áp!</li>
        </ul>

        <figure class="visual-figure">
          <img src="./assets/real_nhon_hoa_2.jpg" alt="Ảnh thực tế Nhà máy Điện gió Nhơn Hòa 2 và Trạm biến áp 220kV phía xa (Chư Pưh, Gia Lai — Nguồn: emi.com.vn)" loading="lazy" onclick="openLightbox(this.src, this.alt)" />
          <figcaption>
            <span><strong>Ảnh thực tế Nhơn Hòa 2 &amp; TBA 220kV Nhơn Hòa (phía phải, nguồn: emi.com.vn):</strong> Điểm đấu nối trọng yếu đưa công suất điện gió Gia Lai lên lưới 220kV quốc gia.</span>
            <span class="mono">Bấm để phóng to</span>
          </figcaption>
        </figure>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">gavel</span>2. Phân tích Sâu 3 Cơ chế Giá &amp; Cấu trúc 3 Lớp Hợp đồng DPPA (2025–2026)</h5>
        <div class="table-wrap" style="margin-bottom:12px;">
          <table>
            <thead><tr><th>Cơ chế</th><th>Văn bản pháp lý</th><th>Cấu trúc giá &amp; Rủi ro tài chính cốt lõi</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>1. Giá ưu đãi FIT</strong></td>
                <td>QĐ 39/2018/QĐ-TTg</td>
                <td>Điện gió trên bờ COD trước <strong>01/11/2021</strong> (Nhơn Hòa 1 COD 14–22/10/2021) hưởng <strong>8,5 US¢/kWh</strong> cố định 20 năm (gần bờ: 9,8 US¢/kWh). <em>Rủi ro chính:</em> Không lo biến động giá, nhưng chịu rủi ro <strong>cắt giảm lưới</strong> và độ sẵn sàng O&amp;M.</td>
              </tr>
              <tr>
                <td><strong>2. Giá chuyển tiếp</strong></td>
                <td>QĐ 21/QĐ-BCT (2023) &amp; khung giá MOIT</td>
                <td>Dự án lỡ hạn COD 01/11/2021; áp trần bằng VNĐ (2023: <strong>1.587,12 VNĐ/kWh</strong> onshore), không neo theo USD → chịu rủi ro tỷ giá và phải đàm phán kiểm toán chi phí đầu tư với EVN.</td>
              </tr>
              <tr>
                <td><strong>3. DPPA (Mua bán điện trực tiếp)</strong></td>
                <td><strong>NĐ 57/2025/NĐ-CP</strong> (thay NĐ 80/2024) &amp; <strong>NĐ 243/2026/NĐ-CP</strong></td>
                <td>• <strong>Đường dây riêng:</strong> Hai bên tự thỏa thuận giá (đã <strong>gỡ trần giá</strong> theo NQ 253/2025/QH15 &amp; NĐ 243/2026).<br/>• <strong>Lưới quốc gia (Virtual DPPA):</strong> Điện gió ≥ 10 MW, khách hàng lớn ≥ 200.000 kWh/tháng (NĐ 243/2026 mở rộng thêm đơn vị bán lẻ điện trong KCN/KCX/Khu CNC).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="lesson-callout">
          <strong>Cấu trúc 3 lớp hợp đồng của DPPA qua Lưới điện Quốc gia (Virtual / Synthetic DPPA):</strong><br/>
          1. <strong>Thị trường giao ngay (VWEM):</strong> Nhà máy điện gió bán 100% sản lượng lên lưới quốc gia và nhận giá thị trường giao ngay (<strong>SMP</strong>) từ EVN/thị trường điện.<br/>
          2. <strong>Hợp đồng kỳ hạn chênh lệch (CfD — Contract for Differences):</strong> Nhà máy gió và Khách hàng lớn (VD: nhà máy FDI, Data Center) ký thỏa thuận giá cam kết <strong>Pc</strong>. Nếu <span class="mono">SMP &lt; Pc</span>, khách hàng bù phần chênh lệch cho nhà máy; nếu <span class="mono">SMP &gt; Pc</span>, nhà máy hoàn phần chênh cho khách hàng → cả hai đều khóa được giá điện xanh ổn định dài hạn.<br/>
          3. <strong>Hợp đồng mua điện vật lý:</strong> Khách hàng vẫn mua điện vật lý từ Tổng công ty Điện lực (EVNPC) để đảm bảo cấp điện liên tục khi không có gió.
        </div>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">bolt</span>3. Luật Điện lực 61/2024, Điều chỉnh QHĐ VIII (QĐ 768/QĐ-TTg) &amp; Giải pháp cho Nghẽn lưới Tây Nguyên</h5>
        <ul>
          <li><strong>Luật Điện lực số 61/2024/QH15 (hiệu lực 01/02/2025):</strong> Thiết lập hành lang pháp lý cho điện gió ngoài khơi, cơ chế giá 2 thành phần (giá công suất + giá điện năng), và hệ thống lưu trữ năng lượng <strong>BESS</strong>.</li>
          <li><strong>Điều chỉnh Quy hoạch điện VIII (QĐ 768/QĐ-TTg, 15/04/2025):</strong> Ưu tiên đẩy nhanh các tuyến truyền tải 220kV–500kV giải tỏa công suất khu vực Tây Nguyên (Gia Lai, Đắk Lắk) và tăng tỷ trọng pin lưu trữ BESS.</li>
          <li><strong>Hàm ý cho Ban Tái cơ cấu &amp; Chuyển đổi AI tại EMI:</strong> (1) Chuẩn hóa dữ liệu đối soát lệnh cắt giảm NSMO để tính chính xác tổn thất doanh thu từng tháng; (2) Kết hợp dự báo gió 24–72h để lập kế hoạch phát điện chính xác hơn; (3) Nghiên cứu bài toán tài chính tích hợp BESS hoặc tham gia DPPA cho các dự án mở rộng mới.</li>
        </ul>
      `,
    },
    {
      title: 'Module 3: Chuyển đổi số, Business Analysis, Data Governance & Responsible AI',
      subtitle: 'Tuần 3 · Nguồn: NIST AI RMF 1.0 (NIST AI 100-1), NIST SP 800-82 Rev. 3 (Purdue Model), DAMA-DMBOK & BABOK',
      readTime: '~12 phút đọc',
      html: `
        <h5><span class="ms" style="font-size:18px;color:var(--accent);">trending_up</span>1. Lộ trình 4 Cấp độ Chuyển đổi số &amp; Kỹ thuật BA (As-Is → To-Be)</h5>
        <p>Sai lầm phổ biến nhất khi làm chuyển đổi số là nhảy thẳng vào mua công cụ AI khi dữ liệu gốc còn bẩn và quy trình chưa chuẩn hóa. Một doanh nghiệp năng lượng đi qua <strong>4 cấp độ trưởng thành</strong>:</p>
        <ul>
          <li><strong>Level 1 (Thủ công rời rạc):</strong> File Excel gửi qua email/Zalo, mỗi người đặt tên cột khác nhau, dễ nhầm đơn vị kWh/MWh.</li>
          <li><strong>Level 2 (Chuẩn hóa SOP &amp; Data Quality Gate):</strong> Ban hành từ điển dữ liệu, quy trình <code>SOP-TRANS-01</code>, cổng kiểm định tự động 7 quy tắc và nhật ký <code>Data_Audit_Log</code> <em>(trọng tâm vai trò TRANS-06!)</em>.</li>
          <li><strong>Level 3 (BI &amp; SQL Data Mart):</strong> Dữ liệu sạch đổ vào kho SQLite/Data Warehouse, nối trực tiếp Dashboard KPI động theo nhà máy/tua-bin.</li>
          <li><strong>Level 4 (AI &amp; Tự động hóa có kiểm soát):</strong> Ứng dụng AI dự báo sản lượng, cảnh báo sớm bất thường hộp số/Pitch, và trợ lý soạn báo cáo nội bộ có kiểm chứng.</li>
        </ul>
        <div class="lesson-callout">
          <strong>Cấu trúc chuẩn 1 tài liệu SOP doanh nghiệp (8 mục):</strong> (1) Mã hiệu &amp; Phiên bản → (2) Mục đích &amp; Phạm vi áp dụng → (3) Vai trò &amp; Ma trận RACI → (4) Lưu đồ quy trình (As-Is / To-Be) → (5) Hướng dẫn thao tác từng bước → (6) Quy tắc xử lý ngoại lệ &amp; Báo cáo sai lệch (Escalation) → (7) Biểu mẫu/Template đi kèm → (8) Lịch sử soát xét &amp; Phê duyệt.
        </div>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">fact_check</span>2. 6 Chiều Chất lượng Dữ liệu (DAMA-DMBOK) Kèm Công thức Kiểm định Thực chiến</h5>
        <div class="table-wrap" style="margin-bottom:12px;">
          <table>
            <thead><tr><th>Chiều Data Quality</th><th>Lỗi điển hình trong file điện gió</th><th>Cách bắt lỗi bằng Excel / SQL / Python</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Completeness</strong> (Đầy đủ)</td><td>Ô trống (NULL) ở sản lượng hoặc tốc độ gió.</td><td>Excel: <span class="mono">=ISBLANK(N2)</span> · SQL: <span class="mono">WHERE net_generation_mwh IS NULL</span> → <strong>Cách ly, không tự bịa số</strong>.</td></tr>
              <tr><td><strong>2. Uniqueness</strong> (Duy nhất)</td><td>Trùng dòng cùng ngày &amp; cùng mã tua-bin.</td><td>Excel: <span class="mono">=COUNTIFS(B:B,B2,E:E,E2)&gt;1</span> · SQL: <span class="mono">GROUP BY date, turbine_id HAVING COUNT(*)&gt;1</span>.</td></tr>
              <tr><td><strong>3. Validity</strong> (Hợp lệ)</td><td>Ngày <code>2025-02-30</code>, mã <code>NH3-T01</code>, Availability &gt; 100%.</td><td>Đối chiếu danh mục chuẩn 24 tua-bin (<code>VLOOKUP/XLOOKUP</code>) và miền giá trị <span class="mono">0 ≤ avail ≤ 100</span>.</td></tr>
              <tr><td><strong>4. Accuracy</strong> (Chính xác)</td><td>Nhập nhầm <code>40.880 kWh</code> vào cột <code>MWh</code>.</td><td>Kiểm tra trần vật lý Vestas V150: <span class="mono">IF(net_mwh &gt; 100.8, "CHECK_KWH_UNIT", "OK")</span>.</td></tr>
              <tr><td><strong>5. Consistency</strong> (Nhất quán)</td><td>Tổng phát + cắt giảm lớn hơn tiềm năng gió.</td><td>Kiểm tra cân bằng năng lượng: <span class="mono">net_mwh + curtailment_mwh ≤ gross_potential_mwh × 1.02</span>.</td></tr>
              <tr><td><strong>6. Timeliness</strong> (Kịp thời)</td><td>Chốt số liệu trễ hạn báo cáo tuần/tháng.</td><td>Theo dõi log ngày cập nhật và cảnh báo SLA trong bảng tiến độ công việc.</td></tr>
            </tbody>
          </table>
        </div>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">shield</span>3. Quản trị Rủi ro AI (NIST AI RMF 1.0) &amp; 5 Bẫy AI Cần Chặn</h5>
        <div class="table-wrap" style="margin-bottom:12px;">
          <table>
            <thead><tr><th>Trụ cột NIST AI RMF 1.0</th><th>Nội dung quản trị</th><th>Áp dụng trực tiếp ở vị trí TRANS-06</th></tr></thead>
            <tbody>
              <tr><td><strong>1. GOVERN (Quản trị)</strong></td><td>Chính sách, phân quyền, trách nhiệm giải trình.</td><td>Chỉ thử AI trên dữ liệu giả lập/được cấp phép; cấm tuyệt đối đưa PPA/SCADA/dữ liệu cá nhân lên AI công khai.</td></tr>
              <tr><td><strong>2. MAP (Lập bản đồ)</strong></td><td>Phân loại mức rủi ro theo từng Use Case.</td><td>Rủi ro thấp: tóm tắt tài liệu, gợi ý công thức, sửa câu chữ. Rủi ro cao: tính KPI tài chính, tư vấn pháp lý → bắt buộc kiểm chứng độc lập.</td></tr>
              <tr><td><strong>3. MEASURE (Đo lường)</strong></td><td>Kiểm thử định lượng lỗi, độ lệch &amp; giới hạn AI.</td><td>Ghi <em>AI Test Log</em> so sánh AI Output với SQL/Excel Ground Truth (như 4 ca <span class="mono">AI-CHK-01..04</span>).</td></tr>
              <tr><td><strong>4. MANAGE (Kiểm soát)</strong></td><td>Biện pháp giảm thiểu &amp; phản hồi cải tiến.</td><td>Đóng gói Guardrails vào SOP, áp dụng khung Prompt an toàn (cấm AI suy đoán ô trống, yêu cầu trích nguồn).</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>5 bẫy AI phổ biến cần phát hiện:</strong> (1) <em>Unweighted Average Bias</em> (tính nhầm CF), (2) <em>Unit Blindness</em> (mù đơn vị kWh/MWh), (3) <em>Silent Imputation</em> (tự ý điền số giả vào ô NULL), (4) <em>Regulatory Hallucination</em> (trích dẫn luật đã hết hiệu lực như NĐ 80/2024 thay vì NĐ 57/2025 &amp; 243/2026), (5) <em>Shadow AI Data Leakage</em> (rò rỉ dữ liệu nội bộ qua prompt).</li>
        </ul>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">security</span>4. Bảo mật OT/SCADA &amp; Mô hình Purdue (NIST SP 800-82 Rev. 3)</h5>
        <figure class="visual-figure">
          <img src="./assets/grid_ot_it_architecture.jpg" alt="Phân vùng bảo mật OT/SCADA nhà máy điện gió với vùng IT/AI Analytics" loading="lazy" onclick="openLightbox(this.src, this.alt)" />
          <figcaption>
            <span><strong>Phân vùng mạng IT/OT theo Mô hình Purdue &amp; NIST SP 800-82 Rev. 3:</strong> Dữ liệu vận hành chỉ đi một chiều qua Firewall/Data Diode sang vùng IT/AI; Thực tập sinh chỉ làm việc ở tầng IT (Level 4–5).</span>
            <span class="mono">Bấm để phóng to</span>
          </figcaption>
        </figure>
        <ul>
          <li><strong>Mạng IT (Văn phòng — Level 4–5):</strong> Ưu tiên <strong>C-I-A</strong> (<em>Confidentiality → Integrity → Availability</em>). Chứa ERP, Email, Excel, BI Dashboard, công cụ AI.</li>
          <li><strong>Mạng OT/SCADA (Nhà máy điện — Level 0–3):</strong> Ưu tiên ngược lại <strong>A-I-C</strong> (<em>Availability &amp; Safety → Integrity → Confidentiality</em>). Level 0–1 là cảm biến &amp; PLC tua-bin; Level 2–3 là SCADA giám sát &amp; RTU kết nối NSMO.</li>
          <li><strong>Vùng đệm DMZ / Data Diode (Level 3.5):</strong> Ngăn tuyệt đối lưu lượng từ mạng IT/Internet đi ngược vào điều khiển tua-bin. Đây là lý do kỹ thuật cốt lõi giải thích quy định bảo mật nghiêm ngặt tại Mục 3 của JD TRANS-06.</li>
        </ul>
      `,
    },
    {
      title: 'Module 4: Lộ trình 30–60–90 Ngày & 8 Câu hỏi Phỏng vấn Thực chiến tại EMI',
      subtitle: 'Tuần 4 · Ánh xạ trực tiếp Mục 5 (4 nhóm KPI) & Mục 6 (Kết quả 30–60–90 ngày) của JD TRANS-06',
      readTime: '~10 phút đọc',
      html: `
        <h5><span class="ms" style="font-size:18px;color:var(--accent);">event_available</span>1. Kế hoạch Hành động 30–60–90 Ngày (Gắn chặt 4 Nhóm KPI trong JD)</h5>
        <div class="table-wrap" style="margin-bottom:14px;">
          <table>
            <thead><tr><th>Giai đoạn</th><th>Mục tiêu theo JD TRANS-06</th><th>Hành động cụ thể &amp; Đầu ra đo được</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>30 ngày đầu</strong><br/>(Định hướng &amp; Chuẩn hóa)</td>
                <td>Học quy tắc AI, bảo mật, mô hình điện gió và xử lý dữ liệu mẫu.</td>
                <td>• Nắm vững 25 thuật ngữ điện gió/pháp lý &amp; quy định bảo mật (100% tuân thủ, không dùng tài khoản chung).<br/>• Hoàn thiện bộ mẫu kiểm toán Excel + Audit Log cho dữ liệu giả lập với tỷ lệ duyệt ngay sau ≤ 1 vòng sửa (KPI Chất lượng ≥ 90%).</td>
              </tr>
              <tr>
                <td><strong>60 ngày</strong><br/>(Tham gia Dự án Thí điểm)</td>
                <td>Hỗ trợ ít nhất 1 dự án thí điểm, tiếp nhận phản hồi định kỳ.</td>
                <td>• Tham gia vẽ sơ đồ quy trình As-Is/To-Be, viết SOP nháp, lập biên bản họp và bảng theo dõi tiến độ (KPI Tiến độ ≥ 90% đúng hạn).<br/>• Thử nghiệm 1–2 công cụ AI/tự động hóa trên dữ liệu được cấp phép, ghi đầy đủ log kết quả, lỗi, giới hạn &amp; cách kiểm chứng.</td>
              </tr>
              <tr>
                <td><strong>90 ngày</strong><br/>(Đề tài Cải tiến nhỏ)</td>
                <td>Hoàn thành 1 sản phẩm cải tiến nhỏ, báo cáo &amp; đề xuất bước tiếp theo.</td>
                <td>• Bàn giao trọn gói 1 đề tài cải tiến (ví dụ: <em>Tự động hóa kiểm định chất lượng dữ liệu báo cáo tuần + Dashboard KPI vận hành</em>) kèm hướng dẫn sử dụng, đánh giá giới hạn và đề xuất lộ trình nhân rộng.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h5><span class="ms" style="font-size:18px;color:var(--accent);">record_voice_over</span>2. Bộ 8 Câu hỏi Phỏng vấn Thực chiến vị trí TRANS-06 tại EMI (Kèm Khung Trả lời)</h5>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Câu hỏi Phỏng vấn dễ gặp</th><th>Khung Trả lời Ghi điểm Cao (Chuẩn Tư duy Quản trị &amp; Dữ liệu)</th></tr></thead>
            <tbody>
              <tr>
                <td class="mono">Q1</td>
                <td><strong>Em chưa có kinh nghiệm ngành điện gió, làm sao em hiểu nhanh mô hình kinh doanh của EMI?</strong></td>
                <td>Nêu thẳng bạn đã chủ động nghiên cứu cụm <strong>Nhơn Hòa 1 &amp; 2 (100 MW, 24 × Vestas V150, COD 10/2021)</strong> trên <code>emi.com.vn</code>, hiểu cấu trúc CAPEX lớn – EBITDA cao – nhạy cảm với <em>Curtailment</em> &amp; <em>Availability</em>, và đã tự xây dự án mô phỏng <strong>EMI WindOps</strong> để thực hành.</td>
              </tr>
              <tr>
                <td class="mono">Q2</td>
                <td><strong>Gặp bảng Excel vận hành bị thiếu ô (NULL) và có số bất thường, em xử lý thế nào?</strong></td>
                <td>Áp dụng nguyên tắc <strong>"Quarantine, Don't Fabricate"</strong>: tách lỗi định dạng (tự chuẩn hóa) khỏi lỗi thiếu/sai vật lý (cách ly vào <code>Data_Audit_Log</code>, tuyệt đối không tự điền số trung bình) rồi gửi chuyên viên đối chiếu công-tơ ranh giới.</td>
              </tr>
              <tr>
                <td class="mono">Q3</td>
                <td><strong>Nếu dùng AI hỗ trợ phân tích báo cáo, làm sao sếp tin được kết quả AI không bịa?</strong></td>
                <td>Trình bày mô hình <strong>AI Draft → Deterministic Verification (SQL/Excel) → Human Approval</strong> theo <strong>NIST AI RMF 1.0</strong>. Dẫn chứng ngay 4 lỗi thực tế đã chặn trong dự án (<code>AI-CHK-01..04</code>: sai CF không trọng số, mù đơn vị kWh, tự điền NULL, nhầm khung giá FIT).</td>
              </tr>
              <tr>
                <td class="mono">Q4</td>
                <td><strong>Tại sao công ty cấm thực tập sinh truy cập SCADA hoặc dùng tài khoản chung?</strong></td>
                <td>Giải thích theo <strong>NIST SP 800-82 Rev. 3</strong>: SCADA thuộc vùng <strong>OT</strong> ưu tiên An toàn &amp; Sẵn sàng vận hành (A-I-C), phải cách ly qua DMZ/Data Diode với mạng IT; còn tài khoản cá nhân riêng đảm bảo truy vết trách nhiệm (<em>Audit Trail</em>) và nguyên tắc đặc quyền tối thiểu.</td>
              </tr>
              <tr>
                <td class="mono">Q5</td>
                <td><strong>TBA và PBA khác nhau thế nào? Sếp tài chính quan tâm chỉ số nào hơn?</strong></td>
                <td>Theo <strong>IEC 61400-26-1:2019</strong>, TBA đo % thời gian sẵn sàng còn PBA đo % sản lượng khả dụng. Sếp tài chính quan tâm <strong>PBA</strong> hơn vì dừng máy 1 ngày mùa gió Đông Bắc (T12) mất doanh thu gấp <strong>3,8 lần</strong> mùa gió thấp (T04–T06).</td>
              </tr>
              <tr>
                <td class="mono">Q6</td>
                <td><strong>Em hiểu gì về cắt giảm lưới ở Gia Lai và cơ chế DPPA mới?</strong></td>
                <td>Nêu đúng tên <strong>NSMO</strong> (tách từ A0 tháng 08/2024) điều độ lưới 220kV Pleiku 2 – Krông Buk; cắt giảm tập trung T11–T02 do lệch pha cung-cầu Tây Nguyên; và cập nhật đúng <strong>NĐ 57/2025 &amp; NĐ 243/2026</strong> về DPPA (mô hình đường dây riêng đã gỡ trần giá &amp; mô hình lưới quốc gia dùng hợp đồng CfD).</td>
              </tr>
              <tr>
                <td class="mono">Q7</td>
                <td><strong>Nếu được giao đề tài cải tiến nhỏ trong 90 ngày, em sẽ chọn làm gì?</strong></td>
                <td>Chọn bài toán nhỏ, đo được ROI ngay và an toàn dữ liệu: ví dụ <em>"Xây cổng kiểm định tự động (Excel/Python) cho báo cáo dữ liệu vận hành định kỳ kết hợp chuẩn hóa SOP và bảng theo dõi ngoại lệ"</em> — giúp giảm thời gian đối chiếu thủ công và triệt tiêu lỗi đơn vị/trùng dòng.</td>
              </tr>
              <tr>
                <td class="mono">Q8</td>
                <td><strong><em>(Câu hỏi bẫy Mục 5 JD)</em> Sếp cần gấp báo cáo trong 1 giờ nhưng còn 20 dòng sai lệch chưa xác minh xong, em làm gì?</strong></td>
                <td><strong>Tuyệt đối không đánh đổi chất lượng hay bảo mật để lấy tiến độ.</strong> Cách xử lý chuyên nghiệp: (1) Báo cáo ngay tình trạng và phạm vi 20 dòng lỗi cho người hướng dẫn; (2) Gửi bản tạm tính tách riêng 20 dòng đó kèm <em>Audit Log</em> ghi rõ giả định/giới hạn; (3) Chỉ chốt bản chính thức sau khi chuyên viên xác minh.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    },
  ],

  quiz: [
    { q: '1. Một tua-bin Vestas V150-4.2MW tại Nhơn Hòa 1 có sản lượng tối đa vật lý trong 1 ngày (24h) là khoảng bao nhiêu?', opts: ['42,0 MWh', '100,8 MWh', '420,0 MWh', '1.008,0 MWh'], ans: 1, exp: '4,2 MW × 24 giờ = 100,8 MWh/ngày — quy tắc vật lý dùng để bắt lỗi nhập nhầm kWh vào cột MWh. (Nguồn: Vestas V150-4.2MW & emi.com.vn)' },
    { q: '2. Theo phương trình khí động học P = 0,5·ρ·A·v³·Cp, nếu tốc độ gió tăng 10% (trong vùng 2 Power Curve) thì năng lượng gió tăng khoảng bao nhiêu?', opts: ['Tăng 10%', 'Tăng 21%', 'Tăng ~33,1%', 'Không đổi'], ans: 2, exp: 'Công suất tỷ lệ lập phương tốc độ gió: (1,1)³ = 1,331 (+33,1%). Ngoài ra ở cao nguyên Gia Lai (600–800m), mật độ khí ρ thấp hơn ~7–9% nên cần hiệu chỉnh mật độ khí. (Nguồn: NREL & IRENA)' },
    { q: '3. Cách tính Capacity Factor (CF%) cả năm nào là CHÍNH XÁC nhất khi làm báo cáo quản trị?', opts: ['Lấy trung bình cộng (AVERAGE) cột CF% của từng ngày', 'SUM(Sản lượng phát thực tế MWh) / SUM(Công suất đặt MW × Số giờ)', 'Lấy sản lượng tháng cao nhất chia công suất đặt', 'Lấy Availability (%) nhân tốc độ gió trung bình'], ans: 1, exp: 'Capacity Factor phải tính bằng tổng trọng số để tránh sai lệch do số ngày khác nhau giữa các tháng (28/30/31) hoặc các bản ghi bị cách ly. (Nguồn: IRENA & NREL)' },
    { q: '4. Theo chuẩn IEC 61400-26-1:2019, vì sao Production-based Availability (PBA) quan trọng hơn Time-based Availability (TBA) về mặt tài chính?', opts: ['Vì PBA dễ tính hơn trên Excel', 'Vì dừng máy 1 ngày vào mùa gió mạnh (T12) gây mất doanh thu gấp 3–4 lần so với mùa gió thấp (T05)', 'Vì TBA không áp dụng cho tua-bin Vestas', 'Vì PBA bao gồm cả chi phí thuê đất'], ans: 1, exp: 'TBA chỉ đo % thời gian sẵn sàng, còn PBA đo % sản lượng thực tế so với khả dụng — phản ánh trực tiếp tổn thất dòng tiền theo mùa gió. (Nguồn: IEC 61400-26-1:2019)' },
    { q: '5. Trong Project Finance điện gió, ngân hàng thường dùng kịch bản sản lượng nào để thẩm định tỷ số trả nợ DSCR?', opts: ['P10 (lạc quan nhất)', 'P50 (trung vị)', 'P90 (thận trọng — 90% xác suất đạt/vượt)', 'Sản lượng tháng cao nhất năm'], ans: 2, exp: 'P90 luôn THẤP hơn P50 vì yêu cầu độ chắc chắn đạt được tới 90%; bên cho vay dùng P90 để kiểm tra DSCR ≥ 1,20x–1,30x nhằm đảm bảo khả năng trả nợ gốc & lãi vay. (Nguồn: NREL & IRENA)' },
    { q: '6. Vì sao sản lượng thanh toán tại công-tơ ranh giới (EPTC) thường thấp hơn tổng sản lượng đo tại đầu cực 24 tua-bin SCADA khoảng 2–3%?', opts: ['Do SCADA tính sai đơn vị', 'Do tổn thất điện năng trên cáp ngầm 33kV, máy biến áp 33/220kV và đường dây đấu nối 220kV', 'Do thuế VAT trừ vào sản lượng', 'Do nhân viên vận hành nhập thiếu'], ans: 1, exp: 'Trong chuỗi tổn thất Gross → Net Waterfall, điện từ đầu cực tua-bin phải qua cáp 33kV, TBA 33/220kV và đường dây 220kV (~5km) mới tới công-tơ ranh giới thanh toán. (Nguồn: IRENA)' },
    { q: '7. Đơn vị nào hiện chịu trách nhiệm điều độ hệ thống điện và gửi lệnh cắt giảm (AGC) tại Việt Nam sau tháng 08/2024?', opts: ['Vẫn là A0 trực thuộc EVN', 'NSMO (tách từ A0 trực thuộc Bộ Công Thương)', 'EVNNPT', 'Sở Công Thương tỉnh Gia Lai'], ans: 1, exp: 'Theo QĐ 752/QĐ-TTg & QĐ 353/QĐ-UBQLV (08/2024), Trung tâm Điều độ HTĐ Quốc gia (A0) đã tách khỏi EVN thành NSMO trực thuộc Bộ Công Thương. (Nguồn: Chinhphu.vn)' },
    { q: '8. Nhà máy điện gió Nhơn Hòa 1 đạt COD ngày 14–22/10/2021 thuộc diện áp dụng cơ chế giá điện nào?', opts: ['Khung giá chuyển tiếp QĐ 21/QĐ-BCT (1.587,12 VNĐ/kWh)', 'Giá FIT điện gió trên bờ 8,5 US cents/kWh trong 20 năm (QĐ 39/2018/QĐ-TTg)', 'Bắt buộc bán 100% qua DPPA đường dây riêng', 'Giá bán lẻ điện sinh hoạt bậc thang'], ans: 1, exp: 'Vì COD trước mốc 01/11/2021, dự án điện gió trên bờ đủ điều kiện hưởng FIT 8,5 US cents/kWh trong 20 năm theo QĐ 39/2018/QĐ-TTg. (Nguồn: emi.com.vn & QĐ 39/2018)' },
    { q: '9. Trong mô hình DPPA qua Lưới điện Quốc gia (NĐ 57/2025 & NĐ 243/2026), nhà máy gió và khách hàng lớn khóa giá điện bằng công cụ hợp đồng nào?', opts: ['Hợp đồng mua bán điện sinh hoạt', 'Hợp đồng kỳ hạn thanh toán chênh lệch (CfD) so với giá thị trường giao ngay SMP', 'Hợp đồng thuê đất', 'Biên bản ghi nhớ không ràng buộc giá'], ans: 1, exp: 'Trong Virtual DPPA, nguồn gió bán 100% lên thị trường giao ngay VWEM nhận giá SMP, đồng thời ký hợp đồng CfD với khách hàng lớn để bù trừ chênh lệch (Pc - SMP). (Nguồn: GV Lawyers 2026)' },
    { q: '10. Theo khung NIST AI RMF 1.0, 4 chức năng cốt lõi để quản trị rủi ro AI là gì?', opts: ['Plan – Do – Check – Act', 'Govern – Map – Measure – Manage', 'Extract – Transform – Load – Visualize', 'Prompt – Generate – Copy – Publish'], ans: 1, exp: 'NIST AI RMF 1.0 (NIST AI 100-1) tổ chức quản trị rủi ro AI theo 4 trụ cột: Govern (Quản trị), Map (Lập bản đồ), Measure (Đo lường) và Manage (Kiểm soát). (Nguồn: nist.gov)' },
    { q: '11. Theo Mô hình Purdue & NIST SP 800-82 Rev. 3, thành phần nào tách biệt vùng OT/SCADA (Level 0–3) với vùng IT/AI Analytics (Level 4–5)?', opts: ['Wi-Fi công cộng', 'Vùng đệm DMZ / Firewall / Data Diode một chiều (Level 3.5)', 'Tài khoản Excel dùng chung', 'USB cá nhân'], ans: 1, exp: 'Hệ thống OT/SCADA ưu tiên An toàn & Sẵn sàng (A-I-C) nên phải tách biệt bằng DMZ/Data Diode một chiều; thực tập sinh chỉ làm việc ở Level 4–5 trên dữ liệu được cấp phép. (Nguồn: NIST SP 800-82 Rev. 3)' },
    { q: '12. Sếp cần gấp báo cáo trong 1 giờ nhưng dữ liệu còn 20 dòng sai lệch chưa xác minh xong. Theo tinh thần Mục 5 JD TRANS-06, cách xử lý đúng nhất là gì?', opts: ['Tự điền số trung bình để kịp nộp đúng giờ', 'Xóa 20 dòng lỗi đi cho bảng sạch đẹp', 'Báo ngay người hướng dẫn, tách riêng 20 dòng vào Audit Log kèm lưu ý bản tạm tính — không đánh đổi chất lượng lấy tiến độ', 'Tự đăng nhập SCADA kiểm tra lại'], ans: 2, exp: 'Mục 5 JD TRANS-06 quy định rõ: "không đánh đổi an toàn, bảo mật hoặc chất lượng để đạt tiến độ". Minh bạch sai lệch và trình người hướng dẫn là chuẩn mực nghề nghiệp bắt buộc.' },
  ],
};

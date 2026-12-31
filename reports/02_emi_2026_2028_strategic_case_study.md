# Case Study Chiến lược: Giải Bài toán Tăng trưởng 3,6× của EMI (105 MW → 377 MW · 6.610 Tỷ VNĐ) bằng Tái cơ cấu Dữ liệu & AI Có kiểm soát

> **Người thực hiện:** Ứng viên vị trí **TRANS-06 — Thực tập sinh Chuyển đổi số và AI (*Business Transformation & AI Intern*)**  
> **Đơn vị mục tiêu:** Ban Tái cơ cấu và Chuyển đổi AI — Công ty Cổ phần Đầu tư EMI (`https://emi.com.vn`)  
> **Ngày tổng hợp & tra cứu nguồn công khai:** 30/12/2026  
> **Cam kết bảo mật (Tuân thủ Mục 3 JD):** Toàn bộ dữ liệu công ty/dự án dưới đây trích từ **nguồn công khai** (website EMI, Báo Đầu Tư, VnEconomy, VietnamPlus, Nhà Đầu Tư, Vietstock, Thời báo Tài chính VN). Mọi số liệu vận hành theo ngày/tháng, chi phí O&M và mô hình tài chính mô phỏng là **100% giả lập (Simulated · Zero-SCADA)**, không truy cập dữ liệu mật hay tài khoản nội bộ.

---

## 1. Executive Summary (Tóm tắt 1 Trang cho Ban Tái cơ cấu)

### Câu hỏi trung tâm: *Tại sao EMI lập "Ban Tái cơ cấu và Chuyển đổi AI" vào năm 2026?*
Từ tháng 04/2026, **Liên danh CTCP Đầu tư EMI – CTCP Điện gió Nhơn Hòa 1 – CTCP Năng lượng Nhơn Hòa 2** được UBND tỉnh Gia Lai chấp thuận đầu tư thêm **5 dự án mới tổng công suất 272 MW với tổng mức đầu tư ~6.610 tỷ VNĐ** — đẩy quy mô danh mục EMI từ **105 MW đang vận hành** lên **377 MW (tăng gấp ~3,6 lần)** trong giai đoạn 2026–2028.

Bước nhảy này đồng thời tạo ra **4 áp lực sống còn** mà bộ máy vận hành theo Excel thủ công của giai đoạn 100 MW FIT cố định không còn đáp ứng được:

| # | "Điểm đau" thực tế của EMI (2026–2028) | Hệ quả nếu không tái cơ cấu | Trụ cột giải pháp TRANS-06 |
|---|---|---|---|
| **1** | **Đứt gãy quản trị & dữ liệu đa SPV** (EMI, NH1, NH2, SPV mới *Nhơn Hòa Thịnh Vượng*) | Báo cáo hợp nhất sai lệch (+187,94% trong mô phỏng nếu thiếu Data Quality Gate), lệch tiến độ giữa kế toán – dự toán – O&M | **Trụ cột 1:** Multi-SPV Data & CAPEX Control Tower (7-Rule Gate + SQLite + `BM-TRANS-01..04`) |
| **2** | **Lằn ranh đỏ 12 tháng (QĐ UBND Gia Lai)** trên ~6.610 tỷ VNĐ CAPEX | Chậm chuẩn bị đầu tư sau 12 tháng (04/2027) có nguy cơ bị xem xét thu hồi dự án; trễ COD 6 tháng đội lãi vay & mất dòng tiền | **Trụ cột 1:** PMO 12-Month Critical Path Tracker & Cảnh báo vượt ngân sách EPC |
| **3** | **Chuyển dịch Hậu FIT + Đòn bẩy nợ 80% + Nghẽn lưới Gia Lai (>5.500 MW quy hoạch)** | Giá bán hậu FIT thấp hơn FIT 8,5 US¢/kWh; cắt giảm lưới mùa gió đỉnh 14,34% kéo DSCR dưới 1,15x (rủi ro đóng tài chính) | **Trụ cột 2:** Mô hình Tài chính Hợp nhất 377 MW (Cash-Cow FIT + Growth DPPA/BESS Nhơn Hòa 1A) |
| **4** | **Rủi ro dùng AI thiếu kiểm soát & biên giới bảo mật OT/SCADA** | AI bịa số, nhầm đơn vị kWh→MWh, nhầm cơ chế giá FIT vs. chuyển tiếp; lộ dữ liệu nội bộ/SCADA nếu nạp trực tiếp vào AI công khai | **Trụ cột 3:** Responsible AI Co-Pilot Zero-SCADA (4 use-case có chốt chặn SQL/SOP theo NIST AI RMF 1.0) |

---

## 2. Hồ sơ Toàn diện Hệ sinh thái EMI (100% Nguồn Công khai)

### 2.1. Cấu trúc Holding & Các Pháp nhân SPV chủ chốt

| Pháp nhân | Thành lập / Địa bàn | Quy mô vốn điều lệ (công khai) | Người đại diện / Vai trò liên quan | Ý nghĩa quản trị |
|---|---|---|---|---|
| **CTCP Đầu tư EMI** | 05/2021 · Tầng 11 Hồng Hà Center, 25 Lý Thường Kiệt, Hà Nội | Khởi điểm 50 tỷ → từng lên 1.262 tỷ → **~934–935 tỷ VNĐ** (01/2026) | TGĐ Nguyễn Thăng Long; gắn hệ sinh thái sáng lập ông Lê Thanh Hà & Phú Điền | Công ty mẹ / đầu mối liên danh, trụ sở tập trung Ban Tái cơ cấu & AI |
| **CTCP Điện gió Nhơn Hòa 1 (NH1)** | 07/07/2020 · Chư Pưh, Gia Lai | Khởi điểm 20 tỷ → **663 tỷ VNĐ** (08/2025) | GĐ Nguyễn Tiến Trung; cổ đông sáng lập gốc gồm Phú Điền (65%) | Chủ đầu tư Nhơn Hòa 1 (50 MW); đăng ký lao động tinh gọn, dùng chung vận hành |
| **CTCP Năng lượng Nhơn Hòa 2 (NH2)** | 07/07/2020 · Chư Pưh, Gia Lai | Khởi điểm 20 tỷ → **~748,7 tỷ VNĐ** (03/2026) | GĐ Nguyễn Đình Vinh | Chủ đầu tư Nhơn Hòa 2 (50 MW) & thành viên liên danh 2026 |
| **CTCP NLG Nhơn Hòa Thịnh Vượng (SPV mới)** | **14/05/2026** · Chư Pưh, Gia Lai | **340 tỷ VNĐ** (EMI 25%, NH1 35%, NH2 35%) | GĐ Nguyễn Đình Vinh | SPV kế thừa trực tiếp dự án **Điện gió Nhơn Hòa 4** (1.678 tỷ, QĐ 21/05/2026) |

**Tín hiệu tổ chức từ tuyển dụng công khai (`emi.com.vn` & TopCV 2026):** EMI đồng thời tuyển *Kế toán Dự án*, *Chuyên viên Dự toán*, *Trưởng phòng/GĐ Nhân sự* và **Thực tập sinh Ban Tái cơ cấu & Chuyển đổi AI (`TRANS-06`)** → khẳng định công ty đang **tái thiết kế hệ thống quản trị & chuẩn hóa dữ liệu dự án** ngay trước đợt giải ngân/khởi công cuối năm 2026.

### 2.2. Danh mục Tài sản Hợp nhất 377 MW (10 Dự án tại Tây Nguyên)

| Nhóm | Dự án | Công nghệ | Địa điểm | Công suất | Quy mô đất / CAPEX / Cơ chế giá | Trạng thái |
|---|---|---|---|---:|---|---|
| **Vận hành (105 MW)** | Nhơn Hòa 1 | Gió (12 × Vestas V150) | Ia Phang, Chư Pưh, Gia Lai | 50 MW | FIT 8,5 US¢/kWh · COD 14–22/10/2021 | Vận hành (Cash-Cow) |
| **Vận hành** | Nhơn Hòa 2 | Gió (12 × Vestas V150) | Chư Don, Chư Pưh, Gia Lai | 50 MW | FIT 8,5 US¢/kWh · COD 10/2021 | Vận hành (Cash-Cow) |
| **Vận hành** | Chư Sê 1, 2, 3 | ĐMT áp mái | Chư Sê, Gia Lai | 3 MWp | 3 × 1 MWp công nghiệp | Vận hành |
| **Vận hành** | Cường Quốc & Đại Phát | ĐMT áp mái | Đắk Tô, Kon Tum | 2 MWp | 2 × 1 MWp công nghiệp | Vận hành |
| **Pipeline 2026–2028 (272 MW)** | **ĐMT Nhơn Hòa 1A + BESS** | Solar + Pin lưu trữ | Xã Ia Le, Gia Lai | **49 MW** | 70 ha · **831 tỷ** · Hậu FIT / DPPA + BESS | Duyệt NĐT 04/2026 · Khởi công 11/2026 |
| **Pipeline** | **ĐMT Nhơn Hòa 1** | Solar | Xã Ia Le, Gia Lai | **49 MW** | 70 ha · **836 tỷ** · Hậu FIT / DPPA | Duyệt NĐT 04/2026 · COD 02/2028 |
| **Pipeline** | **ĐMT Nhơn Hòa 2** | Solar | Xã Ia Le, Gia Lai | **90 MW** | 135 ha · **1.545 tỷ** · Hậu FIT / DPPA | Duyệt NĐT 04/2026 · COD 02/2028 |
| **Pipeline** | **Điện gió Nhơn Hòa 3** | Wind | Ia Le & Chư Pưh, Gia Lai | **42 MW** | 27,3 ha · **1.720 tỷ** · Hậu FIT / DPPA | Duyệt NĐT 04/2026 · COD 08/2028 |
| **Pipeline** | **Điện gió Nhơn Hòa 4** | Wind (SPV Thịnh Vượng) | Ia Le & Chư Pưh, Gia Lai | **42 MW** | 27 ha · **1.678 tỷ** (20% VCSH, 80% vay) | Chuyển SPV 05/2026 · COD 02/2028 |

*Ghi chú công khai:* Tổng 3 nhà máy ĐMT Nhơn Hòa 1, 1A, 2 dự kiến đạt ~**345.715 MWh/năm** trên gần **275 ha** (VNA/VietnamPlus/VnEconomy, 04/2026). Tổng 2 dự án điện gió mới (~84 MW) ước tính ~**276.000 MWh/năm** (giả định CF ~37,5% tương đồng cụm Nhơn Hòa 1 & 2).

---

## 3. Chẩn đoán 4 Vấn đề Cốt lõi (Issue Tree)

1. **Multi-SPV Governance & Data Fragmentation (Quản trị & Dữ liệu phân mảnh):**
   - *Nguyên nhân gốc:* Mỗi dự án đặt tại một pháp nhân SPV riêng (NH1, NH2, Thịnh Vượng...), dùng chung nhân sự chủ chốt và kế toán/dự toán đang tuyển mới. Không có Master Data Code thống nhất giữa mã tài sản gió, ĐMT áp mái và dự án xây mới.
   - *Tác động:* Báo cáo tài chính – kỹ thuật bị độ trễ, dễ phát sinh trùng dòng, lệch đơn vị (`kWh` vs. `MWh` — minh chứng thực nghiệm làm sai **+187,94%** sản lượng thô).
2. **PMO Critical Path & Lằn ranh 12 Tháng (6.610 Tỷ VNĐ CAPEX):**
   - *Nguyên nhân gốc:* Quyết định của UBND tỉnh Gia Lai nêu rõ điều khoản **sau 12 tháng kể từ ngày phê duyệt (04/2027)** nếu không thực hiện chuẩn bị đầu tư / không đủ năng lực theo tiến độ có thể bị xem xét chấm dứt dự án; đồng thời **cấm chuyển nhượng / đổi cơ cấu sở hữu** khi chưa có chấp thuận bằng văn bản.
   - *Tác động:* Rủi ro chậm GPMB 275 ha đất ĐMT, chậm thỏa thuận đấu nối và hợp đồng PPA giai đoạn 05–10/2026 sẽ đẩy lùi khởi công T11/2026 → đội lãi vay thi công và hụt doanh thu.
3. **Kinh tế Hậu FIT, Cạnh tranh Lưới >5.500 MW tại Gia Lai & Đòn bẩy Nợ 80%:**
   - *Nguyên nhân gốc:* Tỉnh Gia Lai cập nhật **110 dự án nguồn điện (~5.501 MW)** vào quy hoạch; các tên tuổi lớn như VinEnergo, Trung Nam, SCI, Tài Tâm đều dồn vốn về Gia Lai → nguy cơ nghẽn lưới 220kV–500kV tiếp diễn (trong mô phỏng vận hành NH1 & NH2, T11–T02 chiếm tới **75,3%** lượng cắt giảm năm). Trong khi đó 272 MW mới không còn giá FIT ưu đãi và Nhơn Hòa 4 vay tới **80% (~1.342 tỷ VNĐ)**.
   - *Tác động:* Ở kịch bản bất lợi (giá 1.280 VNĐ/kWh, lãi suất 11%, cắt giảm 18%, trễ COD 6 tháng), tỷ số trả nợ **DSCR** toàn cụm 272 MW tụt xuống dưới ngưỡng an toàn ngân hàng (`1,10x`), gây áp lực đóng tài chính (*Financial Close*).
4. **Rủi ro Ứng dụng AI & An ninh Mạng OT/SCADA:**
   - *Nguyên nhân gốc:* Nhân sự thiếu khung kiểm chứng AI và thiếu SOP phân loại dữ liệu.
   - *Tác động:* Đưa nhầm dữ liệu PPA/CAPEX/SCADA lên công cụ AI công khai hoặc tin thẳng output AI (bịa ô trống, nhầm QĐ 21/2023 cho NH1 đã COD trước 01/11/2021).

---

## 4. Kiến trúc Giải pháp 3 Trụ cột (Transformation & AI Blueprint)

### Trụ cột 1 — Multi-SPV Data & CAPEX Control Tower
- **Chuẩn hóa Master Data 377 MW** (mã hóa `NH1-T01..12`, `NH2-T01..12`, `CS1..3`, `CQ1`, `DP1`, `NH-SOL-1A/1/2`, `NH-WND-3/4`) lưu trên mô hình bảng chuẩn hóa SQLite/SQL Read-Only (`clean_daily_ops`, `solar_rooftop_monthly`, `pipeline_projects_2026`).
- **Áp dụng Cổng Kiểm định 7-Rule** trước khi lên báo cáo tuần/tháng: phát hiện 100% lỗi `UNIT_MISMATCH_KWH`, `DUPLICATE_RECORD`, `MISSING_VALUE`, `PHYSICAL_IMPOSSIBILITY`, `RECONCILIATION_MISMATCH`, `INVALID_ASSET_OR_DATE`, `FORMAT_INCONSISTENCY`.
- **PMO Critical Path & EPC Budget-vs-Actual:** Theo dõi hàng tuần các mốc GPMB (275 ha Ia Le), thẩm định FS, đấu nối lưới, đàm phán PPA và mốc khóa 12 tháng (`15/04/2027`) trên bộ biểu mẫu chuẩn `BM-TRANS-01..04`.

### Trụ cột 2 — Mô hình Kinh tế Hợp nhất 377 MW (Cash-Cow FIT + Growth DPPA/BESS)
- **Tách bạch hai động cơ dòng tiền:**
  - *Cash-Cow (105 MW FIT hiện hữu):* Tối ưu Availability (đưa `NH2-T09` từ 89,65% và `NH1-T07` từ 92,42% về ≥97%), dời bảo trì định kỳ về T04–T06 (giảm tổn thất 3,8×), vệ sinh pin ĐMT áp mái Cường Quốc mùa khô T3–T4. Dùng dòng tiền ổn định bảo đảm thanh khoản cho vốn góp 20% (~1.322 tỷ VNĐ trên 272 MW mới).
  - *Growth Engine (272 MW Hậu FIT):* Tích hợp **BESS trên Nhơn Hòa 1A** làm bài học thí điểm dịch chuyển phụ tải (giảm cắt giảm trưa/gió đêm, tăng giá bán giờ cao điểm); chuẩn bị phương án **DPPA** theo **NĐ 57/2025 & NĐ 243/2026** (đã gỡ trần giá đường dây riêng và mở rộng khách hàng KCN/KCX) để giảm rủi ro phụ thuộc một người mua duy nhất.

### Trụ cột 3 — Responsible AI Co-Pilot (Zero-SCADA · NIST AI RMF 1.0)
Triển khai 4 use-case **đúng phạm vi dữ liệu văn phòng/ẩn danh**:
1. **Multi-SPV Data Audit Assistant:** Giải thích nguyên nhân dòng lỗi đã được Python gắn cờ (không tự sửa dữ liệu gốc).
2. **EPC/CAPEX Variance Summary Checker:** Soạn tóm tắt chênh lệch dự toán vs. thực chi (tối ưu cho Kế toán Dự án & Chuyên viên Dự toán) — luôn kèm SQL/Excel đối chiếu.
3. **Legal & PPA Citation Assistant:** Tra cứu nhanh điều khoản có trích nguồn & ngày hiệu lực (QĐ 39/2018, NĐ 57/2025, NĐ 243/2026, QĐ 768/QĐ-TTg, QĐ UBND Gia Lai 04/2026).
4. **PMO Meeting Minutes & Risk Escalation:** Tự động cấu trúc biên bản họp sang bảng Action Items có cột vai trò **RACI** và cờ leo thang rủi ro mốc 12 tháng.

---

## 5. Lộ trình Triển khai 2026–2028 & Phân tích Hiệu quả (ROI)

- **Giai đoạn 1 (0–3 tháng — Chuẩn hóa nền tảng):** Ban hành `SOP-TRANS-01`, bộ biểu mẫu `BM-TRANS-01..04`, Data Dictionary chung cho 4 pháp nhân SPV và bảng theo dõi mốc 12 tháng (`04/2027`).
- **Giai đoạn 2 (3–9 tháng — Tự động hóa & PMO số):** Đưa Pipeline 7-Rule (Python / Power Query) vào báo cáo định kỳ, kết nối Dashboard kiểm soát ngân sách EPC & giải ngân vốn vay 80% trên 5 dự án mới; theo dõi PR ĐMT & Availability gió tự động.
- **Giai đoạn 3 (9–18 tháng — Chuyển đổi AI & Hậu FIT):** Xây dựng công cụ RAG nội bộ tra cứu hợp đồng/pháp lý Zero-SCADA; sử dụng dữ liệu thí điểm BESS Nhơn Hòa 1A làm đầu vào tối ưu chào giá DPPA trước COD 2028.
- **Hiệu quả ước tính:** Rút ngắn ~**85%** thời gian lặp lại khi tổng hợp báo cáo (từ ~6 giờ/BC xuống ~55 phút/BC, tiết kiệm ~**490 giờ công/năm** cho đội nhóm 8 BC/tháng), đồng thời giảm rủi ro sai lệch báo cáo quản trị và hỗ trợ phát hiện sớm chậm tiến độ trước mốc thu hồi 12 tháng.

---

## 6. Kịch bản Thuyết trình Phỏng vấn 5 Phút & 10 Câu hỏi Phản biện Khó

### 6.1. Kịch bản Pitch 5 Phút (4 Nhịp)
- **Phút 0:00–1:00 (Bối cảnh chiến lược):** *"Em đã nghiên cứu EMI từ emi.com.vn và các quyết định đầu tư tháng 04–05/2026 tại Gia Lai. EMI đang tăng quy mô gấp 3,6 lần từ 105 MW lên 377 MW với ~6.610 tỷ CAPEX — nên em hiểu lý do Ban Tái cơ cấu & Chuyển đổi AI ra đời."*
- **Phút 1:00–2:30 (Chẩn đoán & Live Demo):** Mở **EMI WindOps Console** (`Tour 60s`): cho xem Power Curve `NH2-T09`, bấm chạy thử kiểm toán file bẩn 14 dòng (7 lỗi) và chạy `Q7` trên SQL Console sống hợp nhất 377 MW.
- **Phút 2:30–4:00 (Giải pháp 3 trụ cột & Simulator 272 MW):** Kéo thử thanh trượt Stress-Test trên tab **Case Study 377 MW** (cắt giảm lưới, lãi suất, giá hậu FIT, BESS, trễ COD) và chỉ ra rủi ro DSCR dưới 1,10x nếu không quản trị chặt.
- **Phút 4:00–5:00 (Khẳng định vị thế Thực tập sinh TRANS-06):** *"Em luôn giữ đúng ranh giới bảo mật Mục 3 JD — Zero-SCADA, chỉ đề xuất quy trình/công cụ trên dữ liệu mẫu, mọi kết quả AI đều kiểm chứng bằng SQL/Excel và trình Chuyên viên & Trưởng ban phê duyệt."*

### 6.2. 10 Câu hỏi Phản biện Khó & Cách Trả lời Chuẩn
*(Được tích hợp tương tác đầy đủ dạng accordion tại Tab **Case Study 377 MW** trên Web Console.)*

1. **Sao em biết EMI mở rộng 272 MW và lập SPV mới?** — Trích rõ các nguồn công khai 04–05/2026 (QĐ UBND Gia Lai, Báo Đầu Tư, VnEconomy, VietnamPlus, Vietstock) kèm giới hạn minh bạch: không dùng dữ liệu nội bộ.
2. **Với vai trò thực tập sinh, làm sao em giúp được bài toán 6.610 tỷ mà không vượt quyền?** — Chỉ rõ 4 đầu việc đúng JD: chuẩn hóa biểu mẫu Excel/SOP (`BM-TRANS-01..04`), kiểm định chất lượng dữ liệu mẫu, lập bảng theo dõi tiến độ PMO và thử nghiệm AI có kiểm chứng.
3. **Nếu cắt giảm lưới tại Gia Lai tăng lên 18% thì EMI nên làm gì?** — Tách 2 lớp: ngắn hạn tối ưu Availability tua-bin & dời lịch bảo trì sang T04–T06; trung–dài hạn đo lường hiệu quả BESS tại Nhơn Hòa 1A và nghiên cứu DPPA theo NĐ 57/2025 & 243/2026.
4. **Tại sao tách riêng SPV CTCP NLG Nhơn Hòa Thịnh Vượng cho Nhơn Hòa 4?** — Theo thực tiễn tài trợ dự án (*Project Finance*), tách SPV giúp cô lập rủi ro nợ vay 80% (~1.342 tỷ), minh bạch tỷ lệ góp vốn liên danh (EMI 25%, NH1 35%, NH2 35%) và đáp ứng điều kiện thế chấp tài sản riêng của ngân hàng.
5. **Làm sao kiểm soát để AI không bịa số khi đọc báo cáo dự toán/vận hành?** — Áp dụng mô hình *Deterministic First, AI Second*: luôn làm sạch & tính toán bằng Python/SQL/Excel trước, chỉ dùng AI để diễn giải/soạn nháp và bắt buộc kiểm chứng chéo (`BM-TRANS-02`).
6. **Khác biệt giữa dữ liệu em giả lập và dữ liệu thực tế cần lưu ý gì?** — Nêu rõ mọi giả định: tỷ giá 25.000 VNĐ/USD, FIT 8,5 US¢/kWh (gió) & 8,38 US¢/kWh (ĐMT áp mái), lãi suất 9%/năm, kỳ hạn vay 12 năm, hệ số CO2 0,7711 t/MWh — khi áp dụng thật phải thay bằng hợp đồng PPA & term-sheet ngân hàng được cấp quyền.
7. **Mốc 12 tháng (04/2027) của UBND Gia Lai đáng lo ở điểm nào nhất?** — Không chỉ là khởi công xây dựng mà là chuỗi pháp lý phụ thuộc lẫn nhau (thẩm định FS → GPMB 275 ha → đấu nối lưới → đàm phán PPA → đóng tài chính); trễ 1 mắt xích sẽ làm hiệu ứng domino.
8. **Tính bổ trợ Gió – Mặt trời trong danh mục EMI có lợi ích gì thực tế?** — Q2 Tây Nguyên gió yếu nhất (CF gió tụt ~17–21%) nhưng bức xạ GHI đạt đỉnh mùa khô (CF ĐMT ~19–21%), giúp san phẳng dòng tiền theo mùa — dù vậy cần quản trị thêm rủi ro bụi bẩn tấm pin (minh họa PR `CQ1` tụt T3–T4).
9. **Nếu được giao dữ liệu thật, bước đầu tiên em làm để bảo mật là gì?** — Kiểm tra phân quyền & phân loại dữ liệu (tuyệt đối không chạm SCADA/PII), xác nhận dùng tài khoản riêng (không tài khoản chung), ẩn danh hóa trước khi thử AI và tuân thủ SOP-TRANS-01.
10. **Sau kỳ thực tập, đầu ra cụ thể em để lại cho EMI là gì?** — Một bộ công cụ bàn giao ngay gồm: `SOP-TRANS-01`, bộ Excel 4 biểu mẫu chuẩn (`BM-TRANS-01..04`), pipeline Python kiểm định 7-Rule, truy vấn SQL đối chiếu KPI và báo cáo bài học AI có kiểm chứng.

---

## 7. Nguồn Tham chiếu & Ngày Tra cứu (30/12/2026)

| Nguồn | URL / Văn bản | Thông tin trích dẫn |
|---|---|---|
| Website chính thức EMI | https://emi.com.vn/vi/who-are-we/, `/nhon-hoa-1/`, `/nhon-hoa-2/`, `/category/recruit/` | Lịch sử thành lập 05/2021, 100 MW gió + 5 MW ĐMT áp mái, thông số 12 × Vestas V150, TBA 33/220kV, tin tuyển dụng |
| VnEconomy & VietnamPlus (04/2026) | https://en.vneconomy.vn/investors-approved-for-four-renewable-energy-projects-in-gia-lai.htm | 4 dự án 230 MW (~5.000 tỷ), 3 nhà máy ĐMT ~275 ha / ~345.715 MWh/năm, khởi công 11/2026, COD 2028 |
| Nhà Đầu Tư & Báo Đầu Tư (04/2026) | https://nhadautu.vn/chan-dung-lien-danh-lam-loat-du-an-dien-gio-dien-mat-troi-gan-5000-ty-tai-gia-lai-d104331.html | Cơ cấu vốn điều lệ EMI (~934 tỷ), NH1 (663 tỷ), NH2 (~748,7 tỷ), thông tin đại diện pháp luật |
| Vietstock / FiLi (05/2026) | https://vietstock.vn/2026/05/vi-sao-gia-lai-doi-nha-dau-tu-lam-dien-gio-nhon-hoa-4-tri-gia-1678-ty-768-1447574.htm | Dự án Điện gió Nhơn Hòa 4 (1.678 tỷ, 20% vốn góp = 335,6 tỷ), thành lập SPV Nhơn Hòa Thịnh Vượng (14/05/2026, vốn 340 tỷ: EMI 25%, NH1 35%, NH2 35%) |
| VietnamFinance (10/2026) | https://vietnamfinance.vn/do-von-vao-gia-lai-lam-nang-luong-tai-tao-cuoc-dua-cua-nhung-ong-lon-d151630.html | 110 dự án nguồn điện quy hoạch tại Gia Lai (5.501 MW) & cạnh tranh đầu tư năng lượng tái tạo |
| Quyết định UBND tỉnh Gia Lai (2026) | Tài liệu công khai `gialai.dcs.vn` | Điều khoản xem xét chấm dứt dự án sau 12 tháng nếu không triển khai đúng tiến độ |
| Pháp lý Điện lực VN | QĐ 39/2018/QĐ-TTg · QĐ 13/2020/QĐ-TTg · NĐ 57/2025 & NĐ 243/2026 · QĐ 768/QĐ-TTg | Cơ chế FIT, DPPA và Điều chỉnh Quy hoạch điện VIII |

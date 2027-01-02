# Case study: EMI tăng từ 105 MW lên 377 MW, dữ liệu và AI có thể hỗ trợ ở đâu?

> **Người thực hiện:** Trần Tuấn Anh — Ứng viên vị trí **TRANS-06 — Thực tập sinh Chuyển đổi số và AI (*Business Transformation & AI Intern*)** (`Analytics & Finance Translator`)  
> **Đơn vị mục tiêu:** Ban Tái cơ cấu và Chuyển đổi AI — Công ty Cổ phần Đầu tư EMI (`https://emi.com.vn`)  
> **Ngày rà soát & cập nhật nguồn công khai:** 02/01/2027  
> **Cam kết bảo mật (Tuân thủ Mục 3 JD):** Toàn bộ dữ liệu công ty/dự án dưới đây trích từ **nguồn công khai** (website EMI, cổng thông tin tỉnh Gia Lai `gialai.dcs.vn`, Quyết định khung giá Bộ Công Thương `QĐ 2945 & 2946/QĐ-BCT`, Báo Đầu Tư, VnEconomy, VietnamPlus, Nhà Đầu Tư, Vietstock, VietnamFinance). Mọi số liệu vận hành theo ngày/tháng, chi phí O&M và mô hình tài chính mô phỏng là **100% giả lập (Simulated · Zero-SCADA)**, không truy cập dữ liệu mật hay tài khoản nội bộ.

---

## 1. Executive Summary (Tóm tắt Điều hành cho Ban Tái cơ cấu)

### Câu hỏi trung tâm: *Khi danh mục tăng 3,6 lần, việc quản trị dữ liệu và kiểm soát dòng tiền dự án cần thay đổi gì?*

> **Sự kiện và suy luận:** quy mô, cơ cấu SPV, văn bản QĐ gốc NH1A và khung giá BCT 11/2026 lấy từ nguồn công khai. Bốn vấn đề bên dưới là **giả thuyết của ứng viên**, chưa được EMI xác nhận. Chưa tìm thấy nguồn công khai nào nêu lý do nội bộ EMI lập Ban Tái cơ cấu và Chuyển đổi AI.

Từ tháng 04/2026, **Liên danh CTCP Đầu tư EMI – CTCP Điện gió Nhơn Hòa 1 – CTCP Năng lượng Nhơn Hòa 2** được UBND tỉnh Gia Lai chấp thuận làm nhà đầu tư **5 dự án mới tổng công suất 272 MW với tổng mức đầu tư ~6.610 tỷ VNĐ** — đẩy quy mô danh mục EMI từ **105 MW đang vận hành** lên **377 MW (tăng gấp ~3,6 lần)** trong giai đoạn 2026–2028.

Trong đó, tin ngày 16–17/04/2026 nêu 4 dự án (230 MW, 4.932 tỷ đồng). Dự án thứ năm, **Điện gió Nhơn Hòa 4 (42 MW, 1.678 tỷ đồng, 27,3 ha)**, được Vietstock (28/05/2026) và Nhà Đầu Tư (31/05/2026) ghi nhận chấp thuận cho cùng liên danh ngày 15/04/2026 và giao cho **CTCP Năng lượng Gió Nhơn Hòa Thịnh Vượng** ngày 21/05/2026.

Các dữ kiện này dẫn tới **4 giả thuyết cần kiểm chứng với EMI**:

| # | Giả thuyết về khó khăn (2026–2028) | Hệ quả nếu không tái cơ cấu | Trụ cột giải pháp TRANS-06 |
|---|---|---|---|
| **1** | **Đứt gãy quản trị & dữ liệu đa SPV** (EMI, NH1, NH2, SPV *Nhơn Hòa Thịnh Vượng* 340 tỷ: `25%–40%–35%`) | Báo cáo hợp nhất sai lệch (+187,94% trong mô phỏng nếu thiếu Data Quality Gate), lệch tiến độ giữa kế toán – dự toán – O&M | **Trụ cột 1:** Multi-SPV Data & CAPEX Control Tower (7-Rule Gate + SQLite + `BM-TRANS-01..04`) |
| **2** | **Tiến độ gấp & điều khoản 12 tháng trên ~6.610 tỷ VNĐ CAPEX** | QĐ gốc UBND tỉnh Gia Lai (ĐMT Nhơn Hòa 1A) nêu xem xét chấm dứt sau 12 tháng nếu không triển khai đúng tiến độ đăng ký; trễ COD 6 tháng đội ~139 tỷ IDC | **Trụ cột 1:** Bảng theo dõi PMO Critical Path & cảnh báo vượt ngân sách EPC |
| **3** | **Khung giá hậu FIT 11/2026 + Đòn bẩy nợ 80% + Nghẽn lưới Gia Lai (>5.500 MW)** | Theo QĐ 2945 & 2946/QĐ-BCT (05/11/2026), DSCR cơ sở chỉ ~**1,24x** (nợ 80%, 15 năm, 8,25%); nghẽn lưới 16% + trễ 6T kéo DSCR xuống **0,88x** | **Trụ cột 2:** Mô hình Project Finance CFADS/DSCR 377 MW (Cash-Cow FIT + DPPA/BESS có tính đủ CAPEX pin) |
| **4** | **Rủi ro dùng AI thiếu kiểm chứng & biên giới bảo mật OT/SCADA** | AI tự cộng sai (T1), tự điền 65 MWh vào ô trống (K1), nhầm nhãn dữ liệu khi thiếu từ điển (S6) | **Trụ cột 3:** Responsible AI Co-Pilot Zero-SCADA (4 use-case có chốt chặn SQL/SOP theo NIST AI RMF 1.0) |

---

## 2. Hồ sơ Hệ sinh thái EMI (Nguồn Công khai)

### 2.1. Cấu trúc Holding & Các Pháp nhân SPV chủ chốt

| Pháp nhân | Thành lập / Địa bàn | Quy mô vốn điều lệ (công khai) | Người đại diện / Vai trò liên quan | Ý nghĩa quản trị |
|---|---|---|---|---|
| **CTCP Đầu tư EMI** | 05/2021 · Tầng 11 Hồng Hà Center, 25 Lý Thường Kiệt, Hà Nội | Khởi điểm 50 tỷ → từng lên 1.262 tỷ → **~934–935 tỷ VNĐ** (01/2026) | TGĐ Nguyễn Thăng Long; gắn hệ sinh thái sáng lập ông Lê Thanh Hà & Phú Điền | Công ty mẹ / đầu mối liên danh, trụ sở Ban Tái cơ cấu & AI |
| **CTCP Điện gió Nhơn Hòa 1 (NH1)** | 07/07/2020 · Chư Pưh, Gia Lai | Khởi điểm 20 tỷ → **663 tỷ VNĐ** (08/2025) | GĐ Nguyễn Tiến Trung; cổ đông sáng lập gốc gồm Phú Điền (65%) | Chủ đầu tư Nhơn Hòa 1 (50 MW) & **góp 40% (136 tỷ)** vào SPV Thịnh Vượng |
| **CTCP Năng lượng Nhơn Hòa 2 (NH2)** | 07/07/2020 · Chư Pưh, Gia Lai | Khởi điểm 20 tỷ → **~748,7 tỷ VNĐ** (03/2026; VNF ghi 7.478 nghi lỗi dấu phẩy) | GĐ Nguyễn Đình Vinh | Chủ đầu tư Nhơn Hòa 2 (50 MW) & **góp 35% (119 tỷ)** vào SPV Thịnh Vượng |
| **CTCP Năng lượng Gió Nhơn Hòa Thịnh Vượng (SPV mới)** | **14/05/2026** · Chư Pưh, Gia Lai | **340 tỷ VNĐ**: **EMI 25% (85 tỷ) · NH1 40% (136 tỷ) · NH2 35% (119 tỷ)** = **100%** | GĐ Nguyễn Đình Vinh | SPV kế thừa trực tiếp dự án **Điện gió Nhơn Hòa 4** (1.678 tỷ, 27,3 ha, QĐ 21/05/2026) |

**Tín hiệu tổ chức từ tuyển dụng công khai (`emi.com.vn` & TopCV 2026):** EMI đồng thời tuyển *Kế toán Dự án*, *Chuyên viên Dự toán*, *Trưởng phòng/GĐ Nhân sự* và **Thực tập sinh Ban Tái cơ cấu & Chuyển đổi AI (`TRANS-06`)** → cho thấy nhu cầu chuẩn hóa hệ thống quản trị, đối soát dự toán và dữ liệu dự án ngay trong giai đoạn chuẩn bị đầu tư – triển khai 2026–2027.

### 2.2. Danh mục Tài sản Hợp nhất 377 MW (10 Dự án tại Tây Nguyên)

| Nhóm | Dự án | Công nghệ | Địa điểm | Công suất | Quy mô đất / CAPEX / Khung giá tham chiếu | Trạng thái |
|---|---|---|---|---:|---|---|
| **Vận hành (105 MW)** | Nhơn Hòa 1 | Gió (12 × Vestas V150) | Ia Phang, Chư Pưh, Gia Lai | 50 MW | FIT 8,5 US¢/kWh · COD 14–22/10/2021 | Vận hành (Cash-Cow) |
| **Vận hành** | Nhơn Hòa 2 | Gió (12 × Vestas V150) | Chư Don, Chư Pưh, Gia Lai | 50 MW | FIT 8,5 US¢/kWh · COD 10/2021 | Vận hành (Cash-Cow) |
| **Vận hành** | Chư Sê 1, 2, 3 | ĐMT áp mái | Chư Sê, Gia Lai | 3 MWp | 3 × 1 MWp công nghiệp | Vận hành |
| **Vận hành** | Cường Quốc & Đại Phát | ĐMT áp mái | Đắk Tô, Kon Tum | 2 MWp | 2 × 1 MWp công nghiệp | Vận hành |
| **Pipeline 2026–2028 (272 MW)** | **ĐMT Nhơn Hòa 1A + BESS** | Solar + Pin tích trữ | Xã Ia Le, Gia Lai | **49 MW** | 70 ha · **831 tỷ** · QĐ 2946/QĐ-BCT (có BESS): **1.469,90 đ/kWh** | Duyệt NĐT 04/2026 · Có QĐ gốc Gia Lai (mốc 12T) · COD 02/2028 hoặc 08/2028 ⚠ |
| **Pipeline** | **ĐMT Nhơn Hòa 1** | Solar | Xã Ia Le, Gia Lai | **49 MW** | 70 ha · **836 tỷ** · QĐ 2946/QĐ-BCT (không BESS): **1.293,17 đ/kWh** | Duyệt NĐT 04/2026 · COD 02/2028 hoặc 08/2028 ⚠ |
| **Pipeline** | **ĐMT Nhơn Hòa 2** | Solar | Xã Ia Le, Gia Lai | **90 MW** | 135 ha · **1.545 tỷ** · QĐ 2946/QĐ-BCT (không BESS): **1.293,17 đ/kWh** | Duyệt NĐT 04/2026 · COD 02/2028 hoặc 08/2028 ⚠ |
| **Pipeline** | **Điện gió Nhơn Hòa 3** | Wind | Ia Le & Chư Pưh, Gia Lai | **42 MW** | 27,3 ha · **1.720 tỷ** · QĐ 2945/QĐ-BCT: **1.893,61 đ/kWh** | Duyệt NĐT 04/2026 · COD 02/2028 hoặc 08/2028 ⚠ |
| **Pipeline** | **Điện gió Nhơn Hòa 4** | Wind (SPV Thịnh Vượng) | Ia Le & Chư Pưh, Gia Lai | **42 MW** | **27,3 ha** · **1.678 tỷ** (20% VCSH = 335,6 tỷ, 80% vay) · QĐ 2945: **1.893,61 đ/kWh** | Chuyển SPV 05/2026 · COD 02/2028 |

⚠ *Các báo nêu ngày vận hành khác nhau:* Báo Đầu tư, báo Pháp luật Việt Nam và Người Quan Sát ghi 02/2028; Việt Nam News, VnExpress và VnEconomy ghi 08/2028. Tính đến ngày 02/01/2027, chưa tìm thấy thông cáo công khai xác nhận đã khởi công; cần đối chiếu quyết định gốc của cả 5 dự án.

*Ghi chú sản lượng P50:* Cụm 3 nhà máy ĐMT Nhơn Hòa 1, 1A, 2 dự kiến ~**345.715 MWh/năm** trên gần **275 ha** (VNA/VietnamPlus/VnEconomy, 04/2026). Cụm 2 nhà máy điện gió mới (84 MW) giả định P50 ~**276.000 MWh/năm** (CF ~37,5% tương đồng Nhơn Hòa 1 & 2). Tổng trước cắt giảm: **621.715 MWh/năm**.

---

## 3. Phân tích Bốn Giả thuyết Trọng tâm (Issue Tree)

1. **Multi-SPV Governance & Data Fragmentation (Quản trị & Dữ liệu phân mảnh):**
   - *Nguyên nhân gốc:* Hai nhà máy đang chạy (NH1, NH2) nắm trực tiếp **75%** vốn SPV Nhơn Hòa Thịnh Vượng (NH1: 40%, NH2: 35%), bên cạnh EMI (25%). Không có Master Data Code thống nhất giữa tài sản gió, ĐMT áp mái và dự án xây mới rất dễ gây trùng bản ghi hoặc sai lệch khi hợp nhất.
   - *Tác động:* Minh họa trên 8.794 dòng giả lập cho thấy chỉ 18 lỗi nhập nhầm `kWh` vào `MWh` và 34 dòng trùng đủ thổi phồng sản lượng **+187,94%**.
2. **PMO Critical Path, Điều khoản 12 Tháng & Tiến độ 2026–2028 (6.610 Tỷ VNĐ CAPEX):**
   - *Căn cứ pháp lý đã xác thực:*
     - Báo Đầu tư (16/04/2026) nêu UBND tỉnh **không cho chuyển nhượng dự án hoặc phần vốn góp** khi chưa có chấp thuận bằng văn bản.
     - Văn bản **Quyết định gốc của UBND tỉnh Gia Lai** công bố trên cổng thông tin tỉnh ([`gialai.dcs.vn/DocFile/Document/file_17751993761.pdf`](https://gialai.dcs.vn/DocFile/Document/file_17751993761.pdf), dự án **ĐMT Nhơn Hòa 1A + BESS**, căn cứ `QĐ 243/QĐ-UBND` ngày `16/01/2026`) quy định nguyên văn: *"Sau 12 tháng kể từ ngày phê duyệt kết quả lựa chọn nhà đầu tư, Nhà đầu tư không thực hiện công tác chuẩn bị đầu tư, thực hiện đầu tư hoặc không có khả năng thực hiện dự án theo tiến độ đăng ký... sẽ bị xem xét chấm dứt dự án theo quy định."*
     - *Khoanh vùng kỷ luật:* Điều khoản 12 tháng đã được xác thực trên văn bản gốc của **ĐMT Nhơn Hòa 1A + BESS**; **4 dự án còn lại cần thu thập quyết định gốc tương ứng** trước khi khẳng định điều khoản giống hệt.
   - *Tác động:* GPMB gần 275 ha đất ĐMT và 27,3 ha gió (NH4), đấu nối và PPA dồn cục; trễ COD 6 tháng làm phát sinh **~138,8 tỷ VNĐ lãi vay xây dựng (IDC)** vốn hóa trong mô hình.
3. **Kinh tế Hậu FIT theo Khung giá BCT Tháng 11/2026 & Đòn bẩy Nợ 80%:**
   - *Căn cứ giá trần mới nhất (05/11/2026, khu vực Miền Trung gồm Gia Lai, chưa VAT):*
     - **QĐ 2945/QĐ-BCT:** Điện gió trong đất liền Miền Trung = **`1.893,61 đ/kWh`** (NH3 + NH4 = 84 MW, `276.000 MWh/năm`).
     - **QĐ 2946/QĐ-BCT:** ĐMT mặt đất Miền Trung **không BESS** = **`1.293,17 đ/kWh`** (NH1 + NH2 = 139 MW, `255.615 MWh/năm`); **có BESS** (≥ 10% CS × 2h) = **`1.469,90 đ/kWh`** (NH1A = 49 MW, `90.100 MWh/năm`).
     - Doanh thu trần 100% trước cắt giảm: **`985,63 tỷ VNĐ/năm`** (giá trần bình quân gia quyền = **`1.585,34 đ/kWh`**).
   - *Mô hình Project Finance (80% nợ, kỳ hạn 15 năm, cầu nối `EBITDA → Thuế TNDN ưu đãi & MRA 4,5% → CFADS → DSCR`):*
     - **Kịch bản cơ sở (100% trần BCT, lãi 8,25%, cắt giảm 6,0%, không lắp thêm BESS ngoài 10 MWh sẵn có của NH1A):** `CAPEX 6.610 tỷ` · `CFADS 777,2 tỷ` · `ADS 627,3 tỷ` → **`DSCR = 1,24x`** (*Khả thi nhưng biên mỏng sát ngưỡng mục tiêu 1,25x*).
     - **Thử nghiệm nhạy cảm BESS không có DPPA (+15 MW / 30 MWh pin LFP = +180 tỷ CAPEX):** `CFADS` tăng +6,3 tỷ nhưng `ADS` tăng +17,0 tỷ → **`DSCR giảm nhẹ về 1,22x`** (chứng minh BESS không phải "bữa trưa miễn phí").
     - **Kịch bản bất lợi (92% trần, lãi 10,5%, cắt giảm 16,0%, trễ COD 6T [+138,8 tỷ IDC]):** `CFADS 639,2 tỷ` · `ADS 730,2 tỷ` → **`DSCR = 0,88x`** (*Vỡ cam kết trả nợ*).
     - **Kịch bản DPPA + BESS mở rộng (108% trần bình quân, lãi 8,0%, cắt giảm 6,0%, +15 MW / 30 MWh BESS [+180 tỷ CAPEX]):** `CAPEX 6.790 tỷ` · `CFADS 846,4 tỷ` · `ADS 634,6 tỷ` → **`DSCR = 1,33x`** (*Đạt chuẩn đóng tài chính ≥ 1,25x*).
4. **Rủi ro Ứng dụng AI & An ninh Mạng OT/SCADA:**
   - Thực nghiệm 21 câu hỏi thật chứng minh nếu không có chốt chặn SQL/SOP và từ điển dữ liệu, mô hình nhẹ tự cộng sai (T1), tự bịa 65 MWh vào ô trống (K1) và đoán sai nhãn dừng máy (S6).

---

## 4. Kiến trúc Giải pháp 3 Trụ cột (Transformation & AI Blueprint)

### Trụ cột 1 — Multi-SPV Data & CAPEX Control Tower
- **Chuẩn hóa Master Data 377 MW** (mã hóa `NH1-T01..12`, `NH2-T01..12`, `CS1..3`, `CQ1`, `DP1`, `NH-SOL-1A/1/2`, `NH-WND-3/4`) trên SQLite Read-Only (`clean_daily_ops`, `solar_rooftop_monthly`, `pipeline_projects_2026`).
- **Cổng kiểm định 7-Rule** trước khi lên báo cáo tuần/tháng (cách ly dòng thiếu, đổi kWh→MWh, chặn trùng khóa, kiểm tra cân bằng năng lượng).
- **Theo dõi tiến độ & EPC Budget-vs-Actual:** quản lý mốc GPMB (~275 ha ĐMT + 27,3 ha NH4), thẩm định FS, đấu nối, PPA và mốc kiểm soát 12 tháng (`15/04/2027`, đã xác thực pháp lý trên QĐ gốc NH1A; 4 dự án còn lại áp dụng tạm thời cho tới khi có QĐ gốc).

### Trụ cột 2 — Mô hình Kinh tế Hợp nhất 377 MW (Cash-Cow FIT + QĐ 2945/2946 & DPPA/BESS)
- *Cash-Cow (105 MW FIT hiện hữu):* Đưa `NH2-T09` (89,65%) và `NH1-T07` (92,42%) về ≥ 97%, dời bảo trì định kỳ về T04–T06 (giảm tổn thất ~3,8×), vệ sinh pin ĐMT áp mái Cường Quốc mùa khô T3–T4. Làm rõ chi phí OPEX mô phỏng cụm 100 MW (`94,0 tỷ` = `43,94 tỷ` O&M kỹ thuật trực tiếp trong SQLite DB + `~50,06 tỷ` bảo hiểm, thuê đất, quản lý SPV và dự phòng).
- *Growth Engine (272 MW Hậu FIT):* Định giá đúng CAPEX/OPEX BESS (+12 tỷ/MW LFP 2h, 1,5%/năm OPEX) và so sánh khung giá trần `QĐ 2945 & 2946/QĐ-BCT (05/11/2026)` với cơ chế **DPPA đường dây riêng** (`NĐ 57/2025` & `NĐ 243/2026`) để bảo vệ DSCR ≥ 1,25x.

### Trụ cột 3 — Responsible AI Co-Pilot (Zero-SCADA · NIST AI RMF 1.0)
1. **Multi-SPV Data Audit Assistant:** Giải thích nguyên nhân dòng lỗi do Python/Excel gắn cờ (không tự sửa số gốc).
2. **EPC/CAPEX Variance Summary Checker:** Soạn tóm tắt chênh lệch dự toán vs. thực chi kèm SQL/SUMIFS đối chiếu.
3. **Legal & PPA Citation Assistant:** Tra cứu điều khoản bắt buộc dẫn nguồn/ngày (`QĐ 39/2018`, `NĐ 57/2025`, `243/2026`, `QĐ 768/QĐ-TTg`, `QĐ 2945 & 2946/QĐ-BCT`, `QĐ Gia Lai 2026`).
4. **PMO Meeting Minutes & Risk Escalation:** Chuyển ghi chú họp thô sang Action Items chuẩn `BM-TRANS-03` kèm vai trò **RACI**.

---

## 5. Lộ trình Triển khai & Cách Đo Hiệu quả

- **30 ngày:** Hoàn thành định hướng bảo mật/AI, ban hành từ điển dữ liệu dùng chung cho 4 SPV và bấm giờ quy trình báo cáo nền.
- **60 ngày:** Thử nghiệm bảng theo dõi trên 1 bộ hồ sơ được cấp quyền, chuyên viên duyệt từng chỗ gắn cờ, ghi nhận đầy đủ lỗi AI.
- **90 ngày:** Đối chiếu thời gian & số lỗi trước–sau, bàn giao tài liệu hướng dẫn và đề xuất dừng, sửa hoặc mở rộng.

---

## 6. Nguồn Tham chiếu & Ngày Tra cứu

| Nguồn | URL / Văn bản | Thông tin trích dẫn |
|---|---|---|
| Website chính thức EMI | https://emi.com.vn/vi/who-are-we/, `/nhon-hoa-1/`, `/nhon-hoa-2/`, `/category/recruit/` | Thành lập 05/2021, 100 MW gió + 5 MW ĐMT áp mái, 12 × Vestas V150, TBA 33/220kV, tin tuyển dụng |
| **QĐ UBND tỉnh Gia Lai (PDF gốc)** | https://gialai.dcs.vn/DocFile/Document/file_17751993761.pdf | Chấp thuận NĐT ĐMT Nhơn Hòa 1A + BESS (căn cứ `QĐ 243/QĐ-UBND` ngày `16/01/2026`), **điều khoản xem xét chấm dứt sau 12 tháng** |
| **Bộ Công Thương (05/11/2026)** | **QĐ 2945/QĐ-BCT & QĐ 2946/QĐ-BCT** | Khung giá phát điện Miền Trung 2026 (chưa VAT): gió đất liền `1.893,61 đ/kWh`; ĐMT mặt đất không BESS `1.293,17 đ/kWh`, có BESS `1.469,90 đ/kWh` |
| Vietstock / FiLi (28/05/2026) | https://vietstock.vn/2026/05/vi-sao-gia-lai-doi-nha-dau-tu-lam-dien-gio-nhon-hoa-4-tri-gia-1678-ty-768-1447574.htm | Điện gió Nhơn Hòa 4 (`1.678 tỷ`, `27,3 ha`, vốn chủ `335,6 tỷ`, vay `80%`), giao SPV Nhơn Hòa Thịnh Vượng `21/05/2026` |
| Nhà Đầu Tư (04–05/2026) | https://nhadautu.vn/chan-dung-lien-danh-lam-loat-du-an-dien-gio-dien-mat-troi-gan-5000-ty-tai-gia-lai-d104331.html | Cơ cấu vốn điều lệ EMI (~934 tỷ), NH1 (663 tỷ), NH2 (~748,7 tỷ) & SPV Thịnh Vượng (`340 tỷ`: **EMI 25% [85 tỷ], NH1 40% [136 tỷ], NH2 35% [119 tỷ]**) |
| Báo Đầu tư (16/04/2026) | https://baodautu.vn/lien-danh-emi-nhon-hoa-1-va-2-duoc-phe-duyet-4-du-an-nang-luong-d571152.html | 4 dự án, vốn góp 20%, khởi công 11/2026, COD 02/2028, điều kiện không chuyển nhượng |
| VnEconomy & VietnamPlus (04/2026) | https://en.vneconomy.vn/investors-approved-for-four-renewable-energy-projects-in-gia-lai.htm | 4 dự án 230 MW (~5.000 tỷ), 3 nhà máy ĐMT ~275 ha / ~345.715 MWh/năm, khởi công 11/2026, COD 08/2028 |
| VietnamFinance (10/2026) | https://vietnamfinance.vn/do-von-vao-gia-lai-lam-nang-luong-tai-tao-cuoc-dua-cua-nhung-ong-lon-d151630.html | 110 dự án nguồn điện quy hoạch tại Gia Lai (5.501 MW) |
| Pháp lý Điện lực VN | QĐ 39/2018/QĐ-TTg · QĐ 13/2020/QĐ-TTg · NĐ 57/2025 & NĐ 243/2026 · QĐ 768/QĐ-TTg | Cơ chế FIT, DPPA và Điều chỉnh Quy hoạch điện VIII |

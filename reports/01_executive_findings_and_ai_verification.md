# Báo cáo Phân tích: 3 Phát hiện Trọng yếu & Kiểm chứng AI Có trách nhiệm

**Dự án:** EMI WindOps AI-Audit (Mô phỏng Nhà máy Điện gió Nhơn Hòa 1 & 2 — Gia Lai)  
**Đối tượng tham chiếu:** Ban Tái cơ cấu và Chuyển đổi AI — Công ty Cổ phần Đầu tư EMI (`https://emi.com.vn`)  
**Vị trí ứng tuyển:** TRANS-06 — Thực tập sinh Chuyển đổi số và AI (*Business Transformation & AI Intern*)  
**Tuyên bố dữ liệu:** 100% dữ liệu vận hành trong báo cáo này là **dữ liệu giả lập (Simulated)** được xây dựng dựa trên thông số công khai (100 MW, 24 tua-bin Vestas V150, ~332.000 MWh/năm, ~256.000 tấn CO2/năm). Không sử dụng SCADA thật hay dữ liệu mật của doanh nghiệp.

---

## 1. Tóm tắt Kết quả Làm sạch & Đối chiếu Dữ liệu (Excel & Python/SQL)

Từ tệp dữ liệu vận hành thô giả lập (`data/raw/nhon_hoa_wind_ops_raw.xlsx` gồm **8.794 dòng**), pipeline kiểm định tự động (`src/etl_audit_pipeline.py`) đã áp dụng **7 quy tắc kiểm toán dữ liệu** và xuất ra bảng sạch có công thức Excel động (`data/clean/nhon_hoa_wind_ops_clean.xlsx`):

| Chỉ tiêu đối chiếu | Dữ liệu thô (Raw) | Dữ liệu sạch (Clean) | Chênh lệch / Ý nghĩa kiểm soát |
|---|---:|---:|---|
| Tổng số bản ghi | 8.794 dòng | 8.674 dòng | Loại 34 dòng trùng + cách ly 86 dòng lỗi nghiêm trọng/thiếu |
| Tổng sản lượng phát sạch | 945.921,5 MWh | **328.514,7 MWh** | Dữ liệu thô bị thổi phồng **+187,94%** |
| Tổng cắt giảm lưới (Curtailment) | 31.465,6 MWh | **30.499,7 MWh** | Đã loại sai lệch đối chiếu năng lượng |
| Sự kiện kiểm toán ghi nhận | 186 sự kiện | **100% truy vết** | Lưu chi tiết từng dòng trong sheet `Data_Audit_Log` |

### Tổng hợp KPI Vận hành sau làm sạch (Verified via `sql/kpi_queries.sql`)

| Nhà máy | Công suất | Sản lượng phát (MWh) | Capacity Factor | Availability TB | Cắt giảm lưới (MWh / %) | Doanh thu ước tính* | Giảm CO2 |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Nhơn Hòa 1 (NH1)** | 50 MW | 169.511,5 | 39,08% | 97,56% | 15.651,8 (8,26%) | 360,21 tỷ VNĐ | 130.710 tấn |
| **Nhơn Hòa 2 (NH2)** | 50 MW | 159.003,2 | 36,66% | 97,29% | 14.847,9 (8,33%) | 337,88 tỷ VNĐ | 122.607 tấn |
| **Tổng cụm EMI** | **100 MW** | **328.514,7** | **37,87%** | **97,43%** | **30.499,7 (8,29%)** | **698,09 tỷ VNĐ** | **253.317 tấn** |

*\*Giả định tài chính: Giá FIT điện gió trên bờ 8,5 US cents/kWh (QĐ 39/2018/QĐ-TTg, do COD tháng 10/2021) × tỷ giá quy đổi tham chiếu 25.000 VNĐ/USD = 2.125.000 VNĐ/MWh; hệ số phát thải 0,7711 tấn CO2/MWh.*

---

## 2. Ba Phát hiện Kinh doanh & Vận hành Trọng yếu (3 Executive Findings)

### Phát hiện 1: Cắt giảm công suất lưới (Grid Curtailment) tập trung cao độ vào mùa gió Đông Bắc (T11–T02)
- **Dữ liệu kiểm chứng:** Trong cả năm mô phỏng, tổng sản lượng bị cắt giảm lưới là **30.499,7 MWh** (ước tính **64,81 tỷ VNĐ** doanh thu bị hụt). Riêng 4 tháng gió Đông Bắc mạnh (Tháng 11, 12, 1, 2) chiếm tới **22.952,1 MWh = 75,3%** tổng lượng cắt giảm cả năm (**48,77 tỷ VNĐ**), đạt đỉnh **14,34%** vào tháng 12 khi tốc độ gió trung bình đạt `9,71 m/s`.
- **Hàm ý quản trị & Đề xuất:**
  1. Xây dựng bảng theo dõi cắt giảm lưới theo khung giờ/tháng đối chiếu lệnh điều độ **NSMO** (tách từ A0 tháng 08/2024) để dự báo dòng tiền sát hơn trong Q4–Q1.
  2. Nghiên cứu sơ bộ phương án tối ưu hóa thương mại/kỹ thuật dài hạn (ví dụ: hệ thống lưu trữ năng lượng BESS hoặc cơ chế mua bán điện trực tiếp DPPA theo Nghị định 57/2025/NĐ-CP & 243/2026/NĐ-CP cho các dự án mở rộng trong tương lai).

### Phát hiện 2: Hai tua-bin suy giảm độ sẵn sàng mạn tính (`NH2-T09`, `NH1-T07`) & Chi phí cơ hội do lịch bảo trì chưa tối ưu
- **Dữ liệu kiểm chứng:**
  - **Nhóm tua-bin suy giảm hiệu suất:** `NH2-T09` (lỗi *Pitch Control Fault*, 78 ngày sự cố lớn) chỉ đạt Availability **89,65%** và CF **34,37%**; `NH1-T07` (lỗi *Gearbox Vibration*, 61 ngày sự cố lớn) đạt Availability **92,42%**, kéo giảm đáng kể so với phần còn lại của đội (~97,8%). Chi phí O&M của 2 tua-bin này cao hơn mức trung bình khoảng **210–275 triệu VNĐ/tua-bin/năm**.
  - **Tối ưu lịch bảo trì định kỳ:** 9 ngày-tua-bin bảo trì định kỳ được xếp vào mùa gió mạnh (T11–T02) gây tổn thất sản lượng trung bình **45,7 MWh/ngày-tua-bin** (~97,1 triệu VNĐ/ngày), cao gấp **3,8 lần** so với mùa gió thấp T04–T06 (**11,8 MWh/ngày-tua-bin**, ~25,1 triệu VNĐ/ngày).
- **Hàm ý quản trị & Đề xuất:**
  1. Phối hợp đội O&M ưu tiên kiểm tra chuyên sâu hộp số (`NH1-T07`) và hệ thống chỉnh góc cánh (`NH2-T09`) ngay trước mùa gió cao điểm.
  2. Quy chuẩn hóa lịch bảo trì định kỳ (Scheduled Maintenance) vào cửa sổ gió thấp **Tháng 4 – Tháng 6** trong SOP vận hành.

### Phát hiện 3: Rủi ro sai lệch báo cáo nghiêm trọng nếu thiếu tầng Kiểm toán Dữ liệu trước khi làm Dashboard/AI
- **Dữ liệu kiểm chứng:** File thô chứa **186 lỗi thuộc 7 nhóm**, trong đó nguy hiểm nhất là **18 dòng nhập nhầm đơn vị kWh vào cột MWh** và **34 dòng trùng lặp**. Nếu cộng trực tiếp từ file thô, tổng sản lượng sẽ bị thổi phồng từ `328.514,7 MWh` lên **`945.921,5 MWh` (+187,94%)**.
- **Hàm ý quản trị & Đề xuất:**
  1. Thiết lập cổng kiểm soát chất lượng dữ liệu bắt buộc (*Data Quality Gate*) trước khi tổng hợp báo cáo tuần/tháng: kiểm tra khóa duy nhất `(date, turbine_id)`, trần vật lý thiết bị (`<= 100,8 MWh/ngày` cho Vestas V150-4.2MW), và cân bằng năng lượng (`Net + Curtailment <= Gross Potential`).
  2. Áp dụng nguyên tắc **Quarantine, Don't Fabricate**: mọi dòng thiếu (`32 dòng`) hoặc bất khả thi vật lý (`24 dòng`) đều bị cách ly vào `Data_Audit_Log` gửi chuyên viên xác nhận, tuyệt đối không tự ý điền số giả.

---

## 3. Minh họa Cách Dùng AI Hỗ trợ & Ma trận Kiểm chứng Kết quả (Responsible AI)

Thay vì tin tưởng tuyệt đối vào AI, dự án áp dụng mô hình **AI Draft → Deterministic Verification (Python/SQL/Excel) → Human Approval**. Kết quả chạy thực tế từ `src/ai_verification_demo.py`:

| Mã kiểm thử | Tác vụ dùng AI hỗ trợ | Lỗi / Giới hạn phát hiện ở AI Output | Cách kiểm chứng chéo & Kết quả đúng | Trạng thái kiểm soát |
|---|---|---|---|---|
| **AI-CHK-01** | Tính Capacity Factor năm của NH1 | AI tính nhầm bằng trung bình cộng không trọng số (bỏ qua khác biệt số ngày/tháng và dòng bị cách ly). | Đối chiếu SQL `SUM(net_mwh)/SUM(rated_mw*24)` → **39,08%** (khớp công thức `SUMIFS` Excel). | **Đã phát hiện & sửa** |
| **AI-CHK-02** | Tóm tắt tổng sản lượng từ file thô | AI không tự nhận ra 18 dòng bị nhập nhầm đơn vị `kWh` thay vì `MWh`, dẫn đến báo cáo sai +187,9%. | Chạy rule trần vật lý `100,8 MWh/ngày` trong Python trước khi đưa số liệu cho AI diễn giải → **328.514,7 MWh**. | **Đã phát hiện & sửa** |
| **AI-CHK-03** | Đề xuất cách xử lý 32 dòng thiếu dữ liệu | AI đề xuất tự điền trung bình tháng (*mean imputation*) để bảng không có ô trống. | Chặn theo `SOP-TRANS-01`: cách ly 32 dòng vào `Data_Audit_Log` để chuyên viên đối chiếu công-tơ; không bịa số. | **Chặn theo SOP** |
| **AI-CHK-04** | Soạn đoạn phân tích pháp lý về giá điện gió | AI nhầm lẫn áp khung giá chuyển tiếp (QĐ 21/2023) thay vì cơ chế FIT cho dự án COD tháng 10/2021. | Đối chiếu ngày COD (14–22/10/2021) trên `emi.com.vn` và QĐ 39/2018/QĐ-TTg → áp dụng **FIT 8,5 US cents/kWh**. | **Đã phát hiện & sửa** |

### Nguyên tắc sử dụng AI trong dự án (Khớp JD Mục 3)
1. **Không nhập dữ liệu mật / SCADA thật vào AI công khai:** Chỉ thử nghiệm AI trên dữ liệu giả lập hoặc dữ liệu đã ẩn danh được cấp quyền.
2. **Mọi con số do AI sinh ra đều phải có nguồn kiểm chứng toán học (SQL/Excel formula):** AI chỉ dùng để gợi ý cấu trúc, viết nháp mã/báo cáo và rà soát ngôn ngữ.
3. **Lưu vết đầy đủ (Auditability):** Ghi lại giả định, nguồn tra cứu và ngày cập nhật trong mọi tài liệu gửi chuyên viên hướng dẫn.

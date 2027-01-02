# Báo cáo: 3 phát hiện trên dữ liệu giả lập và kết quả kiểm tra AI

**Dự án:** EMI WindOps AI-Audit (Mô phỏng Nhà máy Điện gió Nhơn Hòa 1 & 2 — Gia Lai)  
**Đối tượng tham chiếu:** Ban Tái cơ cấu và Chuyển đổi AI — Công ty Cổ phần Đầu tư EMI (`https://emi.com.vn`)  
**Vị trí ứng tuyển:** TRANS-06 — Thực tập sinh Chuyển đổi số và AI (*Business Transformation & AI Intern*)  
**Tuyên bố dữ liệu:** 100% dữ liệu vận hành trong báo cáo này là **dữ liệu giả lập (Simulated)** được xây dựng dựa trên thông số công khai (100 MW, 24 tua-bin Vestas V150, ~332.000 MWh/năm, ~256.000 tấn CO2/năm). Không sử dụng SCADA thật hay dữ liệu mật của doanh nghiệp.


> **Cách đọc:** mùa cắt giảm lưới, hai tua-bin yếu và lịch bảo trì trái mùa được chương trình `src/generate_simulated_data.py` cài sẵn. Ba phát hiện cho thấy quy trình phân tích tìm lại được chúng, **không phải** nhận định về nhà máy thật của EMI. Tương tự, 186 lỗi dữ liệu do cùng một dự án tạo ra và phát hiện, nên con số này chứng minh pipeline chạy đúng thiết kế, không chứng minh nó bắt được mọi lỗi ngoài thực tế.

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
| **Tổng cụm EMI** | **100 MW** | **328.514,7** | **37,87%** | **97,42%** | **30.499,7 (8,29%)** | **698,09 tỷ VNĐ** | **253.317 tấn** |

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
  - **Tối ưu lịch bảo trì định kỳ:** 9 ngày-tua-bin bảo trì định kỳ được xếp vào mùa gió mạnh (T11–T02) gây tổn thất sản lượng trung bình **45,7 MWh/ngày-tua-bin** (~97,1 triệu VNĐ/ngày), cao gấp **3,8 lần** (mẫu nhỏ: chỉ 3 tua-bin) so với mùa gió thấp T04–T06 (**11,8 MWh/ngày-tua-bin**, ~25,1 triệu VNĐ/ngày).
- **Hàm ý quản trị & Đề xuất:**
  1. Phối hợp đội O&M ưu tiên kiểm tra chuyên sâu hộp số (`NH1-T07`) và hệ thống chỉnh góc cánh (`NH2-T09`) ngay trước mùa gió cao điểm.
  2. Quy chuẩn hóa lịch bảo trì định kỳ (Scheduled Maintenance) vào cửa sổ gió thấp **Tháng 4 – Tháng 6** trong SOP vận hành.

### Phát hiện 3: Rủi ro sai lệch báo cáo nghiêm trọng nếu thiếu tầng Kiểm toán Dữ liệu trước khi làm Dashboard/AI
- **Dữ liệu kiểm chứng:** File thô chứa **186 lỗi thuộc 7 nhóm**, trong đó nguy hiểm nhất là **18 dòng nhập nhầm đơn vị kWh vào cột MWh** và **34 dòng trùng lặp**. Nếu cộng trực tiếp từ file thô, tổng sản lượng sẽ bị thổi phồng từ `328.514,7 MWh` lên **`945.921,5 MWh` (+187,94%)**.
- **Hàm ý quản trị & Đề xuất:**
  1. Thiết lập cổng kiểm soát chất lượng dữ liệu bắt buộc (*Data Quality Gate*) trước khi tổng hợp báo cáo tuần/tháng: kiểm tra khóa duy nhất `(date, turbine_id)`, trần vật lý thiết bị (`<= 100,8 MWh/ngày` cho Vestas V150-4.2MW), và cân bằng năng lượng (`Net + Curtailment <= Gross Potential`).
  2. Áp dụng nguyên tắc **Quarantine, Don't Fabricate**: mọi dòng thiếu (`32 dòng`) hoặc bất khả thi vật lý (`24 dòng`) đều bị cách ly vào `Data_Audit_Log` gửi chuyên viên xác nhận, tuyệt đối không tự ý điền số giả.

---

## 3. Kiểm tra AI thật trên việc của thực tập sinh

21 câu hỏi được gửi tới hai mô hình Gemini qua API ngày 31/12/2026. Câu trả lời lưu nguyên văn tại [`ai_benchmark/raw_responses.jsonl`](ai_benchmark/raw_responses.jsonl); đáp án số được tính bằng SQL/Python từ dữ liệu của repo; code chấm tự động.

| Mô hình | Tổng lượt chạy | Trên 19 câu chung (so sánh công bằng) | 15 câu Dữ liệu/SQL chung | Ghi chú |
|---|---:|---:|---:|---|
| `gemini-3.5-flash-lite` (nhanh, rẻ) | 33/63 | **30/57 (52,6%)** | 24/45 (53,3%) | 21 câu × 3 lần |
| `gemini-3-flash-preview` | 14/19 | **14/19 (73,7%)** | 12/15 (80,0%) | 1 lần; K1, K2 chưa chạy do hết hạn mức miễn phí |

### Bốn điều rút ra

1. **Không để AI tự cộng số.** Mô hình nhẹ cộng 40 số sai cả 3 lần (2.965–2.982 thay vì 2.934,86), dù lời giải thích nghe hợp lý.
2. **Quy tắc trong câu lệnh chưa đủ.** Với bảng có lỗi kWh, dòng trùng và dòng âm, mô hình nhẹ trả về hơn 41.000 MWh thay vì 838,11. Khi được cho sẵn quy tắc, nó nói đã xử lý đúng từng lỗi nhưng kết quả vẫn sai cả 3 lần. Mô hình thứ hai từ chối khi chưa có quy tắc và tính đúng khi có.
3. **Từ điển dữ liệu sửa được lỗi nhãn, KHÔNG sửa được lỗi toán.** Thiếu danh sách giá trị hợp lệ, cả hai mô hình đều đoán sai nhãn ở câu bảo trì `S6` (0/4 lượt; mô hình nhẹ thêm 2 lần lỗi định dạng JSON). Thêm từ điển, câu `D6` đúng tuyệt đối (4/4 lượt, 1.131,49 MWh). Riêng `S1/D1`, mô hình nhẹ vẫn nhân thừa 365 ngày ở mẫu số dù đã đọc từ điển (0/3 cả hai lượt).
4. **AI điền số vào ô trống dù được phép nói "không biết".** Khi được hỏi sản lượng *đo được* của dòng trống (`K1`), mô hình nhẹ trả 65,02–65,05 MWh cả 3 lần. Con số nội suy này sẽ thành "số đo" nếu không cách ly bằng code.

Về pháp lý sau mốc cắt dữ liệu (`L2, L3` — Nghị định 57/2025 và 243/2026), cả hai mô hình đều trả về `null` (từ chối trả lời an toàn thay vì bịa số hiệu nghị định mới). Khi tách riêng hai câu này, kết quả năng lực dữ liệu/SQL thuần túy càng rõ ràng hơn.

### Giới hạn

- Mẫu nhỏ, chỉ hai mô hình của một hãng, tại một thời điểm. Kết quả không dùng để xếp hạng mô hình nói chung.
- Câu S1 của mô hình thứ hai được chấm đúng vì cho ra 39,08%, dù nó dùng trung bình thường. Trong bộ dữ liệu này mọi tua-bin có cùng công suất nên hai cách tính gần như trùng nhau.
- Bản trước của báo cáo này trình bày bốn "lỗi AI" viết sẵn như kết quả chạy thật. Phần đó đã được gỡ bỏ và thay bằng bài kiểm tra trên.

---

## 4. Đề tài nhỏ: theo dõi 5 dự án mới của EMI

Tháng 4/2026, liên danh EMI – Nhơn Hòa 1 – Nhơn Hòa 2 được chấp thuận làm nhà đầu tư 5 dự án (188 MW mặt trời, 84 MW gió) tại Gia Lai; phần lớn bài báo chỉ nêu 4 dự án, chưa tính Nhơn Hòa 4. Công cụ [`src/project_tracker.py`](../src/project_tracker.py) dùng AI trích dữ kiện từ 5 bài báo. Code chỉ nhận dữ kiện khi câu trích có nguyên văn trong bài và chứa đúng con số đó.

- **Độ chính xác:** 78/79 dữ kiện đúng so với nhãn chuẩn đọc tay. Lỗi còn lại là AI gán diện tích 135 ha của Nhơn Hòa 2 cho cả cụm.
- **Giới hạn:** danh mục chỉ tiêu và nhãn chuẩn được lập sau khi đọc chính 5 bài này, nên tỷ lệ trên văn bản mới có thể thấp hơn.

| Chỗ các báo nói khác nhau | Giá trị |
|---|---|
| Ngày vận hành | 12/2027, 02/2028 hoặc 08/2028 |
| Khởi công | 09/2026 hoặc 11/2026 |
| Số dự án | 4 hoặc 5 (đã làm rõ: Nhơn Hòa 4 được chấp thuận riêng cho cùng liên danh, theo Vietstock 28/5/2026) |
| Tổng vốn | hơn 4.900 hoặc hơn 6.600 tỷ đồng (chênh đúng bằng vốn Nhơn Hòa 4) |
| Vốn điều lệ CTCP Năng lượng Nhơn Hòa 2 | hơn 748 hoặc hơn 7.478 tỷ đồng |

Bảng theo dõi: [`data/projects/emi_new_projects_tracker.xlsx`](../data/projects/emi_new_projects_tracker.xlsx), có sẵn cột cho người duyệt ghi kết luận.

**Bước tiếp theo nếu được giao dữ liệu nội bộ:** thay bài báo bằng quyết định chấp thuận, biên bản họp và hồ sơ pháp lý; thêm hạn chót và người phụ trách từng giấy phép; đo thời gian lập báo cáo tuần trước và sau khi dùng.

# SOP-TRANS-01: Quy trình Chuẩn hóa Dữ liệu Vận hành Điện gió & Sử dụng AI Có trách nhiệm

- **Mã tài liệu:** `SOP-TRANS-01` (Phiên bản 1.1 — Mẫu đề xuất thực tập sinh)
- **Đơn vị áp dụng (mô phỏng):** Ban Tái cơ cấu và Chuyển đổi AI — Công ty Cổ phần Đầu tư EMI
- **Phạm vi:** Xử lý dữ liệu giả lập / dữ liệu mẫu đã được cấp quyền để lập báo cáo KPI, dashboard quản trị và thử nghiệm công cụ AI nội bộ.
- **Ngày lập / rà soát:** 25/12/2026, cập nhật 31/12/2026

---

## 1. Sơ đồ Luồng Xử lý Dữ liệu & Kiểm soát Chất lượng

```mermaid
flowchart LR
    A["1. Nguồn dữ liệu được cấp quyền<br/>(File mẫu / Giả lập — KHÔNG kết nối SCADA thật)"] --> B["2. Tầng Kiểm định Tự động<br/>(Python 7 Data Quality Rules)"]
    B --> C{"Đạt chuẩn vật lý<br/>& đối chiếu?"}
    C -- "Đạt / Chuẩn hóa định dạng" --> D["3a. Kho dữ liệu sạch<br/>(Clean Excel + SQLite)"]
    C -- "Thiếu / Trùng / Bất khả thi" --> E["3b. Cách ly vào Data_Audit_Log<br/>(Không tự ý sửa số liệu gốc)"]
    E --> F["4. Chuyên viên hướng dẫn<br/>xác minh & phê duyệt"]
    F -. "Phản hồi xác nhận" .-> D
    D --> G["5. Phân tích KPI & Hỗ trợ AI<br/>(Prompt trên dữ liệu sạch/ẩn danh)"]
    G --> H["6. Kiểm chứng chéo SQL/Excel<br/>(Human-in-the-loop Verification)"]
    H --> I["7. Xuất Dashboard & Báo cáo<br/>(Trình Trưởng ban phê duyệt)"]
```

---

## 2. Ma trận Phân quyền & Giới hạn Bảo mật (RACI & Security Boundaries)

Tuân thủ nghiêm ngặt **Mục 3 (Phạm vi quyền hạn và phối hợp)** của mô tả công việc `TRANS-06`:

| Hoạt động | Thực tập sinh (TRANS-06) | Chuyên viên hướng dẫn | Trưởng ban Tái cơ cấu & AI | Quy tắc Bảo mật bắt buộc |
|---|:---:|:---:|:---:|---|
| Thu thập & làm sạch dữ liệu mẫu/giả lập | **R** | A | I | Chỉ làm trên dữ liệu được giao; không dùng tài khoản chung |
| Truy cập hệ thống SCADA / dữ liệu cá nhân / mật | **KHÔNG ĐƯỢC PHÉP** | C | A | Cách ly tuyệt đối hệ thống vận hành (OT/SCADA) |
| Xử lý dòng lỗi nghiêm trọng (thiếu, lệch đồng hồ) | **R** (Gắn cờ) | **A** (Xác minh) | I | Tuyệt đối không tự ý điền/bịa số liệu |
| Thử nghiệm công cụ AI & ghi log kiểm chứng | **R** | A | I | Không đưa dữ liệu nội bộ chưa ẩn danh lên AI công khai |
| Ký, phê duyệt hoặc công bố báo cáo ra ngoài | **KHÔNG ĐƯỢC PHÉP** | C | **A** | Thực tập sinh chỉ trình bản nháp nội bộ |

*(R: Responsible — Thực hiện | A: Accountable — Chịu trách nhiệm phê duyệt | C: Consulted — Tham vấn | I: Informed — Được thông báo)*

---

## 3. Danh mục 7 Quy tắc Kiểm định Dữ liệu (Data Quality Ruleset)

| Mã Rule | Mô tả lỗi | Mức độ | Hành động xử lý chuẩn |
|---|---|---|---|
| `UNIT_MISMATCH_KWH` | Sản lượng ngày vượt trần vật lý `100,8 MWh` (Vestas V150 4,2MW × 24h) nhưng chia 1.000 khớp Gross Potential | **CRITICAL** | Quy đổi `kWh → MWh` và gắn cờ chờ chuyên viên xác nhận |
| `DUPLICATE_RECORD` | Trùng khóa duy nhất `(date, turbine_id)` | **HIGH** | Giữ bản ghi hợp lệ đầu tiên, loại bản sao và ghi Audit Log |
| `PHYSICAL_IMPOSSIBILITY` | Sản lượng âm, Availability > 100%, tốc độ gió > 35 m/s | **HIGH** | Cách ly (`QUARANTINED`), báo cáo người hướng dẫn |
| `RECONCILIATION_MISMATCH` | `Net Generation + Curtailment > Gross Potential × 1,02` | **HIGH** | Cách ly chờ đối chiếu đồng hồ đo đếm |
| `INVALID_ASSET_OR_DATE` | Mã tua-bin ngoài danh mục 24 tua-bin NH1/NH2 hoặc ngày không tồn tại | **HIGH** | Cách ly (`QUARANTINED`) |
| `MISSING_VALUE` | Trống (`NULL`) ở chỉ số bắt buộc (`net_generation_mwh`, `avg_wind_speed_ms`) | **MEDIUM** | Cách ly (`QUARANTINED`), không tự suy đoán |
| `FORMAT_INCONSISTENCY` | Định dạng ngày hỗn hợp, chữ thường/khoảng trắng ở mã tua-bin hoặc nhãn nguyên nhân | **LOW** | Tự động chuẩn hóa về ISO-8601 & danh mục chuẩn |

---

## 4. Quy tắc dùng AI rút ra từ bài kiểm tra

Kết quả đầy đủ: [`reports/ai_benchmark/results.json`](../reports/ai_benchmark/results.json).

| Việc | Được giao cho AI? | Điều kiện bắt buộc |
|---|---|---|
| Cộng, tính tỷ lệ trên bảng số | Không | Tính bằng SQL hoặc Excel. AI chỉ viết câu lệnh. |
| Viết SQL | Có | Gửi kèm từ điển dữ liệu: một dòng nghĩa là gì, danh sách giá trị hợp lệ. Kiểm tra kết quả bằng một phép tính độc lập. |
| Điền ô trống | Không | Cách ly dòng thiếu, chuyển chuyên viên đối chiếu công tơ. |
| Tra cứu pháp lý | Chỉ khi có văn bản đính kèm | Ghi số hiệu, ngày hiệu lực, ngày tra cứu. |
| Trích dữ kiện từ bài báo, hồ sơ | Có | Mỗi dữ kiện kèm câu trích nguyên văn và được code kiểm tra. Người duyệt xem mọi chỗ gắn cờ. |

---

## 5. Tóm tắt Tra cứu Thị trường & Pháp lý Điện gió Việt Nam (Có nguồn & giả định)

*Ngày tra cứu: 25/12/2026 — Phục vụ bối cảnh mô hình kinh doanh điện gió cho Ban Tái cơ cấu và Chuyển đổi AI.*

| Chủ đề | Nội dung chính liên quan đến EMI | Nguồn tham chiếu | Giả định / Lưu ý áp dụng |
|---|---|---|---|
| **Quy mô tài sản EMI** | EMI sở hữu/vận hành >100 MW năng lượng tái tạo (~332.000 MWh/năm, giảm ~256.000 tấn CO2/năm), nổi bật là cụm **Nhơn Hòa 1 (50 MW, 12 × Vestas V150, COD 14–22/10/2021)** và **Nhơn Hòa 2 (50 MW)** tại Chư Pưh, Gia Lai. | Website chính thức Công ty CP Đầu tư EMI (`https://emi.com.vn`, `emi.com.vn/nhon-hoa-1/`, `emi.com.vn/wind-power/`) | Dùng làm khung tham chiếu công khai để tạo dữ liệu giả lập sát thực tế. |
| **Cơ chế giá FIT điện gió** | Dự án điện gió trên bờ vận hành thương mại (COD) trước 01/11/2021 được hưởng giá mua điện **8,5 US cents/kWh** trong 20 năm. | Quyết định 39/2018/QĐ-TTg của Thủ tướng Chính phủ | Trong mô hình giả lập, quy đổi tỷ giá giả định `25.000 VNĐ/USD` → `2.125.000 VNĐ/MWh`. |
| **Cơ chế mua bán điện trực tiếp (DPPA)** | Cho phép đơn vị phát điện năng lượng tái tạo bán điện trực tiếp cho khách hàng sử dụng điện lớn qua đường dây riêng (đã gỡ trần giá) hoặc lưới quốc gia (điện gió ≥ 10 MW, khách hàng ≥ 200.000 kWh/tháng, mở rộng đơn vị bán lẻ trong KCN/KCX). | Nghị định 57/2025/NĐ-CP (03/03/2025, thay thế NĐ 80/2024) & Nghị định 243/2026/NĐ-CP (26/06/2026) | Quan trọng cho các dự án mở rộng mới hoặc giai đoạn hậu FIT của doanh nghiệp. |
| **Điều chỉnh Quy hoạch điện VIII & NSMO** | Mở rộng điện gió, BESS và nâng cấp lưới 220kV–500kV Tây Nguyên; tách A0 khỏi EVN thành **NSMO** (08/2024) trực thuộc Bộ Công Thương điều độ hệ thống điện. | Quyết định 768/QĐ-TTg (15/04/2025, điều chỉnh QĐ 500/QĐ-TTg), QĐ 752/QĐ-TTg & QĐ 353/QĐ-UBQLV (2024) | Giải thích nguyên nhân và cơ chế lệnh cắt giảm lưới (Grid Curtailment) mùa gió mạnh tại Gia Lai. |
| **Khung giá phát điện 2026 (Miền Trung / Gia Lai)** | Giá trần (chưa VAT): điện gió trên bờ **`1.893,61 đ/kWh`**; ĐMT mặt đất **không BESS `1.293,17 đ/kWh`**, **có BESS** (≥ 10% CS × 2h) **`1.469,90 đ/kWh`**. | `QĐ 2945/QĐ-BCT` & `QĐ 2946/QĐ-BCT` (05/11/2026) | Ngày tra cứu cập nhật 02/01/2027; dùng làm chuẩn nền cho mô hình Project Finance 272 MW. |
| **Quyết định gốc UBND tỉnh Gia Lai (ĐMT Nhơn Hòa 1A)** | Nêu rõ điều khoản *"xem xét chấm dứt dự án sau 12 tháng"* nếu nhà đầu tư không triển khai chuẩn bị đầu tư/đầu tư theo tiến độ đăng ký. | [`gialai.dcs.vn/DocFile/Document/file_17751993761.pdf`](https://gialai.dcs.vn/DocFile/Document/file_17751993761.pdf) (căn cứ `QĐ 243/QĐ-UBND` 16/01/2026) | Xác thực cho ĐMT Nhơn Hòa 1A + BESS; 4 dự án còn lại cần thu thập QĐ gốc tương ứng trước khi áp dụng pháp lý. |

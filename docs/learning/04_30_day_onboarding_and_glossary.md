# Module 4: Lộ trình Tự học 30 Ngày (Khớp Mục 6 JD) & Từ điển Song ngữ 25 Thuật ngữ Cốt lõi

> **Thiết kế bám sát Mục 6 (Kết quả kỳ vọng trong 90 ngày đầu) của JD TRANS-06:** Giúp bạn chuẩn bị sẵn sàng trước phỏng vấn và hoàn thành vượt kỳ vọng giai đoạn 30 ngày đầu tiên tại Ban Tái cơ cấu và Chuyển đổi AI — EMI.

---

## 1. Lộ trình Tự học 30 Ngày (4 Tuần)

| Tuần | Chủ đề trọng tâm | Nội dung học & Thực hành | Đầu ra kiểm chứng (Milestone) |
|---|---|---|---|
| **Tuần 1** | **Mô hình kinh doanh điện gió & EMI** | Học Module 1 (`Vestas V150`, chuỗi giá trị IPP, `CF`, `TBA/PBA`, `P50/P90`, `Curtailment`); nghiên cứu thông tin công khai `emi.com.vn`. | Tự giải thích trôi chảy trong 3 phút cách 1 nhà máy điện gió 50 MW tạo doanh thu & 3 rủi ro lớn nhất. |
| **Tuần 2** | **Thị trường điện & Pháp lý Việt Nam** | Học Module 2 (`EVN`, `NSMO`, `QĐ 39/2018 FIT`, `Luật Điện lực 61/2024`, `QĐ 768/QĐ-TTg` điều chỉnh QHĐ VIII, `DPPA NĐ 57/2025 & 243/2026`). | Lập 1 bảng so sánh FIT vs. Giá chuyển tiếp vs. DPPA (kèm nguồn, ngày tra cứu, giả định). |
| **Tuần 3** | **Làm sạch dữ liệu (Excel/Python/SQL) & SOP** | Tự chạy lại `src/etl_audit_pipeline.py`, đọc 5 truy vấn `sql/kpi_queries.sql`, nắm 6 chiều Data Quality và cách vẽ lưu đồ `As-Is / To-Be`. | Tự kiểm toán một bảng Excel bẩn trong 30 phút, xuất Audit Log & 3 phát hiện định lượng. |
| **Tuần 4** | **Responsible AI, Bảo mật OT & Mock Interview** | Học Module 3 (`NIST AI RMF 1.0`, `NIST SP 800-82 Rev. 3`), luyện 4 ca kiểm chứng AI (`AI-CHK-01..04`) và làm đạt ≥ 90% Mini Quiz trên Dashboard. | Sẵn sàng thuyết trình trọn bộ Portfolio **EMI WindOps AI-Audit** trong 10 phút trước Trưởng ban. |

---

## 2. Từ điển Song ngữ 25 Thuật ngữ Cốt lõi (Điện gió · Thị trường Điện · AI/BA)

| # | Thuật ngữ (EN / VI) | Nhóm | Giải thích ngắn gọn & Ngữ cảnh ứng dụng tại EMI |
|---|---|---|---|
| 1 | **IPP (Independent Power Producer)** — Chủ đầu tư phát điện độc lập | Kinh doanh | Doanh nghiệp tư nhân đầu tư, sở hữu và vận hành nhà máy điện để bán điện (như EMI với Nhơn Hòa 1 & 2). |
| 2 | **COD (Commercial Operation Date)** — Ngày vận hành thương mại | Pháp lý | Ngày nhà máy hoàn tất thử nghiệm, hòa lưới và chính thức bán điện thương mại (mốc quyết định hưởng FIT). |
| 3 | **PPA (Power Purchase Agreement)** — Hợp đồng mua bán điện | Thương mại | Hợp đồng dài hạn (thường 20 năm) quy định giá mua điện, sản lượng và điều khoản thanh toán với EVN/EPTC. |
| 4 | **FIT (Feed-in Tariff)** — Biểu giá mua điện ưu đãi | Pháp lý | Giá mua điện cố định do Chính phủ quy định (8,5 US cents/kWh theo QĐ 39/2018 cho điện gió trên bờ COD trước 01/11/2021). |
| 5 | **DPPA (Direct Power Purchase Agreement)** — Mua bán điện trực tiếp | Pháp lý | Cơ chế bán điện tái tạo trực tiếp cho khách hàng lớn qua đường dây riêng hoặc lưới quốc gia (NĐ 57/2025 & NĐ 243/2026). |
| 6 | **NSMO (trước đây là A0)** — Vận hành HTĐ & Thị trường điện QG | Thị trường | Đơn vị tách từ EVN (08/2024) trực thuộc Bộ Công Thương, chịu trách nhiệm điều độ hệ thống điện và ra lệnh cắt giảm. |
| 7 | **PDP8 Revised** — Điều chỉnh Quy hoạch điện VIII | Pháp lý | Quy hoạch phát triển điện lực quốc gia điều chỉnh theo QĐ 768/QĐ-TTg (15/04/2025). |
| 8 | **Capacity Factor (CF)** — Hệ số công suất | KPI | Tỷ lệ sản lượng phát thực tế so với sản lượng tối đa lý thuyết (`SUM(MWh) / (MW × Hours)`). |
| 9 | **Time-based Availability (TBA)** — Độ sẵn sàng theo thời gian | KPI | % thời gian tua-bin sẵn sàng phát điện theo chuẩn `IEC 61400-26-1:2019` (mục tiêu ≥ 97%). |
| 10 | **Production-based Availability (PBA)** — Độ sẵn sàng theo sản lượng | KPI | % sản lượng thực tế so với sản lượng khả dụng; phản ánh chính xác tác động tài chính của downtime theo mùa gió. |
| 11 | **Grid Curtailment** — Cắt giảm công suất lưới | Vận hành | Lượng điện bị buộc giảm phát do quá tải lưới 220kV/500kV dù gió mạnh và tua-bin bình thường. |
| 12 | **P50 / P90 Energy Yield** — Sản lượng xác suất 50% / 90% | Tài chính | P50 là kịch bản trung vị (chủ đầu tư dùng); P90 là kịch bản thận trọng có 90% xác suất đạt được (ngân hàng thẩm định nợ). |
| 13 | **LCOE (Levelized Cost of Energy)** — Chi phí sản xuất điện quy dẫn | Tài chính | Tổng chi phí vòng đời (CAPEX + OPEX chiết khấu) chia tổng sản lượng điện (VNĐ hoặc USD/MWh). |
| 14 | **Power Curve** — Đường cong công suất | Kỹ thuật | Quan hệ giữa tốc độ gió (m/s) và công suất phát (MW), gồm 3 ngưỡng Cut-in (~3 m/s), Rated (~11–12,5 m/s), Cut-out (~25 m/s). |
| 15 | **Wake Effect** — Hiệu ứng dòng xoáy | Kỹ thuật | Sự suy giảm tốc độ gió và tăng nhiễu động phía sau tua-bin đứng trước, làm giảm sản lượng tua-bin đứng sau. |
| 16 | **Pitch / Yaw System** — Hệ thống chỉnh góc cánh / xoay hướng gió | Kỹ thuật | Pitch xoay lưỡi cánh để tối ưu công suất/hãm bão; Yaw xoay nacelle đón gió vuông góc. |
| 17 | **O&M (Operations & Maintenance)** — Vận hành & Bảo trì | Vận hành | Hoạt động giám sát, bảo trì định kỳ (*Preventive*) và sửa chữa khắc phục (*Corrective*) tua-bin & trạm biến áp. |
| 18 | **BESS (Battery Energy Storage System)** — Hệ thống lưu trữ năng lượng | Công nghệ | Pin lưu trữ giúp tích điện giờ bị cắt giảm lưới và xả điện giờ cao điểm, nâng hiệu quả kinh tế cụm điện gió. |
| 19 | **SCADA / OT** — Hệ thống điều khiển & thu thập dữ liệu vận hành | Bảo mật | Hạ tầng điều khiển công nghiệp trọng yếu; phải tách biệt với mạng văn phòng IT theo `NIST SP 800-82 Rev. 3`. |
| 20 | **SOP (Standard Operating Procedure)** — Quy trình thao tác chuẩn | BA / Quy trình | Tài liệu chuẩn hóa từng bước công việc, phân quyền và cách xử lý ngoại lệ để giảm phụ thuộc cá nhân. |
| 21 | **RACI Matrix** — Ma trận phân quyền trách nhiệm | BA / Quản trị | Xác định rõ ai Thực hiện (R), ai Phê duyệt (A), ai Tham vấn (C), ai Được thông báo (I). |
| 22 | **Data Quality Gate & Audit Log** — Cổng kiểm định & Nhật ký kiểm toán | Dữ liệu | Lớp kiểm tra tự động (trùng, thiếu, đơn vị, giới hạn vật lý) ghi vết 100% sai lệch trước khi lên báo cáo/AI. |
| 23 | **NIST AI RMF 1.0** — Khung quản trị rủi ro AI | Responsible AI | Tiêu chuẩn quốc tế gồm 4 chức năng: **Govern – Map – Measure – Manage**. |
| 24 | **AI Hallucination** — Ảo giác AI | Responsible AI | Hiện tượng AI tự bịa số liệu, công thức hoặc trích dẫn văn bản pháp lý sai nhưng diễn đạt rất tự tin. |
| 25 | **Human-in-the-Loop (HITL)** — Con người trong vòng kiểm soát | Responsible AI | Nguyên tắc mọi đầu ra AI đều phải được đối chiếu xác định (SQL/Excel) và con người phê duyệt trước khi sử dụng. |

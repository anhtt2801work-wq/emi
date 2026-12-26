# Module 4: Lưu trữ Năng lượng BESS, Bảo trì Dự đoán (Predictive O&M) & Từ điển 25 Thuật ngữ Cốt lõi

> **Mục tiêu chuyên môn cho vị trí TRANS-06:** Nắm chắc giải pháp lưu trữ năng lượng BESS (Curtailment Shifting), nguyên lý Bảo trì Dự đoán bằng dữ liệu SCADA 10 phút và bộ 25 thuật ngữ song ngữ cốt lõi ngành điện gió – thị trường điện – AI/BA.

---

## 1. Hệ thống Lưu trữ Năng lượng BESS — Lời giải cho Cắt giảm Lưới tại Tây Nguyên

Theo báo cáo **IRENA Renewable Power Generation Costs (2025/2026)**, chi phí pin lưu trữ (BESS) đã giảm **93%** giai đoạn 2010–2024 (~192 USD/kWh):
- **Công suất (MW) vs. Dung lượng (MWh):** VD hệ `20 MW / 40 MWh` (0,5C — xả 2 giờ).
- **Công nghệ LFP (LiFePO4):** An toàn cháy nổ cao, 6.000–8.000 chu kỳ (~15 năm).
- **Round-Trip Efficiency (RTE):** 85%–88% AC-to-AC (hao hụt 12–15% qua PCS & làm mát).
- **Curtailment Shifting & Hybrid Synergy:** Tích trữ điện bị NSMO cắt giảm giờ thấp điểm, xả giờ cao điểm (17h–20h); đồng thời kết hợp **Điện mặt trời áp mái** (phát đỉnh 10h–14h: Chư Sê, Đắk Tô) + **Điện gió** (mạnh chiều tối & ban đêm: Nhơn Hòa 1 & 2) giúp biểu đồ phát điện phẳng hơn cho cơ chế DPPA.

---

## 2. Bảo trì Dự đoán (Predictive Maintenance — PdM) bằng Dữ liệu SCADA 10 phút

| Cụm thiết bị Vestas V150 | Tín hiệu SCADA 10 phút | Dấu hiệu AI/Thống kê cảnh báo sớm | Giá trị kinh doanh |
|---|---|---|---|
| **Hộp số (Gearbox)** (`NH1-T07`) | Nhiệt độ dầu, ổ bi cao tốc (HSS), độ rung | Lệch chuẩn > +8°C so với 11 tua-bin còn lại ở cùng mức gió | Lên lịch thay ổ bi vào mùa gió thấp (T04–T06), tránh hỏng vỡ tốn hàng tỷ VNĐ |
| **Hệ thống Pitch** (`NH2-T09`) | Góc cánh 1/2/3, áp suất thủy lực / dòng motor | Lệch góc giữa 3 cánh > 0,5° hoặc dòng tăng đột biến | Ngăn ngắt máy liên tục mùa gió Đông Bắc, giữ Availability ≥ 97% |
| **Power Curve** | Tốc độ gió nacelle, Yaw Error, công suất phát | Đường cong phát thực dịch phải (> 3–5% underperformance) | Phát hiện sớm lệch hướng Yaw hoặc cảm biến trôi chuẩn |

---

## 3. Từ điển Song ngữ 25 Thuật ngữ Cốt lõi (Điện gió · Thị trường Điện · AI/BA)

| # | Thuật ngữ (EN / VI) | Nhóm | Giải thích ngắn gọn & Ngữ cảnh ứng dụng tại EMI |
|---|---|---|---|
| 1 | **IPP (Independent Power Producer)** — Chủ đầu tư phát điện độc lập | Kinh doanh | Doanh nghiệp tư nhân đầu tư, sở hữu và vận hành nhà máy điện (như EMI với 105 MW gió & mặt trời). |
| 2 | **COD (Commercial Operation Date)** — Ngày vận hành thương mại | Pháp lý | Ngày hoàn tất thử nghiệm, hòa lưới bán điện thương mại (Nhơn Hòa 1 & 2: 14–22/10/2021). |
| 3 | **PPA (Power Purchase Agreement)** — Hợp đồng mua bán điện | Thương mại | Hợp đồng dài hạn (20 năm) quy định giá điện, đo đếm và thanh toán với EVN/EPTC. |
| 4 | **FIT (Feed-in Tariff)** — Biểu giá mua điện ưu đãi | Pháp lý | Giá cố định 8,5 US¢/kWh (QĐ 39/2018) cho điện gió trên bờ COD trước 01/11/2021. |
| 5 | **DPPA (Direct Power Purchase Agreement)** — Mua bán điện trực tiếp | Pháp lý | Bán điện tái tạo trực tiếp qua đường dây riêng hoặc lưới quốc gia (NĐ 57/2025 & NĐ 243/2026). |
| 6 | **NSMO (trước đây là A0)** — Vận hành HTĐ & Thị trường điện QG | Thị trường | Tách từ EVN (08/2024) trực thuộc MOIT; lập lịch 48 chu kỳ/ngày và gửi lệnh cắt giảm AGC. |
| 7 | **PDP8 Revised** — Điều chỉnh Quy hoạch điện VIII | Pháp lý | Phê duyệt theo QĐ 768/QĐ-TTg (15/04/2025), đẩy mạnh điện gió, BESS và lưới 220kV–500kV Tây Nguyên. |
| 8 | **Capacity Factor (CF)** — Hệ số công suất | KPI | `SUM(Net MWh) / SUM(Rated MW × Hours)` — luôn tính theo tổng trọng số. |
| 9 | **Time-based Availability (TBA)** — Độ sẵn sàng theo thời gian | KPI | % thời gian tua-bin sẵn sàng phát điện theo `IEC 61400-26-1:2019` (mục tiêu ≥ 97%). |
| 10 | **Production-based Availability (PBA)** — Độ sẵn sàng theo sản lượng | KPI | % sản lượng thực tế / khả dụng; phản ánh chính xác tác động doanh thu theo mùa gió. |
| 11 | **Grid Curtailment** — Cắt giảm công suất lưới | Vận hành | Lượng điện buộc giảm phát theo lệnh NSMO do nghẽn lưới 220kV/500kV. |
| 12 | **P50 / P90 Energy Yield** — Sản lượng xác suất 50% / 90% | Tài chính | P50 là kịch bản trung vị (chủ đầu tư dùng); P90 thận trọng hơn (ngân hàng thẩm định DSCR). |
| 13 | **LCOE (Levelized Cost of Energy)** — Chi phí sản xuất điện quy dẫn | Tài chính | Tổng chi phí vòng đời CAPEX + OPEX chiết khấu chia tổng sản lượng (USD hoặc VNĐ/MWh). |
| 14 | **Power Curve** — Đường cong công suất | Kỹ thuật | Quan hệ gió – công suất: Cut-in (~3 m/s), Rated (~11–12,5 m/s), Cut-out (~25 m/s); $P \propto v^3$. |
| 15 | **Wake Effect** — Hiệu ứng dòng xoáy | Kỹ thuật | Tua-bin đứng trước làm chậm và nhiễu động gió tới tua-bin đứng sau (~5–10% tổn thất). |
| 16 | **Pitch / Yaw System** — Chỉnh góc cánh / Xoay hướng gió | Kỹ thuật | Pitch xoay góc cánh tối ưu/hãm bão; Yaw xoay nacelle đón gió vuông góc. |
| 17 | **O&M (Operations & Maintenance)** — Vận hành & Bảo trì | Vận hành | Quản lý bảo trì phòng ngừa (Preventive), sửa chữa (Corrective) và dự đoán (Predictive). |
| 18 | **BESS (Battery Energy Storage System)** — Lưu trữ năng lượng | Công nghệ | Pin LFP tích trữ điện giờ bị cắt giảm để xả giờ cao điểm (RTE 85–88%). |
| 19 | **SCADA / OT** — Hệ thống điều khiển vận hành | Bảo mật | Hạ tầng OT ưu tiên A-I-C; cách ly mạng IT qua DMZ/Data Diode (`NIST SP 800-82 Rev. 3`). |
| 20 | **SOP (Standard Operating Procedure)** — Quy trình thao tác chuẩn | BA / Quy trình | Tài liệu chuẩn hóa 8 mục, phân quyền RACI và cách xử lý ngoại lệ. |
| 21 | **RACI Matrix** — Ma trận phân quyền trách nhiệm | BA / Quản trị | Phân rõ Responsible (R), Accountable (A), Consulted (C), Informed (I). |
| 22 | **Data Quality Gate & Audit Log** — Cổng kiểm định dữ liệu | Dữ liệu | Kiểm tra 6 chiều DAMA-DMBOK, cách ly sai lệch vào Audit Log trước khi làm báo cáo/AI. |
| 23 | **NIST AI RMF 1.0** — Khung quản trị rủi ro AI | Responsible AI | 4 trụ cột: **Govern – Map – Measure – Manage**. |
| 24 | **AI Hallucination** — Ảo giác AI | Responsible AI | Hiện tượng AI tự bịa số liệu, công thức hoặc văn bản pháp lý sai nhưng diễn đạt rất tự tin. |
| 25 | **Human-in-the-Loop (HITL)** — Con người kiểm chứng AI | Responsible AI | Mọi đầu ra AI đều phải đối chiếu bằng SQL/Excel và được con người phê duyệt. |

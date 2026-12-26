# Module 1: Mô hình Kinh doanh, Vận hành & KPI Điện gió (Cân bằng Quản trị & Kỹ thuật)

> **Mục tiêu cho vị trí TRANS-06:** Hiểu đủ sâu nguyên lý kỹ thuật để trao đổi trôi chảy với kỹ sư nhà máy điện gió (O&M/SCADA), đồng thời nắm vững cấu trúc chi phí–doanh thu và KPI để phân tích dữ liệu cho Ban Tái cơ cấu và Chuyển đổi AI tại EMI.  
> **Ngày rà soát nguồn:** 26/12/2026.

---

## 1. Chuỗi giá trị một Chủ đầu tư Điện gió (IPP — Independent Power Producer)

Công ty Cổ phần Đầu tư EMI hoạt động theo mô hình **Chủ đầu tư phát điện độc lập (IPP)** với cụm điện gió **Nhơn Hòa 1 (50 MW)** & **Nhơn Hòa 2 (50 MW)** tại Chư Pưh, Gia Lai. Một dự án điện gió đi qua 4 giai đoạn lớn:

```mermaid
flowchart LR
    A["1. Phát triển dự án (2–4 năm)<br/>Đo gió 12–24 tháng, Quy hoạch,<br/>Đấu nối, PPA, Thu xếp vốn"] --> B["2. Xây dựng & Đấu nối (1–2 năm)<br/>Hợp đồng EPC, Tua-bin Vestas,<br/>TBA 33/220kV, Đóng điện COD"]
    B --> C["3. Vận hành & Bảo trì O&M (20–25 năm)<br/>Giám sát SCADA, Bảo trì định kỳ,<br/>Đối soát sản lượng & Thanh toán"]
    C --> D["4. Tối ưu & Tái cơ cấu<br/>Phân tích dữ liệu, Giảm cắt giảm,<br/>Chuyển đổi số & AI"]
```

- **Đặc thù tài chính cốt lõi:** **CAPEX rất lớn (chiếm 75–85% vòng đời)** tập trung ở giai đoạn đầu (mua tua-bin, móng trụ, trạm biến áp 220kV), còn **OPEX hàng năm thấp** (O&M, bảo hiểm, thuê đất, lãi vay) vì nhiên liệu gió miễn phí.
- **Hệ quả quản trị:** Doanh thu gần như bằng `Sản lượng phát lên lưới (MWh) × Giá bán điện (PPA/FIT)`. Mọi **1% mất sản lượng** (do dừng máy ngoài kế hoạch hoặc cắt giảm lưới) đều đánh thẳng vào **lợi nhuận ròng và dòng tiền trả nợ ngân hàng (DSCR)**.

---

## 2. Kiến thức Kỹ thuật Nền tảng (Gắn với Tua-bin Vestas V150 tại Nhơn Hòa 1)

| Thành phần / Thông số | Giải thích dễ hiểu cho Business Analyst | Ý nghĩa quản trị & Dữ liệu |
|---|---|---|
| **Vestas V150-4.2 MW** | Đường kính rotor **150 m** (diện tích quét ~17.671 m²), tối ưu cho vùng gió thấp–trung bình (như Tây Nguyên). | Công suất cực đại 1 tua-bin là ~4,2 MW → trần sản lượng vật lý là **100,8 MWh/ngày** (dùng để bắt lỗi nhập nhầm kWh→MWh!). |
| **Power Curve (Đường cong công suất)** | Đồ thị quan hệ giữa tốc độ gió (`m/s`) và công suất phát (`MW`): **Cut-in** (~3 m/s: bắt đầu quay), **Rated** (~10–12,5 m/s: đạt max), **Cut-out** (~22,5–25 m/s: tự dừng để bảo vệ thiết bị). | Công suất gió tỷ lệ với **lập phương tốc độ gió** ($P \propto v^3$). Gió tăng 10% → năng lượng gió tăng ~33%. |
| **Pitch Control & Yaw System** | *Pitch* xoay góc cánh để đón gió tối ưu hoặc hãm khi bão; *Yaw* xoay cả đầu tua-bin (nacelle) hướng về phía gió. | Lỗi Pitch/Gearbox (như trường hợp mô phỏng `NH2-T09` & `NH1-T07`) là nguyên nhân phổ biến gây giảm Availability. |
| **Wake Effect (Hiệu ứng dòng xoáy)** | Tua-bin đứng trước làm chậm và nhiễu động luồng gió thổi tới tua-bin đứng sau. | Làm giảm sản lượng cụm ~5–10% so với tính toán từng tua-bin rời rạc. |
| **TBA 33/220kV & Đấu nối** | Điện từ tua-bin (33kV) được gom về trạm biến áp nâng áp lên **220kV** để hòa vào lưới truyền tải quốc gia. | Tổn thất điện năng trên đường dây nội bộ & giới hạn công suất TBA ảnh hưởng trực tiếp tới sản lượng thương phẩm tại công-tơ ranh giới. |
| **SCADA (Supervisory Control and Data Acquisition)** | Hệ thống thu thập dữ liệu thời gian thực (thường theo chu kỳ 10 phút) về tốc độ gió, nhiệt độ hộp số, công suất, mã lỗi. | Là **hệ thống OT trọng yếu** — thực tập sinh tuyệt đối không truy cập trực tiếp mà chỉ làm việc trên dữ liệu trích xuất/giả lập được cấp quyền. |

---

## 3. Bộ KPI Quản trị Điện gió Chuẩn Quốc tế

1. **Capacity Factor — CF (%) (Hệ số công suất):**
   $$\text{CF} = \frac{\text{Tổng sản lượng phát thực tế (MWh)}}{\text{Công suất đặt (MW)} \times \text{Tổng số giờ trong kỳ}}$$
   - *Lưu ý sống còn khi làm Excel/SQL/AI:* Luôn tính bằng **tổng trọng số** (tổng sản lượng chia tổng công suất × giờ), **không** lấy trung bình cộng đơn giản của các tháng/ngày. Mức CF điện gió trên bờ tốt tại Việt Nam thường nằm trong khoảng **32%–42%** (mô phỏng EMI ~37,9%).
2. **Availability — Độ sẵn sàng (Chuẩn IEC 61400-26-1:2019):**
   - **Time-based Availability (TBA):** Tỷ lệ % thời gian tua-bin ở trạng thái sẵn sàng phát điện (mục tiêu chuẩn ngành **≥ 97%**).
   - **Production-based Availability (PBA):** Tỷ lệ % sản lượng thực tế so với sản lượng khả dụng. *Tại sao PBA quan trọng hơn TBA?* Vì mất 1 ngày bảo trì vào mùa gió mạnh (T12) làm hụt tiền gấp **3–4 lần** so với mất 1 ngày mùa gió yếu (T05), dù TBA giảm như nhau!
3. **P50 và P90 Energy Yield (Xác suất vượt ngưỡng sản lượng):**
   - **P50:** Mức sản lượng năm có **50% xác suất** đạt được hoặc vượt qua (kịch bản trung vị — chủ đầu tư dùng tính IRR/NPV).
   - **P90:** Mức sản lượng thận trọng có **90% xác suất** đạt được hoặc vượt qua (ngân hàng/bên cho vay dùng để thẩm định khả năng trả nợ **DSCR**).
4. **Grid Curtailment (Cắt giảm công suất lưới):**
   - Lượng điện tua-bin hoàn toàn có thể phát nhưng bị đơn vị điều độ (**NSMO**) yêu cầu giảm phát do quá tải đường dây 220kV/500kV hoặc thừa nguồn cục bộ.
5. **LCOE (Levelized Cost of Energy):**
   - Chi phí quy dẫn trên mỗi MWh điện sản xuất trong suốt vòng đời dự án (tính cả CAPEX + OPEX chiết khấu theo WACC), dùng để so sánh hiệu quả đầu tư với giá bán điện PPA/FIT.

---

## 4. Nguồn Tham khảo Uy tín

1. **EMI Investment JSC** — Thông số công khai Nhơn Hòa 1 & 2 (50 MW × 2, Vestas V150, TBA 33/220kV, ~332.000 MWh/năm): `https://emi.com.vn/nhon-hoa-1/` và `https://emi.com.vn/wind-power/`
2. **Vestas Wind Systems** — *Life Cycle Assessment of Electricity Production from an onshore V150-4.2 MW Wind Plant*: `https://www.vestas.com/en/sustainability/reports-and-ratings/lcas`
3. **IEC 61400-26-1:2019** — *Wind energy generation systems — Availability for wind energy generation systems*: `https://webstore.iec.ch/en/publication/62548`
4. **IRENA (International Renewable Energy Agency)** — *Economic Assessment of PV and Wind for Energy Planning* (LCOE, Capacity Factor, P50/P90): `https://www.irena.org/`
5. **NREL (National Renewable Energy Laboratory)** — *P50/P90 Analysis & Wind Resource Assessment*: `https://docs.nlr.gov/docs/fy12osti/54488.pdf`

# Module 1: Danh mục Năng lượng Tái tạo EMI, Tài chính Dự án & Kỹ thuật Điện gió – Mặt trời

> **Mục tiêu cho vị trí TRANS-06:** Nắm trọn danh mục 105 MW năng lượng tái tạo của EMI (Điện gió + Điện mặt trời áp mái), hiểu cấu trúc tài chính Project Finance (CAPEX/OPEX/DSCR/P90) và làm chủ nguyên lý vật lý – kỹ thuật Vestas V150 để giao tiếp ngang hàng với cả kỹ sư nhà máy lẫn Ban Lãnh đạo.  
> **Ngày rà soát nguồn:** 26/12/2026.

---

## 1. Toàn cảnh Danh mục Năng lượng Tái tạo của EMI (105 MW công khai tại Tây Nguyên)

Theo thông tin công bố chính thức trên `https://emi.com.vn`, **Công ty Cổ phần Đầu tư EMI** (thành lập 05/2021, trụ sở tại 25 Lý Thường Kiệt, Hà Nội) đang sở hữu/vận hành **+100 MW năng lượng tái tạo** (~332.000 MWh/năm, giảm ~256.000 tấn CO2/năm), bao gồm:

| Dự án / Tài sản | Loại hình | Địa điểm | Quy mô & Thông số công khai | Chủ đầu tư / Mốc COD |
|---|---|---|---|---|
| **Nhà máy Điện gió Nhơn Hòa 1** | Điện gió trên bờ | Xã Ia Phang, Chư Pưh, Gia Lai | **50 MW** · 12 × Vestas V150 · TBA 33/220kV (1×63MVA) · ĐZ 220kV ~5 km | CTCP Điện gió Nhơn Hòa 1 · COD **14–22/10/2021** |
| **Nhà máy Điện gió Nhơn Hòa 2** | Điện gió trên bờ | Xã Chư Don, Chư Pưh, Gia Lai | **50 MW** · 12 × Vestas V150 · Đấu nối chung TBA 220kV Nhơn Hòa | CTCP Đầu tư NL Nhơn Hòa 2 · COD **14–22/10/2021** |
| **Chư Sê 1, Chư Sê 2, Chư Sê 3** | ĐMT áp mái | Chư Sê, Gia Lai | **3 MW** (1 MW × 3 dự án) | Danh mục Solar Power — `emi.com.vn/solar-power/` |
| **Cường Quốc & Đại Phát** | ĐMT áp mái | Đắk Tô, Kon Tum | **2 MW** (1 MW × 2 dự án) | Danh mục Solar Power — `emi.com.vn/solar-power/` |

### So sánh đặc thù vận hành & quản trị: Điện gió trên bờ vs. Điện mặt trời áp mái

| Tiêu chí | Điện gió trên bờ (Nhơn Hòa 1 & 2) | Điện mặt trời áp mái (Chư Sê, Đắk Tô) |
|---|---|---|
| **Khung giờ phát** | 24/24h (cả ban đêm), đỉnh mùa gió Đông Bắc (T11–T02) | Chỉ ban ngày (06h–17h, đỉnh 10h–14h), mạnh mùa khô |
| **KPI hiệu suất chính** | Capacity Factor (CF ~32–42%), TBA & PBA (`IEC 61400-26`) | Performance Ratio (PR ~78–84%), suy hao tấm pin 0,4–0,6%/năm |
| **Rủi ro vận hành lớn nhất** | Cắt giảm lưới 220kV, lỗi cơ khí đắt tiền (Gearbox, Pitch, Main Bearing) | Lỗi Inverter, bụi bẩn/bóng râm (Soiling), cắt giảm giờ trưa |
| **Cơ chế giá lịch sử** | FIT điện gió QĐ 39/2018: **8,5 US¢/kWh** (COD trước 01/11/2021) | FIT 2 ĐMT áp mái QĐ 13/2020: **8,38 US¢/kWh** (COD trước 31/12/2020) hoặc tự sản tự tiêu / bán dư |

---

## 2. Mô hình Tài chính Dự án Điện gió (Project Finance) & Bài toán Nhơn Hòa 1

Mỗi nhà máy điện gió thường vận hành qua một công ty dự án độc lập (**SPV — Special Purpose Vehicle**) vay vốn theo cơ chế **Non-Recourse Project Finance**:
- **Cấu trúc vốn điển hình:** **70–75% Nợ vay ngân hàng** (kỳ hạn 12–15 năm) + **25–30% Vốn chủ sở hữu**, trong khi PPA kéo dài **20 năm**.
- **Cơ cấu chi phí:** **CAPEX chiếm 75–85%** vòng đời (tua-bin Vestas chiếm ~65–70% CAPEX); **OPEX hàng năm chỉ ~10–15% doanh thu** → **Biên EBITDA ~82–88%**.
- **Chỉ số sống còn với ngân hàng — DSCR:**
  $$\text{DSCR} = \frac{\text{CFADS (Dòng tiền sẵn sàng trả nợ)}}{\text{Nợ gốc + Lãi vay đến hạn}}$$
  Ngân hàng yêu cầu **DSCR ≥ 1,20x–1,30x trên kịch bản thận trọng P90**. Nếu cắt giảm lưới kéo DSCR tụt dưới ngưỡng *Lock-up* (1,10x–1,15x), dự án bị *Cash Sweep* (giữ tiền mặt trả nợ, chưa được chia cổ tức).

> **Bài toán P&L & Độ nhạy mẫu cho Nhơn Hòa 1 (50 MW — giả định tham khảo chuẩn ngành):**
> - CAPEX ước tính (~1,6 triệu USD/MW): ~**2.000 tỷ VNĐ** (vay 1.400 tỷ, vốn chủ 600 tỷ).
> - Doanh thu năm giả lập (`169.511 MWh × 2,125 triệu VNĐ/MWh`): **360,2 tỷ VNĐ**.
> - OPEX (~13% doanh thu): **~47 tỷ VNĐ** → **EBITDA ≈ 313 tỷ VNĐ (86,9%)**.
> - **Độ nhạy:** Vì ~90% chi phí là cố định, cứ **mất 1% sản lượng** (~1.695 MWh) sẽ làm giảm trực tiếp **~3,6 tỷ VNĐ lợi nhuận trước thuế & dòng tiền trả nợ**.

---

## 3. Vật lý Khí động học & Kỹ thuật Tua-bin Vestas V150-4.2MW

Công suất cơ học khai thác từ gió tuân theo phương trình:
$$P = \frac{1}{2} \rho A v^3 C_p$$

- **$\rho$ (Mật độ không khí):** Mực nước biển 1,225 kg/m³; tại cao nguyên **Gia Lai (600–800 m)** không khí loãng hơn **~7–9%** ($\rho \approx 1{,}12\text{–}1{,}14\text{ kg/m}^3$) → luôn cần **Air Density Correction** khi đối chiếu Power Curve chuẩn.
- **$A$ (Diện tích quét cánh):** Đường kính rotor 150 m → $A = \pi \times 75^2 \approx 17.671\text{ m}^2$ (~2,4 sân bóng đá).
- **$v^3$ (Lập phương tốc độ gió):** Gió tăng 10% → năng lượng gió tăng **33,1%** ($1{,}1^3 = 1{,}331$).
- **$C_p$ (Hệ số công suất khí động học):** Giới hạn vật lý Betz Limit là **59,3%**; tua-bin thương mại đạt ~45–48%.

### 4 Vùng làm việc trên Power Curve & Quy tắc Kiểm toán Dữ liệu

| Vùng Power Curve | Tốc độ gió (v) | Cơ chế điều khiển | Quy tắc Kiểm toán Dữ liệu cho BA |
|---|---|---|---|
| **Vùng 1 (Dưới Cut-in)** | < 3,0 m/s | Tua-bin ở trạng thái *Standby* | Gió < 2 m/s mà phát cao → cờ lỗi cảm biến Anemometer |
| **Vùng 2 (Tăng trưởng)** | 3,0 – 11,0 m/s | Bám cực đại $C_p$, công suất tăng theo $v^3$ | Nhạy cảm nhất với lệch hướng Yaw & bám bẩn cánh |
| **Vùng 3 (Định mức — Rated)** | 11,0 – 22,5/25 m/s | Pitch xoay cánh xả gió (*Feathering*) giữ công suất phẳng 4,2 MW | Trần vật lý ngày: **100,8 MWh/ngày** → bắt lỗi nhập nhầm kWh |
| **Vùng 4 (Trên Cut-out)** | > 25,0 m/s | Hãm dừng khẩn cấp chống gãy kết cấu khi bão | Gió trung bình ngày > 35 m/s là bất khả thi vật lý |

---

## 4. Chuỗi Tổn thất Gross → Net Waterfall & 3 Loại Availability (IEC 61400-26-1:2019)

- **Chuỗi 5 lớp tổn thất:** `Gross Energy (215.000 MWh)` → Wake Loss (-7%) → Availability Loss (-2,5%) → Electrical/Substation Loss (-2,5%) → Environmental/Perf (-1,5%) → Grid Curtailment (-8,3%) → **Net Metered Generation ≈ 171.575 MWh**.
- **Phân biệt 3 loại Availability:**
  1. **Time-based Availability (TBA):** `% thời gian sẵn sàng` (mục tiêu ≥ 97%).
  2. **Production-based Availability (PBA):** `% sản lượng thực tế / sản lượng khả dụng` — phản ánh đúng thiệt hại doanh thu theo mùa gió.
  3. **Contractual Availability:** Tính theo hợp đồng O&M với hãng OEM (loại trừ lỗi lưới, lệnh cắt giảm NSMO, bão) để tính thưởng/phạt **Liquidated Damages (LD)**.

---

## 5. Nguồn Tham khảo Uy tín
1. **EMI Investment JSC:** `https://emi.com.vn/vi/nhon-hoa-1/`, `https://emi.com.vn/vi/nhon-hoa-2/`, `https://emi.com.vn/solar-power/`
2. **Vestas Wind Systems:** *LCA of Electricity Production from an onshore V150-4.2 MW Wind Plant* (`vestas.com`)
3. **IEC 61400-26-1:2019:** *Availability for wind energy generation systems* (`https://webstore.iec.ch/en/publication/62548`)
4. **IRENA & NREL:** *P50/P90 Analysis, Capacity Factor & LCOE* (`https://www.irena.org/`, `https://docs.nlr.gov/docs/fy12osti/54488.pdf`)

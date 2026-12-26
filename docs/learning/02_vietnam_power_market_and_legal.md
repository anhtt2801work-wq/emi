# Module 2: Thị trường Điện (VWEM), Điều độ NSMO & Pháp lý Năng lượng Tái tạo VN (2018–2026)

> **Mục tiêu cho vị trí TRANS-06:** Nắm vững thể chế ngành điện Việt Nam (MOIT – NSMO – EVNNPT – EPTC – EVNPC), quy trình điều độ AGC & đối soát thanh toán công-tơ ranh giới, tiến hóa pháp lý giá điện tái tạo 2018–2026 và bài toán dòng tiền hợp đồng kỳ hạn CfD trong Virtual DPPA.  
> **Ngày tra cứu & cập nhật:** 26/12/2026.

---

## 1. Bản đồ Thể chế Ngành điện Việt Nam & Điều độ NSMO

| Đơn vị | Vai trò & Quyền hạn chính | Điểm giao tiếp trực tiếp với EMI |
|---|---|---|
| **Bộ Công Thương (MOIT)** | Quản lý nhà nước, cấp phép điện lực, khung giá phát điện, quy hoạch điện | Chính sách giá, điều chỉnh QHĐ VIII, thanh kiểm tra tuân thủ |
| **NSMO (tách từ A0 tháng 08/2024)** | Công ty TNHH MTV Vận hành HTĐ & Thị trường điện QG (QĐ 752/QĐ-TTg & QĐ 353/QĐ-UBQLV), trực thuộc MOIT | Lập lịch huy động **48 chu kỳ 30 phút/ngày** (VWEM), gửi tín hiệu cắt giảm **AGC** xuống RTU/SCADA nhà máy |
| **EVNNPT** | Tổng công ty Truyền tải điện Quốc gia (lưới 220kV–500kV) | Đấu nối TBA 220kV Nhơn Hòa vào đường dây 220kV **Pleiku 2 – Krông Buk** |
| **EVN / EPTC** | Công ty Mua bán điện (bên mua buôn duy nhất cho PPA truyền thống) | Ký PPA 20 năm, chốt biên bản công-tơ hàng tháng & thanh toán tiền điện |
| **Các Tổng công ty Điện lực (EVNPC)** | Phân phối & bán lẻ điện (VD: EVNCPC tại Tây Nguyên) | Mua ĐMT áp mái & cấp điện vật lý trong mô hình Virtual DPPA |

---

## 2. Quy trình Đối soát Sản lượng & Thanh toán Hàng tháng (Monthly Settlement)

1. **Đọc chỉ số công-tơ ranh giới (00h00 ngày 01 tháng sau):** Đọc công-tơ chính & dự phòng (cấp chính xác 0.2S) tại điểm giao nhận 220kV. Sản lượng tại đây luôn thấp hơn tổng sản lượng đầu cực 24 tua-bin SCADA khoảng **2–3%** do tổn thất cáp ngầm 33kV và máy biến áp 33/220kV.
2. **Đối chiếu lệnh cắt giảm NSMO & sự cố lưới:** Tách bạch *Metered Net Generation* với *Grid Curtailment (AGC)* để báo cáo quản trị và tính *Contractual Availability* với Vestas.
3. **Lập Biên bản xác nhận sản lượng & quy đổi tỷ giá:** Đơn giá FIT 8,5 US¢/kWh quy đổi theo tỷ giá trung tâm NHNN tại ngày lập hóa đơn theo điều khoản PPA.
4. **Xuất hóa đơn VAT & theo dõi công nợ:** EPTC thanh toán theo chu kỳ PPA (thường 30–45 ngày).

---

## 3. Tiến hóa Khung Pháp lý Giá Điện Tái tạo Việt Nam (2018 → 2026)

| Cơ chế / Văn bản | Hiệu lực & Phạm vi | Cơ chế giá & Rủi ro tài chính |
|---|---|---|
| **FIT Điện gió (`QĐ 39/2018/QĐ-TTg`)** | COD trước **01/11/2021** (Nhơn Hòa 1 & 2 COD 14–22/10/2021) | **8,5 US¢/kWh** (onshore), **9,8 US¢/kWh** (nearshore) trong 20 năm, neo USD. Rủi ro chính: cắt giảm lưới & O&M. |
| **FIT 2 ĐMT áp mái (`QĐ 13/2020/QĐ-TTg`)** | COD trước **31/12/2020** | **8,38 US¢/kWh** (20 năm). Với ĐMT mái nhà mới tự sản tự tiêu, **NĐ 243/2026** nâng tỷ lệ bán điện dư từ 20% lên tối đa **50% sản lượng phát**. |
| **Giá chuyển tiếp (`QĐ 21/QĐ-BCT`)** | Dự án lỡ hạn FIT | Trần onshore 2023: **1.587,12 VNĐ/kWh** (cố định VNĐ, không neo USD) → rủi ro tỷ giá & kiểm toán chi phí đầu tư. |
| **Luật Điện lực 2024 (`61/2024/QH15`)** | Hiệu lực **01/02/2025** | Luật hóa điện gió ngoài khơi, giá điện 2 thành phần, hệ thống lưu trữ **BESS** và thị trường điện cạnh tranh. |
| **Điều chỉnh QHĐ VIII (`QĐ 768/QĐ-TTg`)** | Ban hành **15/04/2025** (từ QĐ 500/QĐ-TTg) | Đẩy mạnh điện gió, BESS và nâng cấp lưới **220kV–500kV Tây Nguyên** giải tỏa cắt giảm tại Gia Lai. |
| **Cơ chế DPPA (`NĐ 57/2025` & `NĐ 243/2026`)** | NĐ 57/2025 (03/03/2025) thay NĐ 80/2024; NĐ 243/2026 (26/06/2026) sửa đổi bổ sung | **Đường dây riêng:** đã gỡ trần giá (NQ 253/2025/QH15 & NĐ 243/2026). **Lưới quốc gia:** điện gió ≥ 10 MW, khách hàng ≥ 200.000 kWh/tháng, mở rộng đơn vị bán lẻ điện KCN/KCX/Khu CNC. |

---

## 4. Giải phẫu Dòng tiền Hợp đồng Kỳ hạn Chênh lệch (CfD) trong Virtual DPPA

Trong **DPPA qua Lưới điện Quốc gia**, cấu trúc gồm 3 lớp hợp đồng (Bán trên VWEM nhận giá **SMP** + Ký **CfD** chốt giá cam kết $P_c$ với khách hàng lớn + Khách hàng mua điện vật lý từ EVNPC).

> **Ví dụ số cụ thể ($P_c = 1.850$ VNĐ/kWh):**
> - **Kịch bản A (Giờ gió mạnh, SMP = 1.400 VNĐ/kWh):** Nhà máy gió nhận `1.400 VNĐ` từ VWEM; Khách hàng lớn thanh toán bù chênh lệch `+450 VNĐ/kWh` → Nhà máy gió thu đủ **1.850 VNĐ/kWh**.
> - **Kịch bản B (Giờ cao điểm, SMP = 2.100 VNĐ/kWh):** Nhà máy gió nhận `2.100 VNĐ` từ VWEM, hoàn phần chênh `250 VNĐ/kWh` cho Khách hàng lớn → Nhà máy gió vẫn thu ổn định **1.850 VNĐ/kWh**, khách hàng được bảo vệ khỏi biến động tăng giá!

---

## 5. Nguồn Tham khảo Uy tín
1. **Cổng Thông tin Chính phủ:** Thành lập NSMO từ A0 (`QĐ 752/QĐ-TTg`, `QĐ 353/QĐ-UBQLV`) — `https://xaydungchinhsach.chinhphu.vn/`
2. **GV Lawyers & Thư viện Pháp luật (2025–2026):** Luật Điện lực 61/2024/QH15, NĐ 57/2025/NĐ-CP, NĐ 243/2026/NĐ-CP, QĐ 768/QĐ-TTg — `https://gvlawyers.com.vn/mua-ban-dien-truc-tiep-dppa/`
3. **EMI Investment JSC:** Tin tức đóng điện TBA 220kV Nhơn Hòa (`https://emi.com.vn/news-2/`)

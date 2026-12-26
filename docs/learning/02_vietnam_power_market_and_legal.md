# Module 2: Thị trường Điện & Khung Pháp lý Điện gió Việt Nam (Cập nhật 2024–2026)

> **Mục tiêu cho vị trí TRANS-06:** Nắm chắc cấu trúc các bên tham gia thị trường điện Việt Nam (EVN, NSMO, EPTC) và các văn bản pháp lý cốt lõi ảnh hưởng trực tiếp tới doanh thu, quy hoạch và chiến lược chuyển đổi của các nhà máy điện gió như EMI.  
> **Ngày tra cứu & cập nhật:** 26/12/2026.

---

## 1. Bản đồ Các bên Tham gia Thị trường Điện Việt Nam

```mermaid
flowchart TB
    MOIT["Bộ Công Thương (MOIT)<br/>Cơ quan quản lý nhà nước & Khung giá"] --> NSMO["NSMO (tách từ A0 - 08/2024)<br/>Vận hành HTĐ & Thị trường điện Quốc gia<br/>(Ra lệnh điều độ / Cắt giảm công suất)"]
    IPP["Chủ đầu tư Điện gió (IPP)<br/>VD: EMI — Nhơn Hòa 1 & 2"] -- "Phát điện lên lưới 220kV" --> NPT["EVNNPT<br/>Truyền tải điện Quốc gia (220kV–500kV)"]
    IPP -- "Hợp đồng PPA (FIT / Thị trường)" --> EPTC["EVN / EPTC<br/>Công ty Mua bán điện"]
    IPP -. "Hợp đồng DPPA (NĐ 57/2025 & 243/2026)" .-> CUST["Khách hàng sử dụng điện lớn<br/>(Nhà máy, Data Center, KCN)"]
    NPT --> PC["Các Tổng Công ty Điện lực (EVNPC)<br/>Phân phối & Bán lẻ"]
```

### Điểm cập nhật quan trọng để ghi điểm khi phỏng vấn: **Từ A0 sang NSMO**
- Trước tháng 8/2024, Trung tâm Điều độ Hệ thống điện Quốc gia (**A0**) trực thuộc EVN.
- Theo **Quyết định 752/QĐ-TTg, 753/QĐ-TTg** và **Quyết định 353/QĐ-UBQLV (05/08/2024)**, Chính phủ đã tách A0 khỏi EVN để thành lập **NSMO** (*Công ty TNHH MTV Vận hành hệ thống điện và Thị trường điện Quốc gia*) trực thuộc Bộ Công Thương nhằm đảm bảo tính độc lập, minh bạch trong điều độ và vận hành thị trường điện cạnh tranh.
- Khi nhắc đến lệnh cắt giảm công suất (curtailment) hay kế hoạch huy động nguồn hiện nay, dùng đúng thuật ngữ **NSMO (trước đây là A0)** thể hiện ứng viên cập nhật sát thực tế ngành điện.

---

## 2. Tiến hóa Cơ chế Giá Điện gió & Hợp đồng PPA tại Việt Nam

| Giai đoạn / Cơ chế | Văn bản pháp lý chính | Đối tượng áp dụng | Cơ chế giá & Tác động quản trị |
|---|---|---|---|
| **1. Giá ưu đãi FIT** | **QĐ 39/2018/QĐ-TTg** | Dự án điện gió trên bờ đạt **COD trước 01/11/2021** (bao gồm **Nhơn Hòa 1**, COD 14–22/10/2021). | **8,5 US cents/kWh** cố định trong 20 năm (chưa VAT), quy đổi theo tỷ giá trung tâm. Rủi ro giá thấp, nhưng rủi ro lớn nhất là **cắt giảm lưới** và **độ sẵn sàng thiết bị**. |
| **2. Dự án chuyển tiếp** | **QĐ 21/QĐ-BCT (2023)** & khung giá hằng năm của MOIT | Dự án điện gió lỡ hạn COD 01/11/2021. | Áp trần khung giá bằng VNĐ (mức trần điện gió trên bờ 2023 là **1.587,12 VNĐ/kWh**), đàm phán trực tiếp với EVN dựa trên kiểm toán chi phí đầu tư. |
| **3. Mua bán điện trực tiếp (DPPA)** | **NĐ 80/2024/NĐ-CP** → thay thế bởi **NĐ 57/2025/NĐ-CP (03/03/2025)** → sửa đổi bởi **NĐ 243/2026/NĐ-CP (26/06/2026)** | Nhà máy điện tái tạo (điện gió/mặt trời ≥ 10 MW với mô hình lưới quốc gia) bán cho khách hàng lớn (≥ 200.000 kWh/tháng), trung tâm dữ liệu, đơn vị bán lẻ trong KCN/KCX. | Gồm 2 mô hình:<br>• **Đường dây riêng:** Giao nhận vật lý trực tiếp, đã gỡ trần giá theo NQ 253/2025/QH15 & NĐ 243/2026.<br>• **Lưới quốc gia (Virtual/Synthetic DPPA):** Bán điện trên thị trường giao ngay (VWEM) + ký **Hợp đồng kỳ hạn chênh lệch (CfD)** với khách hàng lớn. |
| **4. Khung pháp lý nền & Quy hoạch** | **Luật Điện lực 61/2024/QH15** (hiệu lực 01/02/2025) & **QĐ 768/QĐ-TTg (15/04/2025)** điều chỉnh Quy hoạch điện VIII (từ QĐ 500/QĐ-TTg). | Toàn ngành điện lực Việt Nam giai đoạn 2025–2030, tầm nhìn 2050. | Mở hành lang cho điện gió, điện lưu trữ (BESS), giải tỏa lưới 220kV–500kV Tây Nguyên và phát triển thị trường điện cạnh tranh minh bạch. |

---

## 3. Vì sao Điện gió Tây Nguyên (Gia Lai) hay bị Cắt giảm lưới?

Hiểu được điều này giúp bạn giải thích cực kỳ thuyết phục **Phát hiện #1** trong dự án:
1. **Lệch pha cung – cầu theo vùng:** Tây Nguyên (Gia Lai, Đắk Lắk) và Nam Trung Bộ có tốc độ gió rất tốt nhưng phụ tải tiêu thụ điện tại chỗ thấp; điện phải truyền tải đường dài qua lưới 220kV/500kV về khu vực kinh tế trọng điểm phía Nam hoặc phía Bắc.
2. **Đỉnh gió Đông Bắc (Tháng 11 – Tháng 2):** Nhiều nhà máy điện gió trong cụm cùng phát gần 100% công suất vào cùng khung giờ, gây quá tải cục bộ trạm biến áp/đường dây 220kV, buộc NSMO ra lệnh giảm phát để bảo vệ an toàn hệ thống.
3. **Vai trò của Ban Tái cơ cấu & Chuyển đổi AI:** Số hóa dữ liệu đối soát lệnh cắt giảm, dự báo gió/sản lượng ngắn hạn, tối ưu lịch bảo trì vào mùa gió thấp (T04–T06), và phân tích phương án thương mại mới (BESS, DPPA) cho các dự án mở rộng.

---

## 4. Nguồn Tham khảo Uy tín

1. **Cổng Thông tin Chính phủ / EVN** — Thành lập NSMO từ A0 (QĐ 752/QĐ-TTg, QĐ 753/QĐ-TTg, QĐ 353/QĐ-UBQLV): `https://xaydungchinhsach.chinhphu.vn/tach-trung-tam-dieu-do-he-thong-dien-quoc-gia-tu-evn-va-chu-truong-thanh-lap-cong-ty-moi-119240804171223846.htm`
2. **Thư viện Pháp luật / GV Lawyers (Cập nhật 2026)** — Luật Điện lực 61/2024/QH15, Nghị định 57/2025/NĐ-CP & Nghị định 243/2026/NĐ-CP về DPPA, Quyết định 768/QĐ-TTg điều chỉnh QHĐ VIII: `https://gvlawyers.com.vn/mua-ban-dien-truc-tiep-dppa/` và `https://thuvienphapluat.vn/`
3. **Quyết định 39/2018/QĐ-TTg** — Cơ chế hỗ trợ phát triển các dự án điện gió tại Việt Nam (FIT 8,5 US cents/kWh).
4. **EMI Investment JSC** — Thông tin dự án điện gió Nhơn Hòa 1 & 2 tại Gia Lai: `https://emi.com.vn/wind-power/`

# Module 3: Chuyển đổi số, Business Analysis & Responsible AI (Chuẩn vị trí TRANS-06)

> **Mục tiêu cho vị trí TRANS-06:** Nắm vững phương pháp làm việc bài bản của một Business Transformation & AI Intern — từ chuẩn hóa quy trình (SOP/BPMN), kiểm soát chất lượng dữ liệu (Data Quality) đến quản trị rủi ro AI (**NIST AI RMF 1.0**) và bảo mật hệ thống điều khiển (**NIST SP 800-82 Rev. 3**).  
> **Ngày rà soát nguồn:** 26/12/2026.

---

## 1. Khung Quản trị Rủi ro AI Có trách nhiệm — NIST AI RMF 1.0

Khi Ban Tái cơ cấu & Chuyển đổi AI thử nghiệm công cụ AI nội bộ, khung **NIST AI Risk Management Framework (AI RMF 1.0 — NIST AI 100-1)** là tiêu chuẩn quốc tế uy tín và thực tế nhất để áp dụng:

| Trụ cột NIST AI RMF | Câu hỏi cốt lõi | Cách áp dụng trực tiếp trong công việc TRANS-06 |
|---|---|---|
| **1. GOVERN (Quản trị)** | Ai có quyền dùng AI, trên dữ liệu nào, và ai chịu trách nhiệm phê duyệt? | Tuân thủ phạm vi quyền hạn: Thực tập sinh chỉ chạy AI trên dữ liệu giả lập/được cấp quyền; không nhập dữ liệu mật lên AI công khai; chuyên viên duyệt kết quả. |
| **2. MAP (Lập bản đồ ngữ cảnh)** | Tác vụ nào nên dùng AI, tác vụ nào có rủi ro sai lệch cao? | AI phù hợp để soạn nháp SOP, gợi ý công thức Excel/SQL, tóm tắt văn bản. **Không** giao AI tự tính KPI tài chính hay tự sửa số liệu vận hành mà không có công thức kiểm chứng. |
| **3. MEASURE (Đo lường & Kiểm chứng)** | Làm sao phát hiện lỗi, ảo giác (*hallucination*) và giới hạn của AI? | Ghi nhật ký thử nghiệm (*AI Test Log*): so sánh đầu ra AI với kết quả tính toán xác định từ SQL/Python/Excel (như 4 ca kiểm thử `AI-CHK-01..04` trong dự án này). |
| **4. MANAGE (Kiểm soát & Cải tiến)** | Khi phát hiện lỗi AI thì xử lý và ngăn lặp lại thế nào? | Đóng gói quy tắc chặn lỗi (*Guardrails*) vào SOP, cập nhật prompt chuẩn, và báo cáo giới hạn cho chuyên viên phụ trách. |

---

## 2. Quản trị Chất lượng Dữ liệu (6 Chiều Data Quality chuẩn DAMA-DMBOK)

Trước khi đưa dữ liệu vào Dashboard hay AI, thực tập sinh cần rà soát theo **6 chiều chất lượng dữ liệu**:

1. **Completeness (Tính đầy đủ):** Phát hiện ô trống (`NULL`) → *Quy tắc dự án:* Cách ly (`MISSING_VALUE`), không tự bịa số.
2. **Uniqueness (Tính duy nhất):** Không trùng khóa chính `(date, turbine_id)` → *Quy tắc dự án:* `DUPLICATE_RECORD`.
3. **Validity (Tính hợp lệ):** Đúng định dạng ngày ISO-8601, đúng danh mục 24 tua-bin, đúng miền vật lý (Availability ≤ 100%, gió ≤ 35 m/s) → `FORMAT_INCONSISTENCY`, `INVALID_ASSET_OR_DATE`, `PHYSICAL_IMPOSSIBILITY`.
4. **Accuracy (Tính chính xác):** Đúng đơn vị đo (`MWh` thay vì nhầm `kWh`) → `UNIT_MISMATCH_KWH`.
5. **Consistency (Tính nhất quán):** Đối chiếu cân bằng năng lượng `Net + Curtailment ≤ Gross Potential` → `RECONCILIATION_MISMATCH`.
6. **Timeliness (Tính kịp thời):** Dữ liệu chốt đúng chu kỳ báo cáo ngày/tháng theo kế hoạch đã thống nhất.

---

## 3. Kiến thức Business Analysis (BA) Cốt lõi cho Chuyển đổi số

- **Lập sơ đồ quy trình (Process Mapping / BPMN cơ bản):** Luôn tách rõ **As-Is** (quy trình hiện trạng đang làm thủ công bằng Excel rời rạc, dễ sai đơn vị) và **To-Be** (quy trình mục tiêu có cổng kiểm định tự động + Audit Log + Dashboard).
- **Tài liệu SOP chuẩn doanh nghiệp:** Một SOP tốt luôn có 5 phần: *Mục đích & Phạm vi → Vai trò & Phân quyền (RACI) → Lưu đồ các bước thực hiện → Tiêu chí nghiệm thu & Xử lý ngoại lệ → Biểu mẫu & Lịch sử phiên bản*.
- **Viết tài liệu nghiên cứu có kiểm chứng (JD Mục 2):** Mọi số liệu thị trường/pháp lý đều phải ghi đủ 3 yếu tố: **(1) Nguồn trích dẫn cụ thể**, **(2) Ngày tra cứu**, và **(3) Giả định tính toán** (ví dụ: tỷ giá 25.000 VNĐ/USD).

---

## 4. Vì sao Bảo mật OT/SCADA lại Tuyệt đối Quan trọng? (NIST SP 800-82 Rev. 3)

Trong mô tả công việc TRANS-06, EMI nhấn mạnh: *"Không sử dụng tài khoản chung, truy cập hệ thống SCADA, dữ liệu cá nhân hoặc dữ liệu mật ngoài phân quyền"*. Theo chuẩn **NIST SP 800-82 Rev. 3 (*Guide to Operational Technology Security*)**:
- **IT (Information Technology)** ưu tiên thứ tự **C-I-A**: *Confidentiality (Bảo mật) → Integrity (Toàn vẹn) → Availability (Sẵn sàng)*.
- **OT / SCADA (Operational Technology)** trong nhà máy điện ưu tiên ngược lại **A-I-C**: **An toàn con người & Sẵn sàng vận hành (Availability)** là số 1 — một sự cố truy cập trái phép hoặc mã độc trên SCADA có thể làm dừng tua-bin hoặc ảnh hưởng an toàn lưới điện 220kV.
- Do đó, doanh nghiệp năng lượng áp dụng nguyên tắc **phân vùng mạng (IT/OT Segmentation)** và **đặc quyền tối thiểu (Least Privilege)**: nhóm phân tích/AI chỉ làm việc trên bản sao dữ liệu đã trích xuất một chiều hoặc dữ liệu giả lập.

---

## 5. Nguồn Tham khảo Uy tín

1. **NIST AI RMF 1.0 (NIST AI 100-1)** — *Artificial Intelligence Risk Management Framework & Playbook*: `https://www.nist.gov/itl/ai-risk-management-framework/nist-ai-rmf-playbook`
2. **NIST AI 200-1 (2024)** — *AI Use Taxonomy: A Human-Centered Approach*: `https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.200-1.pdf`
3. **NIST SP 800-82 Rev. 3 (2023)** — *Guide to Operational Technology (OT) Security*: `https://csrc.nist.gov/pubs/sp/800/82/r3/final`
4. **DAMA-DMBOK 2** — *Data Management Body of Knowledge* (6 Dimensions of Data Quality).
5. **IIBA BABOK v3 / OMG BPMN 2.0** — Chuẩn phân tích nghiệp vụ & mô hình hóa quy trình doanh nghiệp.

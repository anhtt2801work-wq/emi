# Module 3: Chuyển đổi số, Business Analysis, Data Governance, Responsible AI & Bảo mật OT

> **Mục tiêu cho vị trí TRANS-06:** Làm chủ lộ trình chuyển đổi số doanh nghiệp năng lượng, bộ công cụ BA/SOP chuẩn doanh nghiệp, 6 chiều Data Quality kèm công thức Excel/SQL bắt lỗi trực tiếp, khung quản trị rủi ro AI **NIST AI RMF 1.0**, Safe Prompting 5 bước và bảo mật OT/SCADA theo **NIST SP 800-82 Rev. 3 (Mô hình Purdue)**.  
> **Ngày rà soát nguồn:** 26/12/2026.

---

## 1. Lộ trình 4 Cấp độ Chuyển đổi số & Bản đồ Use Case AI tại EMI

1. **Level 1 (Thủ công rời rạc):** Excel rời rạc, dễ nhầm đơn vị kWh/MWh, mất nhiều giờ tổng hợp.
2. **Level 2 (Chuẩn hóa SOP & Data Quality Gate):** Từ điển dữ liệu, `SOP-TRANS-01`, cổng kiểm định 7 Rules & `Data_Audit_Log` *(trọng tâm vai trò TRANS-06)*.
3. **Level 3 (BI & SQL Data Mart):** Dữ liệu sạch nạp vào SQLite/Warehouse, Dashboard KPI tự động & đối soát EPTC.
4. **Level 4 (AI có kiểm soát):** Dự báo gió 24–72h, cảnh báo sớm bất thường hộp số/Pitch, trợ lý AI nội bộ có kiểm chứng.

---

## 2. Công cụ Business Analysis (BA) Thực chiến: As-Is → To-Be & SOP 8 Phần

- **So sánh As-Is vs. To-Be (Lập báo cáo vận hành tuần/tháng):**
  - *As-Is:* Copy-paste thủ công, sửa đè file gốc mất dấu vết, dễ tính nhầm CF bằng `AVERAGE` không trọng số (mất 4–6 giờ).
  - *To-Be:* Cổng kiểm định tự động 7 Rules, cách ly dòng lỗi vào `Data_Audit_Log`, công thức `SUMIFS` đối chiếu SQLite (~15 phút).
- **Cấu trúc SOP chuẩn 8 mục:** (1) Mã hiệu & Phiên bản → (2) Mục đích & Phạm vi → (3) Vai trò & Ma trận RACI → (4) Lưu đồ BPMN (*As-Is / To-Be*) → (5) Hướng dẫn từng bước → (6) Xử lý ngoại lệ & Escalation → (7) Biểu mẫu đi kèm → (8) Lịch sử soát xét & Phê duyệt.
- **Chuẩn 3-Point Traceability:** Mọi nghiên cứu thị trường/pháp lý luôn ghi đủ **(1) Nguồn sơ cấp + (2) Ngày tra cứu + (3) Giả định tính toán**.

---

## 3. 6 Chiều Chất lượng Dữ liệu (DAMA-DMBOK) Kèm Công thức Excel & SQL

| Chiều Data Quality | Lỗi thực tế trong file điện gió | Công thức Excel & SQL bắt lỗi trực tiếp |
|---|---|---|
| **1. Completeness** | Ô trống (`NULL`) ở sản lượng / tốc độ gió | Excel: `=ISBLANK(N2)` · SQL: `WHERE net_generation_mwh IS NULL` → Cách ly, không bịa số |
| **2. Uniqueness** | Trùng dòng cùng ngày & mã tua-bin | Excel: `=COUNTIFS(B:B,B2,E:E,E2)>1` · SQL: `GROUP BY date, turbine_id HAVING COUNT(*)>1` |
| **3. Validity** | Ngày `2025-02-30`, mã `NH3-T01`, Availability > 100% | Excel: `=ISNA(MATCH(E2,ValidTurbines,0))` · Miền `0 <= avail <= 100`, `0 <= wind <= 35` |
| **4. Accuracy** | Nhầm `40.880 kWh` vào cột `MWh` | Trần Vestas V150: `=IF(N2>100.8,"CHECK_KWH_UNIT","OK")` |
| **5. Consistency** | `Net + Curtailment > Gross Potential` | Cân bằng năng lượng: `net_mwh + curtailment_mwh <= gross_potential_mwh * 1.02` |
| **6. Timeliness** | Chốt số liệu trễ lịch báo cáo | Đối chiếu `updated_at` với mốc SLA trong bảng tiến độ |

---

## 4. Quản trị Rủi ro AI (NIST AI RMF 1.0), 5 Bẫy AI & Safe Prompting 5 Bước

- **4 trụ cột NIST AI RMF 1.0 (`NIST AI 100-1`):** **GOVERN** (chính sách, phân quyền, cấm đưa dữ liệu mật lên AI công khai) → **MAP** (phân loại rủi ro Use Case) → **MEASURE** (đo lỗi/ảo giác qua *AI Test Log* đối chiếu SQL/Excel) → **MANAGE** (đóng gói Guardrails vào SOP).
- **5 bẫy AI phổ biến cần chặn:** (1) *Unweighted Average Bias*, (2) *Unit Blindness (kWh vs MWh)*, (3) *Silent Imputation (bịa số vào ô NULL)*, (4) *Regulatory Hallucination (trích văn bản hết hiệu lực)*, (5) *Shadow AI Data Leakage*.
- **Khung Safe Prompting 5 bước:** (1) Ẩn danh hóa dữ liệu → (2) Định nghĩa vai trò & phạm vi → (3) Cấm suy đoán (bắt buộc gắn cờ `[CẦN XÁC MINH]` nếu thiếu) → (4) Yêu cầu xuất công thức Excel/SQL kiểm chứng → (5) Chạy kiểm chứng độc lập (*Human-in-the-Loop*).

---

## 5. Bảo mật OT/SCADA theo NIST SP 800-82 Rev. 3 & Mô hình Purdue (Level 0–5)

| Tầng Purdue | Thành phần trong Nhà máy Điện gió | Ưu tiên bảo mật & Quyền Thực tập sinh |
|---|---|---|
| **Level 0–1 (Field / Control)** | Cảm biến gió, rung hộp số, PLC điều khiển Pitch/Yaw tua-bin | **OT — A-I-C (An toàn & Sẵn sàng số 1).** Cấm truy cập. |
| **Level 2–3 (SCADA / Plant Ops)** | Máy chủ SCADA, RTU nhận lệnh AGC từ NSMO, TBA 220kV | **OT trọng yếu.** Chỉ kỹ sư vận hành được phân quyền riêng. |
| **Level 3.5 (DMZ / Data Diode)** | Tường lửa công nghiệp & thiết bị truyền dữ liệu **một chiều** | Chặn mọi kết nối từ mạng IT/Internet đi ngược vào tua-bin. |
| **Level 4–5 (Enterprise IT / AI)** | ERP, Excel, BI Dashboard, kho dữ liệu phân tích, thử nghiệm AI | **IT — C-I-A.** Thực tập sinh chỉ làm việc ở tầng này bằng tài khoản cá nhân trên dữ liệu mẫu/giả lập. |

---

## 6. Nguồn Tham khảo Uy tín
1. **NIST AI RMF 1.0 (NIST AI 100-1):** `https://www.nist.gov/itl/ai-risk-management-framework/nist-ai-rmf-playbook`
2. **NIST SP 800-82 Rev. 3:** *Guide to Operational Technology (OT) Security* — `https://csrc.nist.gov/pubs/sp/800/82/r3/final`
3. **DAMA-DMBOK 2** (6 Dimensions of Data Quality) & **IIBA BABOK v3** (As-Is/To-Be, SOP, RACI)

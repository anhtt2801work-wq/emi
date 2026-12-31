# EMI WindOps AI-Audit — Portfolio Ứng tuyển Vị trí TRANS-06

> **Hệ thống Chuẩn hóa Dữ liệu Vận hành Điện gió, Dashboard KPI Quản trị & Kiểm chứng AI Có trách nhiệm**  
> Thiết kế chuyên biệt cho **Ban Tái cơ cấu và Chuyển đổi AI — Công ty Cổ phần Đầu tư EMI (`https://emi.com.vn`)**  
> Vị trí mục tiêu: **TRANS-06 — Thực tập sinh Chuyển đổi số và AI (*Business Transformation & AI Intern*)**  
> **Live Web Dashboard (GitHub Pages):** https://anhtt2801work-wq.github.io/emi/

![Ảnh thực tế Nhà máy Điện gió Nhơn Hòa 1 — Chư Pưh, Gia Lai (Nguồn: emi.com.vn)](docs/assets/real_nhon_hoa_1.jpg)
*Ảnh thực tế Nhà máy Điện gió Nhơn Hòa 1 tại Chư Pưh, Gia Lai — Nguồn: [`emi.com.vn`](https://emi.com.vn/vi/nhon-hoa-1/)*

---

## Tuyên bố Bảo mật & Dữ liệu Giả lập (Tuân thủ Mục 3 JD)

- **100% dữ liệu vận hành trong dự án này là dữ liệu giả lập (*Synthetic / Simulated Data*)**, được hiệu chuẩn dựa trên các thông số công khai trên website chính thức `https://emi.com.vn` (Cụm điện gió **Nhơn Hòa 1 — 50 MW** & **Nhơn Hòa 2 — 50 MW** tại Chư Pưh, Gia Lai; 24 tua-bin **Vestas V150**; mốc công khai ~332.000 MWh/năm và ~256.000 tấn CO2 giảm phát thải/năm).
- **KHÔNG** sử dụng dữ liệu SCADA thật, thông tin nội bộ, dữ liệu cá nhân hay tài khoản doanh nghiệp.

---

## Ánh xạ Trực tiếp Yêu cầu JD TRANS-06 ↔ Minh chứng Trong Dự án

| Yêu cầu trong JD TRANS-06 | Minh chứng cụ thể trong Repository |
|---|---|
| **Hiểu mô hình kinh doanh & chỉ tiêu điện gió** | Bộ KPI chuẩn ngành (Capacity Factor, Technical Availability, Grid Curtailment, FIT 8,5 US cents/kWh, CO2 Avoided, O&M/MWh) trong [`data/clean/nhon_hoa_wind_ops_clean.xlsx`](data/clean/nhon_hoa_wind_ops_clean.xlsx) (sheet `KPI_Dictionary`) và [`docs/SOP_Data_Reporting_and_AI_Usage.md`](docs/SOP_Data_Reporting_and_AI_Usage.md). |
| **Thu thập, làm sạch, đối chiếu dữ liệu & báo cáo sai lệch** | Pipeline Python [`src/etl_audit_pipeline.py`](src/etl_audit_pipeline.py) áp dụng **7 quy tắc kiểm toán dữ liệu**, phát hiện **186/186 lỗi**, tránh thổi phồng **+187,94%** sản lượng thô; mọi sai lệch ghi vết vào `Data_Audit_Log` (không tự ý bịa số liệu). |
| **Kỹ năng Excel + Python + SQL + BI** | File Excel sạch có công thức động (`SUMIFS`, `AVERAGEIFS`, `IFERROR`), script mở rộng [`src/build_enterprise_data.py`](src/build_enterprise_data.py), cơ sở dữ liệu SQLite + **7 truy vấn đối chiếu** [`sql/kpi_queries.sql`](sql/kpi_queries.sql) (gồm rollup 105 MW & 377 MW), và Web Console tương tác 7 tab [`docs/index.html`](docs/index.html). |
| **Thử nghiệm AI có kiểm chứng (Responsible AI)** | Script [`src/ai_verification_demo.py`](src/ai_verification_demo.py) và báo cáo [`reports/01_executive_findings_and_ai_verification.md`](reports/01_executive_findings_and_ai_verification.md) chỉ rõ 4 lỗi điển hình của AI (trung bình không trọng số, mù đơn vị kWh/MWh, tự điền ô trống, nhầm cơ chế giá) và cách chặn bằng SQL/SOP. |
| **Lập sơ đồ quy trình, SOP, biểu mẫu chuẩn & tra cứu pháp lý** | Tài liệu [`docs/SOP_Data_Reporting_and_AI_Usage.md`](docs/SOP_Data_Reporting_and_AI_Usage.md) + sơ đồ **BPMN 2.0 4 làn** trên web + bộ **4 biểu mẫu chuẩn TRANS-06 (`BM-TRANS-01..04`)** xem trước trực tiếp & tải file Excel có công thức tại [`docs/templates/EMI_TRANS06_Standard_Templates.xlsx`](docs/templates/EMI_TRANS06_Standard_Templates.xlsx). |
| **Nghiên cứu chiến lược & Đề tài cải tiến (Mục 2 & 6)** | Báo cáo tư vấn quản trị **Case Study Chiến lược EMI 2026–2028 (105 MW → 377 MW · ~6.610 tỷ VNĐ CAPEX)** tại [`reports/02_emi_2026_2028_strategic_case_study.md`](reports/02_emi_2026_2028_strategic_case_study.md), tích hợp tương tác trong tab **Case Study 377 MW** (Issue Tree 4 bài toán, PMO 12 tháng, Stress-Test 272 MW hậu FIT + BESS + nợ 80%, 3 trụ cột giải pháp, Slide Deck 6 trang + ROI & 10 Q&A phản biện). |
| **Bài đánh giá tuyển dụng (Mục 7)** | Trả lời trọn vẹn yêu cầu: *làm sạch bảng Excel giả lập → tóm tắt 3 phát hiện trọng yếu → minh họa dùng AI hỗ trợ mà vẫn kiểm chứng kết quả*. |
| **Tự học chuyên môn Điện gió & AI (Mục 1 & 6)** | **Trung tâm Kiến thức (Learning Hub)** gồm 4 chuyên đề chuyên sâu trong [`docs/learning/`](docs/learning/) (Kinh doanh & Kỹ thuật Điện gió 105 MW EMI, Thị trường Điện & Pháp lý VN 2024–2026, BA/Data Quality/Responsible AI, BESS/Predictive O&M & 8 câu hỏi phỏng vấn EMI) + Từ điển 25 thuật ngữ song ngữ + Mini Quiz 12 câu + Thư viện 17 giáo trình/PDF/khóa học uy tín quốc tế & Việt Nam. |
| **Enterprise Web Console 7 Tab (Google Cloud / Material 3)** | 4 mô-đun cốt lõi trong [`docs/data/wow_modules.js`](docs/data/wow_modules.js) (Bản đồ Leaflet 105 MW + Pipeline 272 MW, What-If Simulator, Live 7-Rule CSV/Excel Auditor, AI Verification Lab) + 5 nâng cấp Enterprise trong [`docs/data/enterprise_suite.js`](docs/data/enterprise_suite.js) & [`docs/data/case_study_377mw.js`](docs/data/case_study_377mw.js): (1) **Live SQL Console (`sql.js` WebAssembly Read-Only)**; (2) **Slide-Over Drawer Đường cong công suất Vestas V150-4.2MW**; (3) **ĐMT áp mái 5 MWp & bổ trợ Gió–Mặt trời**; (4) **BPMN 4 làn & Hub 4 biểu mẫu Excel**; (5) **Tour tuyển dụng 60 giây & Xuất PDF A4 Executive Briefing**. |

---

## Tóm tắt 3 Phát hiện Kinh doanh & Vận hành Trọng yếu

1. **Cắt giảm lưới (*Grid Curtailment*) tập trung cao độ mùa gió Đông Bắc (T11–T02):** Chiếm **22.952,1 MWh = 75,3%** tổng lượng cắt giảm cả năm (**30.499,7 MWh**, ước tính **64,81 tỷ VNĐ** doanh thu hụt), đạt đỉnh **14,34%** vào tháng 12.
2. **Hai tua-bin suy giảm độ sẵn sàng mạn tính (`NH2-T09`, `NH1-T07`) & tối ưu lịch bảo trì:** `NH2-T09` (89,65%, lỗi Pitch Control) và `NH1-T07` (92,42%, lỗi Gearbox Vibration) kéo giảm hiệu suất đội; đồng thời bảo trì định kỳ trong mùa gió mạnh gây tổn thất cao gấp **3,8 lần** mùa gió thấp (T04–T06).
3. **Rủi ro sai lệch báo cáo +187,94% nếu thiếu Data Quality Gate:** Chỉ 18 dòng nhập nhầm đơn vị `kWh → MWh` và 34 dòng trùng lặp đã làm tổng sản lượng thô bị thổi phồng từ **328.514,7 MWh** lên **945.921,5 MWh**.

*(Xem chi tiết đầy đủ tại [`reports/01_executive_findings_and_ai_verification.md`](reports/01_executive_findings_and_ai_verification.md) và Case Study mở rộng 377 MW tại [`reports/02_emi_2026_2028_strategic_case_study.md`](reports/02_emi_2026_2028_strategic_case_study.md)).*

---

## Cấu trúc Dự án

```text
emi/
├── data/
│   ├── raw/
│   │   └── nhon_hoa_wind_ops_raw.xlsx          # Dữ liệu giả lập thô (8,794 dòng, 7 nhóm lỗi)
│   └── clean/
│       ├── nhon_hoa_wind_ops_clean.xlsx        # Excel sạch 4 sheet (Executive_Summary có công thức động + Audit Log)
│       └── emi_windops.db                      # Cơ sở dữ liệu SQLite (4 bảng: Wind, Audit, Rooftop Solar, Pipeline 2026)
├── src/
│   ├── generate_simulated_data.py              # Tạo dữ liệu giả lập chuẩn hóa theo Nhơn Hòa 1 & 2
│   ├── etl_audit_pipeline.py                   # Pipeline 7 Data Quality Rules → Excel + SQLite + JSON
│   ├── build_enterprise_data.py                # Bổ sung Solar 5 MWp, Pipeline 272 MW, sqlite_bundle.js & 4 biểu mẫu Excel
│   └── ai_verification_demo.py                 # Kiểm thử & đối chiếu AI Output vs. SQL Ground Truth
├── sql/
│   └── kpi_queries.sql                         # 7 truy vấn SQL kiểm chứng KPI (gồm Rollup 105 MW & 377 MW)
├── reports/
│   ├── 01_executive_findings_and_ai_verification.md  # Báo cáo 3 phát hiện + Ma trận kiểm chứng AI
│   ├── 02_emi_2026_2028_strategic_case_study.md      # Case Study Chiến lược EMI 2026–2028 (105 MW → 377 MW)
│   └── ai_verification_output.json             # Kết quả chạy kiểm chứng AI dạng cấu trúc
├── docs/
│   ├── index.html                              # EMI WindOps Console 7 tab (Google Cloud + Material 3 + Print A4)
│   ├── assets/                                 # Logo EMI & ảnh thực tế dự án từ emi.com.vn + sơ đồ kỹ thuật
│   ├── templates/
│   │   └── EMI_TRANS06_Standard_Templates.xlsx # Bộ 4 biểu mẫu chuẩn TRANS-06 (BM-TRANS-01..04) có công thức động
│   ├── data/
│   │   ├── dashboard_data.json                 # Dữ liệu tổng hợp cho Dashboard
│   │   ├── dashboard_data.js                   # Bản nhúng JS dữ liệu vận hành cốt lõi
│   │   ├── learning_content.js                 # Nội dung 4 chuyên đề chuyên sâu, Quiz 12 câu & 17 tài liệu nguồn
│   │   ├── wow_modules.js                      # Bản đồ Leaflet (105 MW + Pipeline 272 MW), What-If, Auditor, AI Lab
│   │   ├── enterprise_data.js                  # Dữ liệu Power Curve V150, Solar 5 MWp, Templates & Pipeline 2026
│   │   ├── sqlite_bundle.js                    # Bản nén gzip+base64 SQLite DB chạy trực tiếp qua sql.js WASM
│   │   ├── emi_windops.db                      # Bản sao SQLite DB phục vụ Live SQL Console & tham chiếu
│   │   ├── enterprise_suite.js                 # SQL Console, V150 Drawer, BPMN/Templates, Solar, Deck, Tour & PDF
│   │   └── case_study_377mw.js                 # Tab Case Study 377 MW (Issue Tree, PMO, Stress-Test, Pitch & Q&A)
│   ├── learning/
│   │   ├── 01_wind_power_business_and_ops.md   # Chuyên đề 1: Danh mục 105 MW EMI, Vestas V150, KPI điện gió
│   │   ├── 02_vietnam_power_market_and_legal.md # Chuyên đề 2: Thị trường điện VN, NSMO, FIT, DPPA 2025-2026, QHĐ VIII
│   │   ├── 03_transformation_ba_and_responsible_ai.md # Chuyên đề 3: BA/SOP, 6 chiều Data Quality, NIST AI RMF & OT Security
│   │   ├── 04_30_day_onboarding_and_glossary.md # Chuyên đề 4: BESS, Bảo trì dự đoán SCADA/ML & Từ điển 25 thuật ngữ
│   │   └── 05_curated_textbooks_and_courses.md # Thư viện 17 giáo trình, PDF & khóa học miễn phí tuyển chọn
│   └── SOP_Data_Reporting_and_AI_Usage.md      # Quy trình SOP-TRANS-01, RACI & tra cứu pháp lý
├── requirements.txt
└── README.md
```

---

## Hướng dẫn Chạy Tái lập (Reproducibility) & Triển khai Web Portfolio

### 1. Chạy lại toàn bộ pipeline từ đầu (Python 3.10+)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Bước 1: Tạo dữ liệu giả lập thô (Nhơn Hòa 1 & 2)
python src/generate_simulated_data.py

# Bước 2: Chạy pipeline làm sạch, kiểm toán 7 rules, xuất Excel + SQLite + Dashboard JSON
python src/etl_audit_pipeline.py

# Bước 3: Bổ sung ĐMT áp mái 5 MWp, Pipeline 272 MW, sqlite_bundle.js & Excel Templates
python src/build_enterprise_data.py

# Bước 4: Kiểm chứng 7 KPI trực tiếp bằng SQL (gồm rollup 105 MW & 377 MW)
sqlite3 -header -column data/clean/emi_windops.db < sql/kpi_queries.sql

# Bước 5: Chạy đối chiếu Responsible AI Verification
python src/ai_verification_demo.py
```

### 2. Bật Interactive Web Dashboard trên GitHub Pages (đính kèm CV)

1. Push repository lên GitHub (`main` branch).
2. Vào **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · **Folder:** `/docs` → nhấn **Save**.
3. Sau ~1 phút, Dashboard tương tác sẽ chạy trực tiếp tại `https://<username>.github.io/emi/`.
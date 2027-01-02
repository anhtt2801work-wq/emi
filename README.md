# EMI WindOps: bài làm ứng tuyển TRANS-06

Bài làm cho vị trí **Thực tập sinh Chuyển đổi số và AI (TRANS-06)**, Công ty Cổ phần Đầu tư EMI.

- **Bản tóm tắt 1 trang:** [`docs/brief.pdf`](docs/brief.pdf)
- **Trang web:** https://anhtt2801work-wq.github.io/emi/ (6 chương: Rà soát, Vấn đề, Giải pháp, Bằng chứng, Năng lực, Lộ trình)
- **Đối chiếu từng yêu cầu JD với sản phẩm:** https://anhtt2801work-wq.github.io/emi/#ch5
- **Báo cáo đầy đủ:** [`reports/01_executive_findings_and_ai_verification.md`](reports/01_executive_findings_and_ai_verification.md)

## Ba phần chính

| Phần | Kết quả | Xem ở đâu |
|---|---|---|
| **1. Làm sạch bảng Excel** (mục 7 của JD) | 8.794 dòng thô còn 8.674 dòng sạch, ghi lại 186 lỗi, không tự điền ô trống. Nếu bỏ qua bước này, tổng sản lượng bị thổi phồng 188%. | [`data/clean/nhon_hoa_wind_ops_clean.xlsx`](data/clean/nhon_hoa_wind_ops_clean.xlsx) |
| **2. Kiểm tra AI thật** | 21 câu hỏi, 2 mô hình Gemini, chấm bằng SQL. Trên **19 câu chung**: `flash-lite` đúng **30/57 (52,6%)** (tổng 33/63), `flash-preview` đúng **14/19 (73,7%)**; cả hai từ chối đúng ở `L2, L3` sau mốc cắt. | [`reports/ai_benchmark/`](reports/ai_benchmark/) |
| **3. Theo dõi 5 dự án mới của EMI** | AI trích 79 dữ kiện từ 5 bài báo, đúng 78; đối chiếu **QĐ gốc Gia Lai (NH1A, mốc 12T)** & SPV Nhơn Hòa Thịnh Vượng (`25%–40%–35%`, `27,3 ha`). | [`data/projects/emi_new_projects_tracker.xlsx`](data/projects/emi_new_projects_tracker.xlsx) |

## Phần mở rộng

- **Case study 377 MW & Project Finance QĐ 2945/2946:** [`reports/02_emi_2026_2028_strategic_case_study.md`](reports/02_emi_2026_2028_strategic_case_study.md) — mô hình CFADS/DSCR 15 năm theo khung giá Miền Trung 05/11/2026 (`Cơ sở 1,24x · Bất lợi 0,88x · DPPA+BESS 1,33x`).
- **Bộ 4 biểu mẫu Excel có công thức động:** [`docs/templates/EMI_TRANS06_Standard_Templates.xlsx`](docs/templates/EMI_TRANS06_Standard_Templates.xlsx) (`BM04` đạt `100% ≥ 90%`).
- **Bảng điều khiển mở rộng:** 4 widget kiểm chứng nhanh ngay trong 6 chương kể chuyện + 8 công cụ phụ lục (SQL chỉ đọc trong trình duyệt, đường cong V150, ĐMT áp mái 5 MWp, BPMN 4 làn), dựng bằng [`src/build_enterprise_data.py`](src/build_enterprise_data.py).

## Dữ liệu nào là thật?

- **Giả lập:** toàn bộ số liệu vận hành tua-bin. Quy mô được chỉnh theo số công khai trên [emi.com.vn](https://emi.com.vn) (100 MW, khoảng 332.000 MWh/năm). Các "phát hiện" vận hành được cài sẵn khi sinh dữ liệu, nên chỉ minh họa phương pháp.
- **Thật:** câu trả lời nguyên văn của AI; dữ kiện dự án từ báo chí, văn bản QĐ gốc tỉnh Gia Lai (`gialai.dcs.vn`) và khung giá BCT (`QĐ 2945 & 2946/QĐ-BCT`, 05/11/2026).
- **Không dùng:** SCADA, dữ liệu nội bộ, dữ liệu cá nhân hoặc tài khoản của EMI.

**Phân vai thực hiện:** Trần Tuấn Anh trực tiếp đặt khung bài toán, đọc tay 79 nhãn chuẩn (`gold_labels.csv`), tra cứu văn bản QĐ gốc Gia Lai & khung giá BCT 11/2026, thiết kế mô hình Project Finance CFADS/DSCR, 7 quy tắc kiểm toán và câu SQL chấm điểm. Công cụ AI hỗ trợ dựng giao diện web và mã phụ trợ theo thiết kế đã duyệt. Đây là dự án cá nhân, không phải sản phẩm chính thức của EMI.

## Chạy lại

```bash
pip install -r requirements.txt
```

```bash
python src/generate_simulated_data.py && python src/etl_audit_pipeline.py && python src/build_enterprise_data.py
```

```bash
python -m unittest discover -s tests -v
```

Hai lệnh sau chấm lại và dựng lại kết quả từ câu trả lời AI đã lưu, không cần API key:

```bash
python src/ai_benchmark.py grade && python src/project_tracker.py build
```

Muốn gọi AI lại từ đầu thì đặt biến môi trường `GEMINI_API_KEY`, rồi dùng `ai_benchmark.py run` và `project_tracker.py extract`.

## Đối chiếu với JD

| Yêu cầu | Minh chứng |
|---|---|
| Làm sạch, đối chiếu, báo cáo sai lệch | `src/etl_audit_pipeline.py`, sheet `Data_Audit_Log` |
| Thử nghiệm AI, ghi lỗi, giới hạn, cách kiểm chứng | `src/ai_benchmark.py`, báo cáo mục 3 |
| Tra cứu có nguồn, ngày tra cứu, giả định | `src/project_tracker.py`, [`docs/SOP_Data_Reporting_and_AI_Usage.md`](docs/SOP_Data_Reporting_and_AI_Usage.md) mục 5 |
| Sơ đồ quy trình, SOP, phân quyền | [`docs/SOP_Data_Reporting_and_AI_Usage.md`](docs/SOP_Data_Reporting_and_AI_Usage.md) |
| Bảng điều khiển đơn giản | [`docs/index.html`](docs/index.html) |
| Đề tài cải tiến nhỏ, đề xuất bước tiếp theo | Báo cáo mục 4 |
| Hiểu mô hình điện gió | [`docs/learning/`](docs/learning/) |

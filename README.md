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
| **2. Kiểm tra AI thật** | 21 câu hỏi, 2 mô hình Gemini, chấm bằng SQL. Mô hình nhẹ đúng 33/63, mô hình thứ hai đúng 14/19. | [`reports/ai_benchmark/`](reports/ai_benchmark/) |
| **3. Theo dõi 5 dự án mới của EMI** | AI trích 79 dữ kiện từ 5 bài báo, đúng 78. Tìm ra 5 chỗ các báo nói khác nhau. | [`data/projects/emi_new_projects_tracker.xlsx`](data/projects/emi_new_projects_tracker.xlsx) |

## Phần mở rộng

- **Case study 377 MW:** [`reports/02_emi_2026_2028_strategic_case_study.md`](reports/02_emi_2026_2028_strategic_case_study.md), kèm tab tương tác trên web.
- **Bộ 4 biểu mẫu Excel:** [`docs/templates/EMI_TRANS06_Standard_Templates.xlsx`](docs/templates/EMI_TRANS06_Standard_Templates.xlsx).
- **Bảng điều khiển mở rộng:** SQL chạy trong trình duyệt, đường cong công suất V150, điện mặt trời áp mái 5 MWp và sơ đồ BPMN 4 làn, dựng bằng [`src/build_enterprise_data.py`](src/build_enterprise_data.py).

## Dữ liệu nào là thật?

- **Giả lập:** toàn bộ số liệu vận hành tua-bin. Quy mô được chỉnh theo số công khai trên [emi.com.vn](https://emi.com.vn) (100 MW, khoảng 332.000 MWh/năm). Các "phát hiện" vận hành được cài sẵn khi sinh dữ liệu, nên chỉ minh họa phương pháp.
- **Thật:** câu trả lời của AI, và dữ kiện về dự án mới lấy từ báo chí có dẫn nguồn.
- **Không dùng:** SCADA, dữ liệu nội bộ, dữ liệu cá nhân hoặc tài khoản của EMI.

Đây là dự án cá nhân, không phải sản phẩm chính thức của EMI. Mã nguồn được viết với sự hỗ trợ của AI (Claude Code).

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

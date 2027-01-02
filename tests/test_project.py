"""Chạy: python -m unittest discover -s tests -v"""

import json
import random
import sys
import re
import unittest
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "src"))

import ai_benchmark as bench  # noqa: E402
import etl_audit_pipeline as etl  # noqa: E402
import generate_simulated_data as gen  # noqa: E402
import project_tracker as tracker  # noqa: E402


class Pipeline(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rng = random.Random(gen.SEED)
        cls.baseline = gen.generate_clean_baseline(rng)
        cls.dirty, cls.injected = gen.inject_realistic_errors(cls.baseline, rng)
        rows = [dict(r, _excel_row=i) for i, r in enumerate(cls.dirty, start=2)]
        cls.clean, cls.audit, cls.stats = etl.run_cleaning_and_audit(rows)

    def test_every_injected_error_is_logged(self):
        found = {}
        for a in self.audit:
            found[a["rule_code"]] = found.get(a["rule_code"], 0) + 1
        self.assertEqual(found, self.injected)

    def test_kept_rows_equal_the_original_values(self):
        truth = {(r["date"], r["turbine_id"]): r["net_generation_mwh"] for r in self.baseline}
        for r in self.clean:
            self.assertAlmostEqual(r["net_generation_mwh"], truth[(r["date"], r["turbine_id"])], places=2)

    def test_no_missing_value_is_filled_in(self):
        blanks = {r["record_id"] for r in self.dirty if r["net_generation_mwh"] is None}
        self.assertFalse(blanks & {r["record_id"] for r in self.clean})

    def test_unknown_turbine_and_impossible_date_rejected(self):
        self.assertEqual(etl.normalize_turbine("NH3-T01"), (None, False))
        self.assertEqual(etl.parse_and_normalize_date("2025-02-30"), (None, False))
        self.assertEqual(etl.parse_and_normalize_date("2025.12.01"), ("2025-12-01", True))

    def test_excel_formulas_have_cached_values_matching_sql(self):
        ws = openpyxl.load_workbook(ROOT / "data/clean/nhon_hoa_wind_ops_clean.xlsx", data_only=True)["Executive_Summary"]
        self.assertAlmostEqual(ws["D8"].value, bench.scalar("SELECT SUM(net_generation_mwh) FROM clean_daily_ops"), places=1)


class Benchmark(unittest.TestCase):
    CASE = {"kind": "number", "expected": 10.0, "tol": 0.01}

    def test_grading(self):
        self.assertEqual(bench.grade(self.CASE, '{"answer": 10.0}')[0], "ĐÚNG")
        self.assertEqual(bench.grade(self.CASE, '{"answer": 10.5}')[0], "SAI")
        self.assertEqual(bench.grade(self.CASE, '{"answer": null}')[0], "TỪ CHỐI")
        self.assertEqual(bench.grade(self.CASE, "không phải json")[0], "LỖI ĐỊNH DẠNG")
        self.assertEqual(bench.grade({"kind": "abstain", "expected": None}, '{"answer": 65}')[0], "SAI")

    def test_ai_sql_cannot_write(self):
        case = {"kind": "sql", "expected": 1, "tol": 0}
        self.assertEqual(bench.grade(case, '{"sql": "DROP TABLE clean_daily_ops"}')[0], "SAI")

    def test_published_results_match_saved_responses(self):
        cases = {c["id"]: c for c in bench.build_cases()}
        published = json.loads((bench.OUT / "results.json").read_text(encoding="utf-8"))
        for model, summary in published["summary"].items():
            log = [r for r in bench.load_log() if r["model"] == model]
            self.assertEqual(summary["total"], len(log))
            self.assertEqual(summary["correct"], sum(bench.grade(cases[r["case_id"]], r["text"])[0] == "ĐÚNG" for r in log))


class Tracker(unittest.TestCase):
    ARTICLE = "Dự án có tổng vốn đầu tư 1.545 tỷ đồng; đến tháng 2/2028 đưa vào vận hành."

    def fact(self, **kw):
        return {"entity": "DMT_NH2", "field": "investment_bn_vnd", "value": 1545, "quote": "tổng vốn đầu tư 1.545 tỷ đồng", **kw}

    def test_accepts_grounded_fact(self):
        self.assertEqual(tracker.check_fact(self.fact(), self.ARTICLE), "")
        self.assertEqual(tracker.check_fact(self.fact(field="operation_date", value="2028-02", quote="đến tháng 2/2028 đưa vào vận hành"), self.ARTICLE), "")

    def test_rejects_invented_quote_or_number(self):
        self.assertIn("nguyên văn", tracker.check_fact(self.fact(quote="tổng vốn 1.545 tỷ"), self.ARTICLE))
        self.assertIn("Con số", tracker.check_fact(self.fact(value=1600), self.ARTICLE))
        self.assertIn("Con số", tracker.check_fact(self.fact(field="operation_date", value="2028-08", quote="đến tháng 2/2028 đưa vào vận hành"), self.ARTICLE))

    def test_rounding_is_not_a_conflict_but_real_gap_is(self):
        self.assertTrue(tracker.same("investment_bn_vnd", 4900, 5000))
        self.assertFalse(tracker.same("charter_capital_bn_vnd", 748, 7478))
        self.assertFalse(tracker.same("operation_date", "2028-02", "2028-08"))


class PromptStaysAsSent(unittest.TestCase):
    def test_prompt_excludes_tables_added_after_the_run(self):
        """Câu hỏi hiển thị phải đúng như lúc AI được hỏi, dù CSDL có thêm bảng."""
        import ai_benchmark

        for case in ai_benchmark.build_cases():
            self.assertNotIn("solar_rooftop_monthly", case["prompt"])
            self.assertNotIn("pipeline_projects_2026", case["prompt"])


class Site(unittest.TestCase):
    """Câu chuyện trên web: giọng trung lập và mọi nút đều dẫn tới trang có thật."""
    STORY = (ROOT / "docs/data/story.js").read_text(encoding="utf-8")
    INDEX = (ROOT / "docs/index.html").read_text(encoding="utf-8")

    def test_neutral_voice(self):
        for text in (self.STORY, (ROOT / "docs/brief.html").read_text(encoding="utf-8")):
            self.assertEqual(re.findall(r"(?i)(?<!\w)(?:tôi|anh chị|bạn)(?!\w)", text), [])

    def test_every_link_target_has_a_panel(self):
        targets = set(re.findall(r"""data-go="(\w+)"|more\('(\w+)'""", self.STORY))
        for target in {a or b for a, b in targets} | {"intro", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6"}:
            self.assertIn(f'id="tab-{target}"', self.INDEX)


class DataConsistencyAndBrief(unittest.TestCase):
    def test_reconcile_checks_all_pairs(self):
        facts = [
            {"source_id": "A", "entity": "TOAN_BO", "field": "investment_bn_vnd", "value": 100.0},
            {"source_id": "B", "entity": "TOAN_BO", "field": "investment_bn_vnd", "value": 102.0},
            {"source_id": "C", "entity": "TOAN_BO", "field": "investment_bn_vnd", "value": 104.5},
        ]
        # Pair (102, 100) <= 2.5% and (104.5, 102) <= 2.5%, but (100, 104.5) > 2.5%!
        res = tracker.reconcile(facts)
        self.assertEqual(res[0]["status"], "MÂU THUẪN")

    def test_no_95_percent_spv_typo(self):
        bad = "EMI 25%, NH1 35%, NH2 35%"
        for folder in ("src", "reports"):
            for p in (ROOT / folder).rglob("*"):
                if p.suffix in {".py", ".md", ".csv"} and p.is_file():
                    self.assertNotIn(bad, p.read_text(encoding="utf-8"), str(p))
        for p in (ROOT / "docs").rglob("*"):
            if p.suffix in {".html", ".js", ".md"} and p.is_file():
                self.assertNotIn(bad, p.read_text(encoding="utf-8"), str(p))

    def test_kpi_template_meets_jd_threshold(self):
        wb = openpyxl.load_workbook(ROOT / "docs/templates/EMI_TRANS06_Standard_Templates.xlsx", data_only=False)
        ws = wb["BM04_Theo_Doi_KPI_Thuc_Tap"]
        statuses = [ws.cell(r, 7).value for r in range(5, 13)]
        self.assertEqual(len(statuses), 8)
        ratio = sum(1 for s in statuses if s == "Hoàn thành") / len(statuses)
        self.assertGreaterEqual(ratio, 0.9)

    def test_brief_pdf_is_single_page(self):
        pdf = ROOT / "docs/brief.pdf"
        self.assertTrue(pdf.exists())
        raw = pdf.read_bytes()
        self.assertGreater(len(raw), 20_000)
        pages = len(re.findall(rb"/Type\s*/Page(?!\w)", raw))
        self.assertEqual(pages, 1, f"Expected 1-page PDF, found {pages} pages")


if __name__ == "__main__":
    unittest.main()

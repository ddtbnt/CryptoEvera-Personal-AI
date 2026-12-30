import sys
import tempfile
import time
import unittest
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))
from cepa_slice import core, hardware  # noqa: E402
from cepa_slice.jobs import JobRunner  # noqa: E402


class SliceTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.root = Path(self.dir.name)

    def tearDown(self):
        self.dir.cleanup()

    def write(self, name, data, mode="w"):
        p = self.root / name
        p.write_bytes(data) if mode == "b" else p.write_text(data, encoding="utf-8")
        return p

    def test_recognition_conflict_extension_vs_signature(self):
        p = self.write("fake.txt", b"%PDF-1.7 fake", "b")
        rec = core.recognize(p)
        self.assertEqual(rec.kind, "pdf")
        self.assertTrue(rec.conflict)

    def test_docx_container_and_extract(self):
        p = self.root / "a.docx"
        xml = ('<?xml version="1.0"?><w:document xmlns:w="urn:x"><w:body>'
               "<w:p><w:r><w:t>Xin chào Việt Nam</w:t></w:r></w:p></w:body></w:document>")
        with zipfile.ZipFile(p, "w") as zf:
            zf.writestr("word/document.xml", xml)
        rec = core.recognize(p)
        self.assertEqual(rec.kind, "docx")
        self.assertIn("Việt Nam", core.extract_text(p, "docx"))

    def test_corrupt_zip(self):
        p = self.write("bad.docx", b"PK\x03\x04garbage", "b")
        self.assertEqual(core.recognize(p).kind, "corrupt")

    def test_vietnamese_search_without_diacritics(self):
        p = self.write("a.md", "Lãi suất và lạm phát ở Việt Nam")
        idx = core.SearchIndex()
        idx.add(core.recognize(p), core.extract_text(p, "markdown"))
        self.assertEqual(len(idx.search("lai suat lam phat")), 1)
        self.assertEqual(len(idx.search("không tồn tại")), 0)

    def test_redaction_and_context_package(self):
        clean, findings = core.redact("api_key = sk-EXAMPLE12345678 mail a@b.com")
        self.assertNotIn("sk-EXAMPLE", clean)
        self.assertGreaterEqual(len(findings), 2)
        p = self.write("a.md", "hello")
        pkg = core.context_package([(core.recognize(p), "hello")])
        self.assertTrue(pkg["requires_user_confirmation"])
        self.assertIsNone(pkg["destination"])

    def test_compatibility_unknown_never_compatible(self):
        self.assertEqual(core.compatibility(None, None, 4.0)["status"], "UNKNOWN")
        self.assertEqual(core.compatibility(8, 6, 4.0)["status"],
                         "CONDITIONALLY_COMPATIBLE")
        self.assertEqual(core.compatibility(8, 6, 40.0)["status"], "INCOMPATIBLE")

    def test_hardware_probe_shape_and_privacy(self):
        probe = hardware.probe(str(self.root))
        self.assertIn("ram_total_gb", probe)
        self.assertIsNone(probe["gpu"]["value"])

    def test_job_cancel_and_failure_isolation(self):
        runner = JobRunner("balanced")
        slow = runner.submit("slow", lambda ev: ev.wait(5))
        bad = runner.submit("bad", lambda ev: 1 / 0)
        runner.cancel(slow.id)
        runner.shutdown()
        self.assertEqual(slow.state, "cancelled")
        self.assertEqual(bad.state, "failed")

    def test_scan_bounds_and_symlink_skip(self):
        self.write("a.md", "nội dung")
        outside = self.write("outside.md", "ngoài")
        try:
            (self.root / "link.md").symlink_to(outside)
        except OSError:
            pass
        names = [Path(r.path).name for r in core.scan_workspace(self.root)]
        self.assertIn("a.md", names)
        self.assertNotIn("link.md", names)


if __name__ == "__main__":
    unittest.main()

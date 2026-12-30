import sys, tempfile, unittest, zlib
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parents[1] / "app"))
from cepa_slice import core
from cepa_slice.jobs import JobRunner
import server

def make_pdf(path, text):
    stream = zlib.compress(f"BT ({text}) Tj ET".encode())
    path.write_bytes(b"%PDF-1.4\n1 0 obj<</Length " + str(len(stream)).encode() + b"/Filter/FlateDecode>>stream\n" + stream + b"\nendstream endobj\n%%EOF")

class Phase2(unittest.TestCase):
    def test_pdf_extract_search_preview(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "bao-cao.pdf"; make_pdf(p, "Tai chinh ca nhan")
            rec = core.recognize(p); self.assertEqual(rec.kind, "pdf")
            self.assertIn("Tai chinh", core.extract_text(p, "pdf"))
            out = server.open_workspace(d)
            self.assertEqual(len(out["files"]), 1)
            self.assertTrue(server.STATE["index"].search("tai chinh"))
    def test_job_cancel_retry(self):
        r = JobRunner("lightweight")
        j = r.submit("fail", lambda c: (_ for _ in ()).throw(ValueError("x")))
        import time
        for _ in range(100):
            if j.state == "failed": break
            time.sleep(0.02)
        self.assertEqual(j.state, "failed")
        self.assertIsNotNone(r.retry(j.id)); r.shutdown()
    def test_redaction(self):
        clean, findings = core.redact("api_key=sk-abcdefgh12345678 mail a@b.com")
        self.assertNotIn("sk-abcdefgh", clean); self.assertTrue(findings)
if __name__ == "__main__": unittest.main()

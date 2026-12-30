"""CryptoEvera Personal AI — Phase 1 vertical-slice core.

Stdlib-only feasibility prototype. NOT production code.
Cross-platform by design: platform-specific probes are isolated in
``hardware.py``; everything here is OS-independent.
"""
from __future__ import annotations

import csv
import hashlib
import html.parser
import io
import json
import os
import re
import sqlite3
import unicodedata
import zlib
import zipfile
from dataclasses import dataclass, field, asdict
from pathlib import Path
from xml.etree import ElementTree

MAX_FILE_BYTES = 20 * 1024 * 1024
MAX_FILES = 5000

MAGIC = [
    (b"%PDF-", "pdf"),
    (b"PK\x03\x04", "zip-container"),
    (b"\x89PNG\r\n\x1a\n", "png"),
    (b"\xff\xd8\xff", "jpeg"),
    (b"GIF8", "gif"),
]
EXT_KIND = {
    ".pdf": "pdf", ".docx": "docx", ".xlsx": "xlsx", ".pptx": "pptx",
    ".txt": "text", ".md": "markdown", ".csv": "csv", ".json": "json",
    ".html": "html", ".htm": "html", ".xml": "xml",
    ".png": "png", ".jpg": "jpeg", ".jpeg": "jpeg", ".gif": "gif",
}
OOXML_MARKERS = {
    "word/document.xml": "docx",
    "xl/workbook.xml": "xlsx",
    "ppt/presentation.xml": "pptx",
}
TEXT_KINDS = {"text", "markdown", "csv", "json", "html", "xml", "docx", "xlsx", "pptx", "pdf"}


@dataclass
class Recognition:
    path: str
    kind: str
    confidence: float
    signals: list = field(default_factory=list)
    conflict: bool = False
    size_bytes: int = 0
    sha256: str = ""
    operations: list = field(default_factory=list)


def fold(text: str) -> str:
    """Vietnamese diacritic-insensitive fold (đ handled explicitly)."""
    text = text.replace("đ", "d").replace("Đ", "D")
    decomposed = unicodedata.normalize("NFD", text)
    stripped = "".join(c for c in decomposed if unicodedata.category(c) != "Mn")
    return unicodedata.normalize("NFC", stripped).lower()


def recognize(path: Path) -> Recognition:
    """Layered recognition: extension -> signature -> container -> parse probe.
    Conflicting signals lower confidence instead of inventing certainty."""
    signals, size = [], path.stat().st_size
    ext_kind = EXT_KIND.get(path.suffix.lower())
    if ext_kind:
        signals.append(f"extension:{ext_kind}")
    head = b""
    try:
        with path.open("rb") as fh:
            head = fh.read(8)
    except OSError as exc:
        return Recognition(str(path), "unreadable", 0.0, [f"error:{exc}"], True, size)
    magic_kind = next((k for sig, k in MAGIC if head.startswith(sig)), None)
    if magic_kind:
        signals.append(f"signature:{magic_kind}")
    kind, confidence = ext_kind or "unknown", 0.4 if ext_kind else 0.1
    if magic_kind == "zip-container":
        try:
            with zipfile.ZipFile(path) as zf:
                names = set(zf.namelist())
            container = next((k for m, k in OOXML_MARKERS.items() if m in names), "zip")
            signals.append(f"container:{container}")
            kind, confidence = container, 0.95
        except zipfile.BadZipFile:
            signals.append("container:corrupt-zip")
            kind, confidence = "corrupt", 0.6
    elif magic_kind:
        kind, confidence = magic_kind, 0.95
    elif ext_kind in TEXT_KINDS:
        try:
            path.read_bytes()[:4096].decode("utf-8")
            signals.append("probe:utf8-text")
            confidence = 0.8
        except (UnicodeDecodeError, OSError):
            signals.append("probe:not-utf8")
            confidence = 0.3
    conflict = bool(ext_kind and kind not in (ext_kind, "unknown", "corrupt"))
    if conflict:
        confidence = min(confidence, 0.7)
    ops = []
    if kind in TEXT_KINDS:
        ops += ["preview", "extract-text", "search-index", "context-package"]
    if kind == "pdf":
        ops += ["preview", "extract-text", "search-index", "context-package"]
    if kind in ("png", "jpeg", "gif"):
        ops += ["preview", "ocr-candidate (pending P1-03)"]
    digest = ""
    if size <= MAX_FILE_BYTES:
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
    return Recognition(str(path), kind, confidence, signals, conflict, size, digest, ops)


class _TextHTML(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        if data.strip():
            self.parts.append(data.strip())


def _ooxml_text(path: Path, kind: str) -> str:
    member = {"docx": "word/document.xml", "xlsx": "xl/sharedStrings.xml",
              "pptx": None}[kind]
    with zipfile.ZipFile(path) as zf:
        if kind == "pptx":
            members = sorted(n for n in zf.namelist()
                             if re.match(r"ppt/slides/slide\d+\.xml$", n))
        else:
            members = [member] if member in zf.namelist() else []
        chunks = []
        for name in members:
            root = ElementTree.fromstring(zf.read(name))
            chunks += [t for t in root.itertext() if t and t.strip()]
    return "\n".join(chunks)


def extract_text(path: Path, kind: str) -> str:
    if kind in ("text", "markdown", "xml"):
        return path.read_text(encoding="utf-8", errors="replace")
    if kind == "csv":
        rows = list(csv.reader(io.StringIO(path.read_text(encoding="utf-8", errors="replace"))))
        return "\n".join(" | ".join(r) for r in rows)
    if kind == "json":
        return json.dumps(json.loads(path.read_text(encoding="utf-8")),
                          ensure_ascii=False, indent=1)
    if kind == "html":
        parser = _TextHTML()
        parser.feed(path.read_text(encoding="utf-8", errors="replace"))
        return "\n".join(parser.parts)
    if kind in ("docx", "xlsx", "pptx"):
        return _ooxml_text(path, kind)
    if kind == "pdf":
        return _pdf_text(path)
    return ""

def _pdf_text(path: Path) -> str:
    """Best-effort stdlib PDF text extraction (FlateDecode streams, Tj/TJ).
    No OCR, no encrypted PDFs; limitations surfaced to the user."""
    data = path.read_bytes()
    if b"/Encrypt" in data:
        raise ValueError("PDF có mật khẩu — chưa hỗ trợ")
    chunks = []
    for m in re.finditer(rb"stream\r?\n(.*?)\r?\nendstream", data, re.S):
        raw = m.group(1)
        try:
            raw = zlib.decompress(raw)
        except zlib.error:
            pass
        for t in re.findall(rb"\((?:\\.|[^\\()])*\)\s*Tj", raw):
            chunks.append(t[1:t.rindex(b")")])
        for arr in re.findall(rb"\[(.*?)\]\s*TJ", raw, re.S):
            chunks += re.findall(rb"\((?:\\.|[^\\()])*\)", arr)
    text = b" ".join(c[1:-1] if c.startswith(b"(") else c for c in chunks)
    text = text.replace(b"\\(", b"(").replace(b"\\)", b")").replace(b"\\\\", b"\\")
    return text.decode("utf-8", errors="replace").strip()


def scan_workspace(root: Path) -> list[Recognition]:
    """Bounded scan: approved root only, symlinks not followed, caps enforced."""
    root = root.resolve()
    found = []
    for dirpath, dirnames, filenames in os.walk(root, followlinks=False):
        dirnames[:] = [d for d in dirnames
                       if not (Path(dirpath) / d).is_symlink() and not d.startswith(".")]
        for name in sorted(filenames):
            if len(found) >= MAX_FILES:
                return found
            p = Path(dirpath) / name
            if p.is_symlink() or p.stat().st_size > MAX_FILE_BYTES:
                continue
            found.append(recognize(p))
    return found


class SearchIndex:
    """SQLite FTS5 over folded text; original text kept for display."""

    def __init__(self, db_path: str = ":memory:"):
        self.db = sqlite3.connect(db_path, check_same_thread=False)
        self.db.execute(
            "CREATE VIRTUAL TABLE docs USING fts5(path, folded, tokenize='unicode61')")
        self.db.execute("CREATE TABLE meta(path TEXT PRIMARY KEY, kind TEXT, text TEXT)")

    def add(self, rec: Recognition, text: str) -> None:
        self.db.execute("INSERT INTO docs VALUES (?,?)", (rec.path, fold(text)))
        self.db.execute("INSERT OR REPLACE INTO meta VALUES (?,?,?)",
                        (rec.path, rec.kind, text))
        self.db.commit()

    def search(self, query: str, limit: int = 20) -> list[dict]:
        terms = [t for t in re.findall(r"\w+", fold(query), flags=re.UNICODE)]
        if not terms:
            return []
        match = " AND ".join(f'"{t}"*' for t in terms)
        rows = self.db.execute(
            "SELECT d.path, m.kind, m.text FROM docs d JOIN meta m ON m.path=d.path "
            "WHERE docs MATCH ? ORDER BY rank LIMIT ?", (match, limit)).fetchall()
        out = []
        for path, kind, text in rows:
            snippet = text.replace("\n", " ")[:200]
            out.append({"path": path, "kind": kind, "snippet": snippet})
        return out


SECRET_PATTERNS = [
    (re.compile(r"\b(?:sk|ghp|github_pat|xox[baprs])[-_][A-Za-z0-9_\-]{8,}"), "api-token"),
    (re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"), "private-key"),
    (re.compile(r"(?i)\b(password|passwd|secret|api[_-]?key)\s*[:=]\s*\S+"), "credential-assignment"),
    (re.compile(r"\bAKIA[0-9A-Z]{16}\b"), "aws-access-key"),
    (re.compile(r"(?:[A-Za-z]:\\|/home/|/Users/)[^\s\"']+"), "absolute-path"),
    (re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+"), "email"),
]


def redact(text: str) -> tuple[str, list[dict]]:
    """Deterministic redaction preview. Detection is NOT a zero-leak guarantee."""
    findings = []
    for pattern, label in SECRET_PATTERNS:
        def _sub(m, label=label):
            findings.append({"type": label, "length": len(m.group(0))})
            return f"[REDACTED:{label}]"
        text = pattern.sub(_sub, text)
    return text, findings


def context_package(items: list[tuple[Recognition, str]]) -> dict:
    """Provider-neutral context package with manifest + redaction report."""
    files, all_findings = [], []
    for rec, text in items:
        clean, findings = redact(text)
        all_findings += [{"file": Path(rec.path).name, **f} for f in findings]
        files.append({"name": Path(rec.path).name, "kind": rec.kind,
                      "sha256": rec.sha256, "chars": len(clean), "content": clean})
    return {
        "format": "cepa-context-package/0.1-prototype",
        "destination": None,  # must be bound by explicit user confirmation
        "requires_user_confirmation": True,
        "files": files,
        "redaction_findings": all_findings,
        "limitations": "Pattern-based redaction; not a zero-leakage guarantee.",
    }


def compatibility(ram_total_gb: float | None, ram_available_gb: float | None,
                  model_weights_gb: float, context_tokens: int = 4096,
                  kv_gb_per_1k: float = 0.125, runtime_overhead_gb: float = 0.5) -> dict:
    """Deterministic model-fit estimate. Unknown input never becomes Compatible."""
    if ram_total_gb is None or ram_available_gb is None:
        return {"status": "UNKNOWN", "reason": "RAM not detected",
                "confidence": "none"}
    need = model_weights_gb + kv_gb_per_1k * context_tokens / 1000 + runtime_overhead_gb
    budget = ram_available_gb * 0.8  # keep OS headroom
    if need <= budget:
        status = "CONDITIONALLY_COMPATIBLE"  # static estimate, not runtime-verified
    elif need <= ram_total_gb * 0.8:
        status = "CONDITIONALLY_COMPATIBLE"
    else:
        status = "INCOMPATIBLE"
    return {"status": status, "estimated_need_gb": round(need, 2),
            "available_budget_gb": round(budget, 2),
            "assumptions": {"kv_gb_per_1k": kv_gb_per_1k,
                            "runtime_overhead_gb": runtime_overhead_gb,
                            "headroom": "20% of available RAM"},
            "confidence": "low — static estimate, requires runtime probe"}

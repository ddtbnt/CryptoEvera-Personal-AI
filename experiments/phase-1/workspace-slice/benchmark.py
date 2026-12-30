#!/usr/bin/env python3
"""Reproducible micro-benchmark for the Phase 1 slice.

Thresholds are defined BEFORE measuring in
docs/architecture/phase-1/03-benchmark-protocol.md. Results describe THIS
machine only; they are not Windows results and not framework evidence.
"""
import json
import statistics
import sys
import tempfile
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from app import build_index  # noqa: E402
from cepa_slice import hardware  # noqa: E402

RUNS = 20


def timed(fn):
    samples = []
    for _ in range(RUNS):
        t0 = time.perf_counter()
        fn()
        samples.append((time.perf_counter() - t0) * 1000)
    samples.sort()
    return {"p50_ms": round(statistics.median(samples), 2),
            "p95_ms": round(samples[int(RUNS * 0.95) - 1], 2),
            "max_ms": round(samples[-1], 2), "runs": RUNS}


def main():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        for i in range(200):
            (root / f"doc-{i:03d}.md").write_text(
                f"# Tài liệu {i}\nLãi suất, lạm phát và đầu tư dài hạn. " * 20,
                encoding="utf-8")
        scan = timed(lambda: build_index(root))
        _, index, _ = build_index(root)
        search = timed(lambda: index.search("lai suat lam phat"))
    result = {
        "environment": hardware.probe(),
        "corpus": "200 generated Vietnamese markdown files (synthetic)",
        "scan_and_index_200_files": scan,
        "search_diacritic_free": search,
        "note": "Linux container measurement; Windows reference run still required.",
    }
    out = Path(__file__).parent / "results" / "benchmark-latest.json"
    out.write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()

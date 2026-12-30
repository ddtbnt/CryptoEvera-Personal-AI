#!/usr/bin/env python3
"""Validate JSON files and internal relative Markdown links. No network access."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors = []
for base, dirs, files in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d != ".git"]
    for name in files:
        path = os.path.join(base, name)
        rel = os.path.relpath(path, ROOT)
        if name.endswith(".json"):
            try:
                json.load(open(path, encoding="utf-8"))
            except Exception as exc:
                errors.append(f"{rel}: invalid JSON: {exc}")
        if name.endswith(".md"):
            text = open(path, encoding="utf-8").read()
            for target in re.findall(r"\[[^\]]*\]\(([^)]+)\)", text):
                target = target.strip().split("#")[0]
                if not target or "://" in target or target.startswith(("mailto:", "#")):
                    continue
                dest = os.path.normpath(os.path.join(os.path.dirname(path), target))
                if not os.path.exists(dest):
                    errors.append(f"{rel}: broken link -> {target}")
if errors:
    print("\n".join(errors)); sys.exit(1)
print("OK: JSON valid, internal Markdown links resolve.")

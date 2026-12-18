#!/usr/bin/env python3
"""Scan repo files for likely secrets before they go public. Exit 1 on hit."""
import re, sys, pathlib
PATTERNS = [
    (r"(ss|ssr|vmess|vless|trojan|hysteria2?)://[A-Za-z0-9+/=_-]{16,}", "节点链接"),
    (r"https?://[^\s\"']*(subscribe|subscription|/sub\?|token=)[^\s\"']*", "订阅链接"),
    (r"(?i)(api[_-]?key|access[_-]?token|auth[_-]?token|cookie|password)\s*[:=]\s*[\"']?[A-Za-z0-9_\-./+]{12,}", "疑似密钥/Cookie"),
    (r"gh[pousr]_[A-Za-z0-9]{20,}", "GitHub Token"),
    (r"sk-[A-Za-z0-9]{20,}", "API Key"),
]
ALLOW = ("<", "占位", "placeholder", "your_", "YOUR_", "xxxx", "****")
root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
hits = []
for p in root.rglob("*"):
    if not p.is_file() or ".git" in p.parts or p.suffix.lower() in {".png",".jpg",".webp",".gif"}:
        continue
    if p.name == "check-secrets.py":
        continue
    try: text = p.read_text(encoding="utf-8", errors="ignore")
    except OSError: continue
    for i, line in enumerate(text.splitlines(), 1):
        if any(a in line for a in ALLOW):
            continue
        for pat, label in PATTERNS:
            if re.search(pat, line):
                # Never print the matched line: Actions logs are public on a public repo.
                hits.append(f"{p}:{i} [{label}]")
                break
if hits:
    print("发现疑似敏感内容，已拦截：")
    print("\n".join(hits))
    sys.exit(1)
print("OK：未发现疑似订阅链接、Token 或 Cookie。")

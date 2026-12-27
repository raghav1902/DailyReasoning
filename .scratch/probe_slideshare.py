import json
import re
import urllib.request

url = "https://www.slideshare.net/slideshow/500-questionspdf/251900564"
req = urllib.request.Request(
    url,
    headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    },
)
try:
    with urllib.request.urlopen(req, timeout=20) as resp:
        print("STATUS:", resp.status)
        html = resp.read().decode("utf-8", errors="replace")
except Exception as e:
    print("ERROR:", e)
    raise SystemExit(1)

print("HTML LEN:", len(html))
title = re.search(r"<title[^>]*>(.*?)</title>", html, re.S)
print("TITLE:", title.group(1).strip() if title else None)

m_next = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
print("__NEXT_DATA__ found:", bool(m_next))
if m_next:
    data = json.loads(m_next.group(1))
    print("TOP KEYS:", list(data.keys()))
    props = data.get("props", {}).get("pageProps", {})
    print("PAGEPROPS KEYS:", list(props.keys()))
    ss = props.get("slideshow", {})
    if isinstance(ss, dict):
        print("SLIDESHOW KEYS:", list(ss.keys()))
        print("totalSlides:", ss.get("totalSlides"))
        print("title:", ss.get("title"))
        tr = ss.get("transcript") or props.get("transcript")
        print("transcript type/len:", type(tr).__name__, len(tr) if tr else 0)
        if isinstance(tr, list) and tr:
            print("sample transcript[0]:", str(tr[0])[:300])
        elif isinstance(tr, str) and tr:
            print("sample transcript:", tr[:300])

import json
import re
import urllib.request
from pathlib import Path

url = "https://www.slideshare.net/slideshow/500-questionspdf/251900564"
out_path = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data\11-slideshare-500-questions.md")

req = urllib.request.Request(
    url,
    headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    },
)
html = urllib.request.urlopen(req, timeout=25).read().decode("utf-8", errors="replace")
m_next = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
data = json.loads(m_next.group(1))
ss = data["props"]["pageProps"]["slideshow"]
transcript = ss.get("transcript", [])

lines = [
    "# SlideShare: 500 questions.pdf (Raw Transcript)",
    "",
    f"- Source: {url}",
    f"- Title: {ss.get('title')}",
    f"- Total slides: {len(transcript)}",
    "",
]
total_chars = 0
empty_slides = 0
for i, slide in enumerate(transcript, start=1):
    text = (slide or "").strip()
    if not text:
        empty_slides += 1
    total_chars += len(text)
    lines.append(f"\n<!-- === SLIDE {i} === -->\n")
    lines.append(text)

out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Saved {out_path} ({out_path.stat().st_size:,} bytes)")
print(f"Slides: {len(transcript)}, empty: {empty_slides}, chars: {total_chars:,}")

# Quick overlap check with ZIP copy
zip_copy = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data\zip-placement-material\500-most-asked-apti-ques-in-tcs-wipro-infos-105pgs.md")
if zip_copy.exists():
    ztxt = zip_copy.read_text(encoding="utf-8", errors="replace")
    print(f"ZIP copy size: {len(ztxt):,} chars (same 105-page book? Check slide 2 vs page 2)")
    s2 = (transcript[1] or "")[:180].replace("\n", " ")
    print("  Slide 2:", s2)
    m = re.search(r"<!-- === PAGE 2 === -->\s*(.{0,220})", ztxt, re.S)
    print("  ZIP p2: ", (m.group(1).replace("\n", " ").strip()[:180] if m else "N/A"))

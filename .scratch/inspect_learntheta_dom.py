import re
import urllib.request

url = "https://www.learntheta.com/aptitude-questions/"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
html = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", errors="replace")

# Check pagination links
pages = sorted(set(int(x) for x in re.findall(r"questions_page=(\d+)", html)))
print("questions_page numbers found:", pages)

# Check total count mentions
for m in re.findall(r"[^.<>]{0,40}\b\d{3,5}\s*(?:questions|results|pages)\b[^.<>]{0,40}", html, re.I)[:15]:
    print("COUNT HINT:", m.strip())

# Check script / JSON-LD / data blobs
json_ld = re.findall(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', html, re.S)
print("JSON-LD blocks:", len(json_ld))
for i, j in enumerate(json_ld):
    print(f"  ld[{i}] len={len(j)} start={j[:160]!r}")

# Check question container classes
classes = re.findall(r'class=["\']([^"\']*(?:question|option|answer|exp|quiz|pagination|page)[^"\']*)["\']', html, re.I)
from collections import Counter
print("\nTOP RELEVANT CLASSES:")
for cls, cnt in Counter(classes).most_common(25):
    print(f"  {cnt:>4}  {cls}")

# Print a snippet around the first question marker
idx = html.lower().find("show answer")
if idx == -1:
    idx = html.lower().find("explanation")
if idx != -1:
    print("\nSNIPPET AROUND ANSWER/EXPLANATION:")
    print(html[max(0, idx-1200):idx+800])

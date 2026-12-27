import re
import urllib.request

url = "https://www.learntheta.com/aptitude-questions/"
req = urllib.request.Request(
    url,
    headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    },
)
with urllib.request.urlopen(req, timeout=20) as resp:
    print("STATUS:", resp.status)
    html = resp.read().decode("utf-8", errors="replace")

print("HTML LEN:", len(html))
title = re.search(r"<title[^>]*>(.*?)</title>", html, re.S)
print("TITLE:", title.group(1).strip() if title else None)

hrefs = sorted(set(re.findall(r'href=["\']([^"\']+)["\']', html)))
relevant = [
    h for h in hrefs
    if ("learntheta.com" in h or h.startswith("/"))
    and not any(x in h for x in [".css", ".js", ".png", ".jpg", ".svg", ".ico", "wp-content", "wp-json", "feed", "#"])
]
print("TOTAL HREFS:", len(hrefs), "RELEVANT INTERNAL:", len(relevant))
for h in relevant:
    print(" ", h)

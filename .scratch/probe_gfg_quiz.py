import json
import re
import urllib.request

html = urllib.request.urlopen(
    urllib.request.Request(
        "https://www.geeksforgeeks.org/quizzes/percentages-gq/",
        headers={"User-Agent": "Mozilla/5.0"},
    ),
    timeout=20,
).read().decode("utf-8", errors="replace")
d = json.loads(re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S).group(1))
r0 = d["props"]["pageProps"]["quizData"]["results"][0]
print("KEYS:", list(r0.keys()))
for k, v in r0.items():
    print(f"  {k}: {str(v)[:240]}")

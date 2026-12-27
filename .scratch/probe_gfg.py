import re
import urllib.request

samples = [
    ("concept", "https://www.geeksforgeeks.org/maths/percentage/"),
    ("solved", "https://www.geeksforgeeks.org/aptitude/percentage-aptitude-questions/"),
    ("quiz", "https://www.geeksforgeeks.org/quizzes/percentages-gq/"),
]

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
}

for kind, url in samples:
    print(f"\n=== {kind.upper()}: {url} ===")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=20) as resp:
            html = resp.read().decode("utf-8", errors="replace")
            print(f"STATUS={resp.status}, LEN={len(html):,}")
            t = re.search(r"<title[^>]*>(.*?)</title>", html, re.S)
            print("TITLE:", t.group(1).strip() if t else None)
            has_next = '__NEXT_DATA__' in html
            print("__NEXT_DATA__:", has_next)
            if has_next:
                m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
                if m:
                    print("NEXT_DATA LEN:", len(m.group(1)))
                    print("NEXT_DATA START:", m.group(1)[:400])
            else:
                # look for article body
                for cls in ["article--viewer_content", "entry-content", "text", "Quiz"]:
                    cnt = html.count(cls)
                    if cnt:
                        print(f"  contains {cls!r}: {cnt}")
    except Exception as e:
        print(f"ERROR: {e}")

import io
import urllib.request
from pathlib import Path
from pypdf import PdfReader

pdf_url = "https://codeanddebug.in/blog/wp-content/uploads/2026/12/aptitude-questions-with-answers-code-and-debug.pdf"
out_path = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data\13-codeanddebug-500-questions-pdf.md")

req = urllib.request.Request(
    pdf_url,
    headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"},
)
try:
    data = urllib.request.urlopen(req, timeout=30).read()
    print(f"Downloaded {len(data):,} bytes")
except Exception as e:
    print(f"Download failed: {e}")
    raise SystemExit(1)

reader = PdfReader(io.BytesIO(data))
print(f"PDF pages: {len(reader.pages)}")
total_chars = 0
empty = 0
with out_path.open("w", encoding="utf-8", errors="replace") as f:
    f.write("# CodeAndDebug 500 Aptitude Questions PDF (Raw)\n\n")
    f.write(f"- Source: {pdf_url}\n- Total pages: {len(reader.pages)}\n\n")
    for i, page in enumerate(reader.pages, start=1):
        txt = page.extract_text() or ""
        if not txt.strip():
            empty += 1
        total_chars += len(txt.strip())
        f.write(f"\n\n<!-- === PAGE {i} === -->\n\n{txt}")

print(f"Saved {out_path} ({out_path.stat().st_size:,} bytes), {total_chars:,} chars, {empty} empty pages")

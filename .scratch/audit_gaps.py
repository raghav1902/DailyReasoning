import io
import json
import re
import zipfile
from pathlib import Path
from pypdf import PdfReader

out_dir = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data")
m = json.loads((out_dir / "manifest.json").read_text(encoding="utf-8"))

print("=== STANDALONE PDFs: LOW-TEXT PAGES (<150 chars) ===")
for x in m["standalone"]:
    p = Path(x["output"])
    txt = p.read_text(encoding="utf-8", errors="replace")
    pages = re.split(r"<!-- === PAGE (\d+) === -->", txt)
    low = []
    for i in range(1, len(pages), 2):
        pnum = int(pages[i])
        body = pages[i + 1].strip()
        if len(body) < 150:
            low.append((pnum, len(body)))
    print(f"{p.name}: {x['pages']}p, {x['chars']:,} chars, {len(low)} pages <150 chars")
    if low:
        print(f"   sample low pages: {low[:15]}")

print("\n=== ZIP EXTRACTED: EMPTY OR LOW AVG (<500 chars/page) ===")
for x in m["zip_extracted"]:
    if x["type"] != "pdf":
        continue
    avg = x["chars"] // max(1, x["pages"])
    if x["empty_pages"] > 0 or avg < 500:
        print(f"{Path(x['output']).name}: {x['pages']}p, {x['empty_pages']} empty, {x['chars']:,} chars ({avg} avg/p)")

print("\n=== ALL 19 SKIPPED ZIP FILES: SAMPLE TEXT ===")
zpath = r"C:\Users\ragha\Videos\PlacementMaterial-main.zip"
with zipfile.ZipFile(zpath) as z:
    for item in m["zip_skipped_non_aptitude"]:
        s = item["file"]
        if s not in z.namelist():
            continue
        data = z.read(s)
        name = s.split("/")[-1]
        if s.lower().endswith(".pdf"):
            try:
                r = PdfReader(io.BytesIO(data))
                sample_p = min(2, len(r.pages) - 1)
                sample = " ".join((r.pages[sample_p].extract_text() or "").split())[:180]
                print(f"{len(r.pages):>4}p | {name} | {sample!r}")
            except Exception as exc:
                print(f"ERR  | {name} | {exc}")
        else:
            print(f"DOCX | {name} | {len(data):,} bytes")

import io
import json
import re
import time
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

from pypdf import PdfReader

OUT_DIR = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data")
OTHER_DIR = OUT_DIR / "zip-other-placement"
OTHER_DIR.mkdir(parents=True, exist_ok=True)
ZIP_PATH = r"C:\Users\ragha\Videos\PlacementMaterial-main.zip"


def safe_slug(name: str) -> str:
    base = Path(name).stem
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", base).strip("-").lower()
    return slug[:80] or "file"


def extract_docx_bytes(data: bytes) -> str:
    with zipfile.ZipFile(io.BytesIO(data)) as dz:
        if "word/document.xml" not in dz.namelist():
            return "[No word/document.xml found]"
        xml_bytes = dz.read("word/document.xml")
    root = ET.fromstring(xml_bytes)
    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
    lines = []
    for p in root.iter(f"{{{ns['w']}}}p"):
        texts = [t.text for t in p.iter(f"{{{ns['w']}}}t") if t.text]
        if texts:
            lines.append("".join(texts))
    return "\n".join(lines)


def extract_pdf(reader: PdfReader, label: str, out_path: Path) -> dict:
    t0 = time.time()
    pages = len(reader.pages)
    total_chars = 0
    empty_pages = 0
    with out_path.open("w", encoding="utf-8", errors="replace") as f:
        f.write(f"# {label}\n\n- Total pages: {pages}\n\n")
        for i, page in enumerate(reader.pages, start=1):
            try:
                text = page.extract_text() or ""
            except Exception as exc:
                text = f"[EXTRACTION ERROR on page {i}: {exc}]"
            stripped = text.strip()
            if not stripped:
                empty_pages += 1
            total_chars += len(stripped)
            f.write(f"\n\n<!-- === PAGE {i} === -->\n\n")
            f.write(text)
    return {
        "source": label,
        "output": str(out_path),
        "type": "pdf",
        "pages": pages,
        "empty_pages": empty_pages,
        "chars": total_chars,
        "bytes": out_path.stat().st_size,
        "seconds": round(time.time() - t0, 2),
    }


def main():
    manifest_path = OUT_DIR / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    to_extract = manifest.get("zip_skipped_non_aptitude", [])
    other_extracted = []
    still_skipped = []

    with zipfile.ZipFile(ZIP_PATH) as z:
        for item in to_extract:
            src = item["file"]
            if src not in z.namelist():
                still_skipped.append(item)
                continue
            ext = Path(src).suffix.lower()
            out_path = OTHER_DIR / f"{safe_slug(src)}.md"
            data = z.read(src)
            try:
                if ext == ".pdf":
                    reader = PdfReader(io.BytesIO(data))
                    info = extract_pdf(reader, src, out_path)
                    other_extracted.append(info)
                    print(f"PDF: {src} -> {info['pages']}p, {info['chars']:,} chars, {info['empty_pages']} empty ({info['seconds']}s)")
                elif ext == ".docx":
                    text = extract_docx_bytes(data)
                    out_path.write_text(f"# {src}\n\n{text}\n", encoding="utf-8", errors="replace")
                    info = {
                        "source": src,
                        "output": str(out_path),
                        "type": "docx",
                        "pages": 1,
                        "empty_pages": 0 if text.strip() else 1,
                        "chars": len(text.strip()),
                        "bytes": out_path.stat().st_size,
                        "seconds": 0.01,
                    }
                    other_extracted.append(info)
                    print(f"DOCX: {src} -> {info['chars']:,} chars")
                else:
                    still_skipped.append(item)
            except Exception as exc:
                manifest["errors"].append({"source": src, "error": str(exc)})
                print(f"ERROR on {src}: {exc}")

    manifest["zip_other_extracted"] = other_extracted
    manifest["zip_skipped_non_aptitude"] = still_skipped
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"\nDone! Extracted {len(other_extracted)} additional files into {OTHER_DIR}")


if __name__ == "__main__":
    main()

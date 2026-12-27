import hashlib
import io
import json
import os
import re
import time
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

from pypdf import PdfReader

OUT_DIR = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data")
ZIP_OUT_DIR = OUT_DIR / "zip-placement-material"
OUT_DIR.mkdir(parents=True, exist_ok=True)
ZIP_OUT_DIR.mkdir(parents=True, exist_ok=True)

STANDALONE_PDFS = [
    ("01-campus-recruitment-book.md", r"C:\Users\ragha\Videos\CampusRecruitmentBook.pdf"),
    ("02-campus-recruitment-book-v2.md", r"C:\Users\ragha\Videos\CampusRecruitmentBook (1).pdf"),
    ("03-cmp332-quantitative-aptitude.md", r"C:\Users\ragha\Videos\CMP332_Quantative Aptitude.pdf"),
    ("04-quantitative-aptitude-full-ebook.md", r"C:\Users\ragha\Videos\QUANTITATIVE APTITUTE FULL EBOOK.pdf"),
    ("05-rs-aggarwal-quantitative-aptitude.md", r"C:\Users\ragha\Videos\dokumen.pub_quantitative-aptitude-for-competitive-examinations-by-rs-aggarwal-reprint-2017nbsped-9352534026-9789352534029_1769142935.pdf"),
    ("06-testbook-best-4000-ssc-quant.md", r"C:\Users\ragha\Videos\best-4000-smart-question-bank-ssc-quantitative-aptitude-in-english-next-generation-smartbook-by-testbook-and-s-chand-870bfcbb.pdf"),
]

SKIPPED_DUPLICATES = [
    {
        "path": r"C:\Users\ragha\Videos\CMP332_Quantative Aptitude (1).pdf",
        "reason": "Exact SHA-256 duplicate of CMP332_Quantative Aptitude.pdf (228B897412C9)",
    }
]

ZIP_PATH = r"C:\Users\ragha\Videos\PlacementMaterial-main.zip"

RELEVANT_KEYWORDS = [
    "apti", "quant", "reason", "verbal", "series", "geometry",
    "accenture", "capgem", "dell", "grammar", "word power",
    "placement material", "face",
]


def safe_slug(name: str) -> str:
    base = Path(name).stem
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", base).strip("-").lower()
    return slug[:80] or "file"


def extract_pdf_reader(reader: PdfReader, source_label: str, out_path: Path) -> dict:
    t0 = time.time()
    pages = len(reader.pages)
    total_chars = 0
    empty_pages = 0
    with out_path.open("w", encoding="utf-8", errors="replace") as f:
        f.write(f"# {source_label}\n\n")
        f.write(f"- Total pages: {pages}\n\n")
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
    dt = time.time() - t0
    return {
        "source": source_label,
        "output": str(out_path),
        "pages": pages,
        "empty_pages": empty_pages,
        "chars": total_chars,
        "bytes": out_path.stat().st_size,
        "seconds": round(dt, 2),
    }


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


def main():
    manifest = {
        "standalone": [],
        "standalone_skipped": SKIPPED_DUPLICATES,
        "zip_extracted": [],
        "zip_duplicates": [],
        "zip_skipped_non_aptitude": [],
        "errors": [],
    }

    print("=== Extracting standalone PDFs ===")
    for out_name, pdf_path in STANDALONE_PDFS:
        out_path = OUT_DIR / out_name
        print(f"-> {Path(pdf_path).name}")
        try:
            reader = PdfReader(pdf_path)
            info = extract_pdf_reader(reader, Path(pdf_path).name, out_path)
            info["original_path"] = pdf_path
            manifest["standalone"].append(info)
            print(f"   done: {info['pages']}p, {info['chars']:,} chars, {info['empty_pages']} empty, {info['seconds']}s")
        except Exception as exc:
            err = {"source": pdf_path, "error": str(exc)}
            manifest["errors"].append(err)
            print(f"   ERROR: {exc}")

    print("\n=== Extracting PlacementMaterial-main.zip (aptitude/reasoning/verbal/company) ===")
    seen_hashes = {}
    with zipfile.ZipFile(ZIP_PATH) as z:
        for zinfo in z.infolist():
            if zinfo.is_dir() or zinfo.file_size < 100:
                continue
            data = z.read(zinfo.filename)
            h = hashlib.sha256(data).hexdigest()[:12]
            if h in seen_hashes:
                manifest["zip_duplicates"].append({
                    "file": zinfo.filename,
                    "duplicate_of": seen_hashes[h],
                    "sha256_12": h,
                })
                continue
            seen_hashes[h] = zinfo.filename

            low = zinfo.filename.lower()
            ext = Path(zinfo.filename).suffix.lower()
            is_relevant = any(k in low for k in RELEVANT_KEYWORDS)
            if not is_relevant:
                manifest["zip_skipped_non_aptitude"].append({
                    "file": zinfo.filename,
                    "size_bytes": zinfo.file_size,
                    "reason": "Coding / DBMS / HR / non-aptitude material",
                })
                continue

            sub_prefix = safe_slug(str(Path(zinfo.filename).parent))
            slug = safe_slug(zinfo.filename)
            out_name = f"{sub_prefix}__{slug}.md" if sub_prefix and sub_prefix != "placementmaterial-main" else f"{slug}.md"
            out_path = ZIP_OUT_DIR / out_name
            # Ensure unique output filename
            if out_path.exists():
                out_name = f"{Path(out_name).stem}-{h[:6]}.md"
                out_path = ZIP_OUT_DIR / out_name

            try:
                if ext == ".pdf":
                    reader = PdfReader(io.BytesIO(data))
                    info = extract_pdf_reader(reader, zinfo.filename, out_path)
                    info["type"] = "pdf"
                    info["sha256_12"] = h
                    manifest["zip_extracted"].append(info)
                    print(f"   PDF: {zinfo.filename} -> {info['pages']}p, {info['chars']:,} chars ({info['seconds']}s)")
                elif ext == ".docx":
                    t0 = time.time()
                    text = extract_docx_bytes(data)
                    with out_path.open("w", encoding="utf-8", errors="replace") as f:
                        f.write(f"# {zinfo.filename}\n\n{text}\n")
                    info = {
                        "source": zinfo.filename,
                        "output": str(out_path),
                        "type": "docx",
                        "pages": 1,
                        "empty_pages": 0 if text.strip() else 1,
                        "chars": len(text.strip()),
                        "bytes": out_path.stat().st_size,
                        "seconds": round(time.time() - t0, 2),
                        "sha256_12": h,
                    }
                    manifest["zip_extracted"].append(info)
                    print(f"   DOCX: {zinfo.filename} -> {info['chars']:,} chars")
                else:
                    manifest["zip_skipped_non_aptitude"].append({
                        "file": zinfo.filename,
                        "size_bytes": zinfo.file_size,
                        "reason": f"Unsupported extension {ext}",
                    })
            except Exception as exc:
                err = {"source": zinfo.filename, "error": str(exc)}
                manifest["errors"].append(err)
                print(f"   ERROR on {zinfo.filename}: {exc}")

    manifest_path = OUT_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"\nSaved manifest to {manifest_path}")
    print(f"Standalone extracted: {len(manifest['standalone'])}")
    print(f"ZIP extracted: {len(manifest['zip_extracted'])}")
    print(f"ZIP duplicates skipped: {len(manifest['zip_duplicates'])}")
    print(f"ZIP non-aptitude skipped: {len(manifest['zip_skipped_non_aptitude'])}")
    print(f"Errors: {len(manifest['errors'])}")


if __name__ == "__main__":
    main()

import json
from pathlib import Path

out_dir = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data")
manifest = json.loads((out_dir / "manifest.json").read_text(encoding="utf-8"))


def file_link(path_str: str) -> str:
    p = Path(path_str)
    uri = "file:///" + str(p).replace("\\", "/")
    return f"[{p.name}]({uri})"


cheatsheet = out_dir / "00-pasted-cheatsheet.md"
cs_chars = len(cheatsheet.read_text(encoding="utf-8"))

standalone_pages = sum(x["pages"] for x in manifest["standalone"])
standalone_chars = sum(x["chars"] for x in manifest["standalone"])
zip_pages = sum(x["pages"] for x in manifest["zip_extracted"])
zip_chars = sum(x["chars"] for x in manifest["zip_extracted"])
other_list = manifest.get("zip_other_extracted", [])
other_pages = sum(x["pages"] for x in other_list)
other_chars = sum(x["chars"] for x in other_list)
total_files = 1 + len(manifest["standalone"]) + len(manifest["zip_extracted"]) + len(other_list)
total_pages = standalone_pages + zip_pages + other_pages
total_chars = cs_chars + standalone_chars + zip_chars + other_chars

lines = []
lines.append("# Unfiltered Raw Data Index\n")
lines.append(
    "All raw sources extracted **unfiltered** (preserving `<!-- === PAGE N === -->` markers) "
    "so we can sort, deduplicate, and filter questions in the next step.\n"
)
lines.append("## Totals\n")
lines.append(f"- **Pasted Cheat Sheet:** 1 file, {cs_chars:,} chars -> {file_link(str(cheatsheet))}")
lines.append(f"- **Standalone PDFs:** {len(manifest['standalone'])} files, {standalone_pages:,} pages, {standalone_chars:,} chars")
lines.append(f"- **ZIP Aptitude/Reasoning/Verbal/Company Files:** {len(manifest['zip_extracted'])} files, {zip_pages:,} pages, {zip_chars:,} chars")
lines.append(f"- **ZIP Other Placement/CS/Interview Files:** {len(other_list)} files, {other_pages:,} pages, {other_chars:,} chars")
lines.append(f"- **Grand Total Extracted:** {total_files} files, {total_pages:,} pages, {total_chars:,} chars")
lines.append(f"- **Exact Duplicates Skipped:** {len(manifest['standalone_skipped'])} standalone + {len(manifest['zip_duplicates'])} in zip")
lines.append(f"- **Remaining Skipped Files:** {len(manifest['zip_skipped_non_aptitude'])}")
lines.append(f"- **Errors:** {len(manifest['errors'])}\n")

lines.append("## 1. Pasted Notes\n")
lines.append("| File | Chars | Notes |")
lines.append("| --- | ---: | --- |")
lines.append(f"| {file_link(str(cheatsheet))} | {cs_chars:,} | Quant, LR, Verbal, DI, Memory Tricks, Common Mistakes, Company Patterns, Checklist, Speed Math, Exam Strategy |\n")

lines.append("## 2. Standalone PDFs\n")
lines.append("| Extracted File | Original PDF | Pages | Empty | Chars | Bytes |")
lines.append("| --- | --- | ---: | ---: | ---: | ---: |")
for x in manifest["standalone"]:
    lines.append(
        f"| {file_link(x['output'])} | `{x['source']}` | {x['pages']:,} | {x['empty_pages']} | {x['chars']:,} | {x['bytes']:,} |"
    )
lines.append("")

lines.append("### Skipped Standalone Duplicates\n")
for x in manifest["standalone_skipped"]:
    lines.append(f"- `{x['path']}` — {x['reason']}")
lines.append("")

lines.append("## 3. PlacementMaterial-main.zip (Extracted Aptitude / Reasoning / Verbal / Company)\n")
lines.append("| Extracted File | Source Path in ZIP | Type | Pages | Empty | Chars |")
lines.append("| --- | --- | --- | ---: | ---: | ---: |")
for x in sorted(manifest["zip_extracted"], key=lambda i: i["chars"], reverse=True):
    lines.append(
        f"| {file_link(x['output'])} | `{x['source']}` | {x['type']} | {x['pages']:,} | {x['empty_pages']} | {x['chars']:,} |"
    )
lines.append("")

lines.append("## 4. Image-Only / Zero-Text Files\n")
low = [x for x in manifest["standalone"] + manifest["zip_extracted"] if x["chars"] == 0]
if low:
    for x in low:
        lines.append(f"- `{x['source']}` ({x['pages']} pages, **0 chars** — scanned image-only PDF; needs OCR to extract)")
else:
    lines.append("- None")
lines.append("")

lines.append("## 5. Exact Duplicates Skipped in ZIP\n")
for x in manifest["zip_duplicates"]:
    lines.append(f"- `{x['file']}` == `{x['duplicate_of']}` (`{x['sha256_12']}`)")
lines.append("")

lines.append("## 6. Additional Placement / CS / Interview Files Extracted from ZIP\n")
lines.append("| Extracted File | Source Path in ZIP | Type | Pages | Empty | Chars |")
lines.append("| --- | --- | --- | ---: | ---: | ---: |")
for x in sorted(other_list, key=lambda i: i["chars"], reverse=True):
    lines.append(
        f"| {file_link(x['output'])} | `{x['source']}` | {x['type']} | {x['pages']:,} | {x['empty_pages']} | {x['chars']:,} |"
    )
lines.append("")

if manifest["zip_skipped_non_aptitude"]:
    lines.append("### Remaining Skipped Files\n")
    for x in manifest["zip_skipped_non_aptitude"]:
        lines.append(f"- `{x['file']}` — {x['reason']}")
    lines.append("")

lines.append("## Next Step: Filtering & Sorting Plan\n")
lines.append("Raw extracted text is ready in `.scratch/unfiltered-data/`. When you're ready to sort & filter:")
lines.append("1. Parse MCQ questions (stem, options, answer, explanation) from the highest-yield sources (`RS Aggarwal`, `500 most asked apti ques`, `CampusRecruitmentBook v1/v2`, `Durgasoft CRT`, `Aptitude question and solutions 2`, `Quant questions with answers`, `Accenture`, `Capgemini`, `Dell`, `Series`, `FACE`).")
lines.append("2. Deduplicate against existing `dist/aptitude-*.js`, `dist/prep-questions.js`, `dist/placement-questions.js`, and `dist/track-questions.js`.")
lines.append("3. Categorize by topic (Quant, Logical Reasoning, Verbal, DI, Company-specific) and validate quality/answers before adding to the app.")

index_path = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data.md")
index_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Wrote {index_path} ({index_path.stat().st_size:,} bytes)")
print(f"Grand total: {total_files} files, {total_pages:,} pages, {total_chars:,} chars")

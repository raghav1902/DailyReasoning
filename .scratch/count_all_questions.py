import json
import re
from pathlib import Path

BASE = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data")

def count_q_patterns(txt: str) -> dict:
    # Multiple common question markers across different PDFs/sites
    opt_a = len(re.findall(r"(?im)(?:^|\s)(?:\(?[aA]\)|[aA]\.|\[[aA]\]|Option\s+A)\s+\S", txt))
    q_heading = len(re.findall(r"(?m)^#{2,4}\s*Q\d+\b", txt))
    q_word = len(re.findall(r"(?im)(?:^|\n)\s*(?:Q\.?\s*\d+|Question\s*\d+|Problem\s*\d+|Example\s*\d+|Ex\.\s*\d+)[\.\):\s]", txt))
    numbered = len(re.findall(r"(?m)^\s*\d{1,4}[\.\)]\s+[A-Z]", txt))
    ans_marker = len(re.findall(r"(?im)(?:^|\n|\*\*)\s*(?:Ans(?:wer)?|Sol(?:ution)?|Explanation)\s*[:\.\-]", txt))
    return {
        "chars": len(txt),
        "opt_a": opt_a,
        "q_heading": q_heading,
        "q_word": q_word,
        "numbered": numbered,
        "ans_marker": ans_marker,
    }

print("=== 1. EXACT STRUCTURED JSON MCQs ===")
lt = json.loads((BASE / "10-learntheta-1319-questions.json").read_text(encoding="utf-8"))
gfg_q = json.loads((BASE / "gfg" / "gfg-quizzes.json").read_text(encoding="utf-8"))
lt_n = len(lt["questions"])
gfg_n = len(gfg_q["questions"])
print(f"  LearnTheta JSON:              {lt_n:>6,} (100% opts+ans+exp)")
print(f"  GeeksforGeeks Quizzes JSON:   {gfg_n:>6,} (100% ans, {gfg_q['with_explanation']} exp)")
print(f"  EXACT JSON SUBTOTAL:          {lt_n + gfg_n:>6,}")

print("\n=== 2. CLEAN WEB / CURATED MARKDOWN FILES ===")
web_files = [
    ("07-naukri-100-quant-aptitude-questions.md", 101),
    ("08-top-50-placement-aptitude-questions.md", 50),
    ("09-practice-aptitude-tests-30-mcqs.md", 30),
    ("12-codeanddebug-100-mcqs-and-formulas.md", 100),
    ("13-codeanddebug-500-questions-pdf.md", 500),
    ("14-faceprep-12-worked-questions-and-strategy.md", 12),
    ("11-slideshare-500-questions.md", 500),
]
web_sum = 0
for fname, expected in web_files:
    p = BASE / fname
    st = count_q_patterns(p.read_text(encoding="utf-8", errors="replace"))
    print(f"  {fname:48s} | {expected:>4} Qs (optA={st['opt_a']:>4}, ans={st['ans_marker']:>4})")
    web_sum += expected
print(f"  CURATED MD SUBTOTAL (incl. SlideShare 500):     {web_sum:>6,}")
print(f"  (Note: CodeAndDebug 100 is inside 500 PDF -> ~100 overlap)")

print("\n=== 3. GFG SOLVED ARTICLES (separate from Quizzes) ===")
gfg_s_txt = (BASE / "gfg" / "gfg-solved-articles.md").read_text(encoding="utf-8", errors="replace")
gfg_s = count_q_patterns(gfg_s_txt)
print(f"  gfg-solved-articles.md (65 pages):              chars={gfg_s['chars']:,} | Q/Ex={gfg_s['q_word']:,} | optA={gfg_s['opt_a']:,} | ans={gfg_s['ans_marker']:,}")

print("\n=== 4. STANDALONE PDFs (raw extracted) ===")
for fname in sorted(p.name for p in BASE.glob("0[1-6]-*.md")):
    st = count_q_patterns((BASE / fname).read_text(encoding="utf-8", errors="replace"))
    print(f"  {fname:44s} | chars={st['chars']:>9,} | optA={st['opt_a']:>5,} | Q/Ex={st['q_word']:>5,} | num={st['numbered']:>6,} | ans={st['ans_marker']:>5,}")

print("\n=== 5. ZIP APTITUDE/COMPANY FILES SUMMARY (52 files) ===")
zip_dir = BASE / "zip-placement-material"
z_chars = z_opt = z_q = z_num = z_ans = 0
z_count = 0
top_zip = []
for p in zip_dir.glob("*.md"):
    z_count += 1
    st = count_q_patterns(p.read_text(encoding="utf-8", errors="replace"))
    z_chars += st["chars"]
    z_opt += st["opt_a"]
    z_q += st["q_word"]
    z_num += st["numbered"]
    z_ans += st["ans_marker"]
    top_zip.append((st["opt_a"] + st["q_word"], st["opt_a"], st["q_word"], st["ans_marker"], p.name))
print(f"  Files={z_count} | chars={z_chars:,} | optA={z_opt:,} | Q/Ex={z_q:,} | num={z_num:,} | ans={z_ans:,}")
print("  Top 10 ZIP files by question markers:")
for score, oa, qw, an, name in sorted(top_zip, reverse=True)[:10]:
    print(f"    {name[:52]:52s} | optA={oa:>4} | Q/Ex={qw:>4} | ans={an:>4}")

print("\n=== 6. TOTAL DISK SIZE ===")
total_bytes = sum(p.stat().st_size for p in BASE.rglob("*") if p.is_file())
print(f"  Total files in unfiltered-data/: {sum(1 for p in BASE.rglob('*') if p.is_file())}")
print(f"  Total size: {total_bytes / (1024*1024):.2f} MB")

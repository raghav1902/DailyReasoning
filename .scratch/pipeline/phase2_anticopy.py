"""Anti-copy check: verify ZERO high n-gram overlap between dist/original-bank.js and raw sources."""
import json
import re
from pathlib import Path

ROOT = Path(r"D:\MRAPPS\DailyReasoning")
RAW = ROOT / ".scratch" / "unfiltered-data"

bank_txt = (ROOT / "dist" / "original-bank.js").read_text(encoding="utf-8")
m = re.search(r"export const originalQuestions = (\[.*\]);\s*$", bank_txt, re.S)
questions = json.loads(m.group(1))

def norm(s: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]+", " ", s.lower())).strip()

def shingles(s: str, k: int = 7) -> set[str]:
    t = norm(s).split()
    return {" ".join(t[i:i+k]) for i in range(len(t) - k + 1)} if len(t) >= k else set()

# Build index of all 7-grams from structured raw sources + cheatsheet + pdf extracts
raw_shingles: dict[str, str] = {}
def add_text(src: str, txt: str):
    toks = norm(txt).split()
    for i in range(0, max(0, len(toks) - 6)):
        g = " ".join(toks[i:i+7])
        if g not in raw_shingles:
            raw_shingles[g] = src

lt = json.loads((RAW / "10-learntheta-1319-questions.json").read_text(encoding="utf-8"))
for q in lt["questions"]:
    add_text("learntheta", q.get("question", ""))
gfg = json.loads((RAW / "gfg" / "gfg-quizzes.json").read_text(encoding="utf-8"))
for q in gfg["questions"]:
    add_text("gfg-quizzes", q.get("question", ""))
for p in [RAW / "00-pasted-cheatsheet.md", RAW / "09-practice-aptitude-tests-30-mcqs.md", RAW / "13-codeanddebug-500-questions-pdf.md"]:
    if p.exists():
        add_text(p.name, p.read_text(encoding="utf-8", errors="replace"))

hits = []
for q in questions:
    sh = shingles(q["q"], 7)
    if not sh:
        continue
    matched = [raw_shingles[g] for g in sh if g in raw_shingles]
    ratio = len(matched) / len(sh)
    if ratio >= 0.35:
        hits.append({"id": q["id"], "overlap_7gram_ratio": round(ratio, 3), "matched_sources": list(set(matched)), "q_preview": q["q"][:100]})

out = {
    "checked_questions": len(questions),
    "indexed_raw_7grams": len(raw_shingles),
    "flagged_high_overlap_35pct_plus": len(hits),
    "hits": hits,
}
print(json.dumps(out, indent=2))
(ROOT / ".scratch" / "pipeline" / "out" / "phase2_anticopy_report.json").write_text(json.dumps(out, indent=2), encoding="utf-8")

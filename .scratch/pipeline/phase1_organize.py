"""Phase 1: Organize, map, deduplicate, filter, and record provenance of all raw sources.

IMPORTANT:
- Reads raw extracted files from .scratch/unfiltered-data/ (read-only; never modifies raw files).
- Maps every candidate item to the app's exact subject > chapter > topic > difficulty schema.
- Removes duplicates (exact normalized + 5-gram Jaccard near-duplicates), broken/incomplete,
  image-dependent, encoding-damaged, and out-of-syllabus items.
- Records source_file, source_name, and rights_status for EVERY item.
- Flags third-party / scraped / textbook / unclear-rights material into a separate review list
  so NOTHING is copied verbatim into dist/.
"""

from __future__ import annotations

import hashlib
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(r"D:\MRAPPS\DailyReasoning")
RAW = ROOT / ".scratch" / "unfiltered-data"
OUT = ROOT / ".scratch" / "pipeline" / "out"
OUT.mkdir(parents=True, exist_ok=True)

# Exact app subject > chapter mapping (from dist/aptitude-quant.js, dist/aptitude-other.js, dist/prep-curriculum.js)
CHAPTER_RULES: list[tuple[str, str, str, list[str]]] = [
    # Quant (14 chapters)
    ("quant", "hcf-lcm", "HCF & LCM", [r"\bhcf\b", r"\blcm\b", r"\bgcd\b", r"greatest common", r"least common", r"bells? toll", r"co-?prime"]),
    ("quant", "percentages", "Percentages", [r"percent", r"\d+\s*%", r"population.*increas", r"depreciat", r"election.*vote"]),
    ("quant", "profit-loss", "Profit, Loss & Discount", [r"profit", r"\bloss\b", r"cost price", r"selling price", r"marked price", r"discount", r"\bcp\b", r"\bsp\b", r"dishonest dealer", r"mark[- ]?up"]),
    ("quant", "interest", "Simple & Compound Interest", [r"simple interest", r"compound interest", r"\bsi\b.*\bci\b", r"per annum", r"compounded", r"principal.*rate", r"install?ment", r"sum of money.*double"]),
    ("quant", "ratios", "Ratio, Proportion & Partnership", [r"\bratio\b", r"proportion", r"partnership", r"invest.*profit", r"shares?.*divided", r"mean proportional", r"third proportional", r"fourth proportional"]),
    ("quant", "averages", "Averages & Age Problems", [r"\baverage\b", r"\bmean\b", r"\bages?\b", r"father.*son", r"mother.*daughter", r"present age", r"years? ago", r"innings", r"batsman"]),
    ("quant", "tsd", "Time, Speed, Trains & Boats", [r"\bspeed\b", r"\btrain\b", r"platform", r"bridge.*cross", r"upstream", r"downstream", r"\bboat\b", r"\bstream\b", r"km/h", r"km/hr", r"m/sec", r"m/s", r"\brace\b", r"circular track", r"late.*early"]),
    ("quant", "time-work", "Time, Work & Pipes", [r"time and work", r"piece of work", r"finish.*work", r"complete.*work", r"\bpipes?\b", r"\bcistern\b", r"\btank\b", r"inlet", r"outlet", r"alternate days", r"men.*days.*work", r"efficiency"]),
    ("quant", "mixtures", "Mixtures & Alligation", [r"mixture", r"alligation", r"milk and water", r"alloy", r"solution.*acid", r"replaced with water", r"cheaper.*dearer"]),
    ("quant", "probability", "Probability & Permutations", [r"probabilit", r"permutat", r"combinat", r"\bdice\b", r"\bdie\b", r"\bcoin", r"deck of cards", r"playing cards", r"balls?.*bag", r"at least one", r"how many ways", r"arrange.*letters"]),
    ("quant", "mensuration", "Mensuration (2D & 3D)", [r"area of", r"perimeter", r"volume of", r"surface area", r"cylinder", r"\bcone\b", r"\bsphere\b", r"hemisphere", r"cuboid", r"\bcube\b", r"rhombus", r"trapezium", r"sector.*circle", r"circumference", r"diagonal.*rectangle"]),
    ("quant", "geometry", "Geometry Basics", [r"triangle", r"quadrilateral", r"parallelogram", r"tangent", r"chord", r"cyclic", r"polygon", r"interior angle", r"exterior angle", r"pythagor", r"similar triangle", r"congruent", r"trigonometr", r"\bsin\b", r"\bcos\b", r"\btan\b", r"elevation", r"depression", r"coordinate", r"slope", r"midpoint"]),
    ("quant", "algebra", "Algebra, Equations & Indices", [r"quadratic", r"equation", r"polynomial", r"logarithm", r"\blog\b", r"indices", r"\bsurds?\b", r"exponent", r"inequalit", r"linear equation", r"roots? of", r"simplify", r"x\s*\+\s*1/x", r"arithmetic progression", r"geometric progression", r"\bfunction\b", r"binomial", r"matrix", r"determinant", r"vector", r"calculus", r"derivative", r"integral"]),
    ("quant", "number-system", "Number System & Divisibility", [r"divisib", r"remainder", r"unit digit", r"prime number", r"composite", r"factorial", r"trailing zero", r"consecutive", r"natural number", r"odd integer", r"even integer", r"two-?digit number", r"sum of digits", r"fraction", r"decimal", r"square root", r"cube root", r"factors? of", r"number system"]),
    # Logic (5 chapters)
    ("logic", "clocks-calendars", "Clocks & Calendars", [r"\bclock\b", r"calendar", r"leap year", r"day of the week", r"odd days", r"hands?.*angle", r"coincide.*clock", r"mirror image.*clock", r"monday|tuesday|wednesday|thursday|friday|saturday|sunday", r"\bjanuary|february|march|april|august|september|october|november|december\b"]),
    ("logic", "coding-directions", "Coding, Directions & Blood Relations", [r"coded as", r"code language", r"coding[- ]decoding", r"cipher", r"blood relation", r"how is .* related to", r"pointing to a", r"father.?s .* sister", r"mother.?s .* brother", r"walked? .* north", r"facing north", r"facing east", r"facing south", r"facing west", r"turns? left", r"turns? right", r"shortest distance", r"shadow.*morning|evening", r"direction sense"]),
    ("logic", "data-sufficiency", "Data Sufficiency", [r"data sufficienc", r"statement i\b.*statement ii\b", r"statements? \(?i\)?.*alone is sufficient", r"sufficient to answer"]),
    ("logic", "deduction", "Syllogisms, Deduction & Ordering", [r"syllogism", r"all .* are .*some", r"no .* is .* all", r"conclusion.*follows", r"sitting in a row", r"circular table", r"seated around", r"seating arrangement", r"ranked \d+", r"from the top", r"from the bottom", r"taller than", r"shorter than", r"older than", r"heavier than", r"statement.*assumption", r"course of action", r"cause and effect", r"argument.*strong", r"cryptarithm", r"mathematical operation.*means", r"puzzle.*floor"]),
    ("logic", "number-series", "Number Series & Sequences", [r"number series", r"letter series", r"alpha[- ]?numeric", r"next number", r"next term", r"missing number", r"missing term", r"wrong number", r"odd one out", r"odd man out", r"find the odd", r"sequence", r"analogy", r"pattern", r"series\s*:"]),
    # Verbal (4 chapters)
    ("verbal", "para-jumbles", "Para-Jumbles & Sentence Ordering", [r"para[- ]?jumble", r"rearrange.*sentences", r"proper sequence.*pqrs", r"\bpqrs\b", r"jumbled", r"sentence order", r"coherent paragraph"]),
    ("verbal", "reading-comp", "Reading Comprehension & Vocab", [r"reading comprehension", r"passage", r"according to the author", r"tone of the passage", r"main idea", r"can be inferred", r"cloze test", r"critical reasoning"]),
    ("verbal", "grammar-spot", "Grammar & Sentence Correction", [r"spotting error", r"spot the error", r"error detection", r"grammatically", r"subject[- ]verb", r"active.*passive", r"passive voice", r"direct.*indirect", r"indirect speech", r"preposition", r"tense", r"article", r"fill in the blank", r"sentence improvement", r"sentence correction", r"misspelt", r"spelling", r"parts? of speech", r"one word substitution", r"idiom", r"phrase"]),
    ("verbal", "word-relations", "Synonyms, Antonyms & Analogies", [r"synonym", r"antonym", r"opposite in meaning", r"closest in meaning", r"similar in meaning", r"meaning of the word", r"word analogy", r"vocabulary"]),
    # Visual & DI (2 chapters)
    ("visual", "spatial-mirror", "Mirrors, Turns & Painted Cubes", [r"mirror image", r"water image", r"painted cube", r"cut into .* cubes", r"paper folding", r"paper cutting", r"\bdice\b.*opposite", r"spatial", r"embedded figure", r"figure matrix", r"rotation"]),
    ("visual", "data-interpretation", "Data Interpretation & Grids", [r"data interpretation", r"bar graph", r"bar chart", r"pie chart", r"line graph", r"table below", r"histogram", r"central angle.*pie", r"percentage distribution", r"cumulative", r"standard deviation", r"variance", r"median.*mode", r"quartil"]),
    # Subjects (3 chapters)
    ("subjects", "prep-computing", "Computer fundamentals", [r"\bcpu\b", r"\bram\b", r"\brom\b", r"\bcache\b", r"operating system", r"binary", r"hexadecimal", r"tcp/ip", r"\bhttp\b", r"algorithm", r"flowchart", r"pseudocode", r"time complexity", r"database", r"boolean", r"compiler", r"bit.*byte", r"\bmbps\b"]),
    ("subjects", "prep-accounts", "Accounting and financial statements", [r"balance sheet", r"accrual", r"debit.*credit", r"depreciation.*asset", r"gross profit", r"ledger", r"receivable", r"payable", r"liability", r"equity", r"dividend", r"journal entry"]),
    ("subjects", "prep-geography", "Map skills and physical geography", [r"longitude", r"latitude", r"contour", r"map scale", r"gradient", r"\bgmt\b", r"\bist\b", r"equator", r"meridian", r"plateau", r"tributary"]),
]

COMPILED_RULES = [(s, ch, t, [re.compile(p, re.I) for p in pats]) for s, ch, t, pats in CHAPTER_RULES]

OUT_OF_SYLLABUS_RE = re.compile(
    r"(#include\s*<|public static void main|def\s+\w+\s*\(|SELECT\s+\*\s+FROM|CREATE\s+TABLE|raspberry\s*pi|nmap|metasploit|sql\s+injection|tell me about yourself|why should we hire|strengths and weaknesses|salary expectation|c\s+pointer|printf\s*\(|cout\s*<<|system\.out\.println)",
    re.I,
)

IMAGE_DEP_RE = re.compile(
    r"(refer to the (?:figure|diagram|graph|image|chart|table) (?:given )?below|shown in the (?:given )?(?:figure|diagram|image|chart)|in the following (?:figure|diagram)|<img\b|\[image\])",
    re.I,
)

GARBLED_RE = re.compile(r"(\ufffd|[\x00-\x08\x0b\x0c\x0e-\x1f])")


def norm_text(s: str) -> str:
    s = s.lower()
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def shingles(s: str, k: int = 5) -> set[str]:
    toks = norm_text(s).split()
    if len(toks) < k:
        return {" ".join(toks)} if toks else set()
    return {" ".join(toks[i : i + k]) for i in range(len(toks) - k + 1)}


def classify_item(text: str, hint_section: str = "", hint_topic: str = "") -> tuple[str, str, str, int]:
    combo = f"{hint_section} {hint_topic} {text}"
    best = None
    best_score = 0
    for subj, ch, label, pats in COMPILED_RULES:
        score = sum(1 for p in pats if p.search(combo))
        # Give bonus if hint_topic matches
        if hint_topic:
            score += sum(1 for p in pats if p.search(hint_topic)) * 2
        if score > best_score:
            best_score = score
            best = (subj, ch, label)
    if best is None:
        if "verbal" in hint_section.lower() or "english" in hint_section.lower():
            best = ("verbal", "grammar-spot", "Grammar & Sentence Correction")
        elif "logic" in hint_section.lower() or "reason" in hint_section.lower():
            best = ("logic", "deduction", "Syllogisms, Deduction & Ordering")
        else:
            best = ("quant", "number-system", "Number System & Divisibility")

    # Estimate difficulty 1 (Foundation), 2 (Exam Standard), 3 (Speed & Tricky)
    tlen = len(text)
    hard_signals = len(re.findall(r"(at least|at most|alternat|successive|simultaneous|respectively|combinat|permutat|compound|probability|data sufficiency|statement i|circular|neither|probability|conditional)", text, re.I))
    easy_signals = len(re.findall(r"(^(?:what is|find)\s+\d+%?\s+of|simple interest|next number in the series|synonym of|antonym of|square root of|average of \d)", text, re.I))
    if hard_signals >= 2 or tlen > 260:
        diff = 3
    elif easy_signals >= 1 and tlen < 110:
        diff = 1
    elif tlen > 140 or hard_signals == 1:
        diff = 2
    else:
        diff = 1
    return best[0], best[1], best[2], diff


def parse_markdown_mcqs(path: Path, source_name: str, default_section: str = "") -> list[dict]:
    txt = path.read_text(encoding="utf-8", errors="replace")
    items = []
    # Split on Q markers like "### Q1", "**Q1.**", "Q1.", "1."
    blocks = re.split(r"(?m)(?=^(?:#{2,4}\s*Q\.?\s*\d+|Q\.?\s*\d+[\.\):]|(?:\*\*)?\d{1,4}[\.\)]\s+[A-Z\"']))", txt)
    for idx, blk in enumerate(blocks):
        blk = blk.strip()
        if len(blk) < 25 or len(blk) > 2500:
            continue
        opt_matches = list(re.finditer(r"(?m)^\s*(?:[-*]\s*)?(?:\(?([A-Da-d])\)?|([A-Da-d])[\.\):])\s+(.+)$", blk))
        if len(opt_matches) < 4:
            continue
        first_opt = opt_matches[0].start()
        stem = re.sub(r"^(?:#{2,4}\s*)?(?:\*\*)?(?:Q\.?\s*)?\d{1,4}[\.\):]?\s*(?:\*\*)?", "", blk[:first_opt]).strip()
        stem = re.sub(r"\s+", " ", stem)
        opts = [m.group(3).strip() for m in opt_matches[:4]]
        ans_m = re.search(r"(?im)(?:ans(?:wer)?|correct(?:\s+option|\s+answer)?)\s*[:\.\-\*]+\s*(?:\(?([A-Da-d])\)?|([1-4]))\b", blk)
        ans_letter = (ans_m.group(1) or "").upper() if ans_m else ""
        if not ans_letter and ans_m and ans_m.group(2):
            ans_letter = "ABCD"[int(ans_m.group(2)) - 1]
        exp_m = re.search(r"(?is)(?:sol(?:ution)?|explanation)\s*[:\.\-\*]+\s*(.+)", blk)
        exp = exp_m.group(1).strip()[:500] if exp_m else ""
        items.append({
            "source_file": str(path.relative_to(ROOT)),
            "source_name": source_name,
            "source_ref": f"{path.name}#blk{idx}",
            "hint_section": default_section,
            "hint_topic": "",
            "stem": stem,
            "options": opts,
            "answer": ans_letter,
            "has_explanation": bool(exp),
            "has_image": bool(IMAGE_DEP_RE.search(stem)),
            "rights_status": "third_party_unclear_rights",
        })
    return items


def main() -> None:
    all_raw: list[dict] = []
    source_stats = defaultdict(lambda: Counter())

    # 1. Structured LearnTheta JSON
    lt_path = RAW / "10-learntheta-1319-questions.json"
    if lt_path.exists():
        lt = json.loads(lt_path.read_text(encoding="utf-8"))
        for i, q in enumerate(lt.get("questions", [])):
            opts = q.get("options") or {}
            opt_list = [opts.get(k, "") for k in ("A", "B", "C", "D") if k in opts]
            all_raw.append({
                "source_file": str(lt_path.relative_to(ROOT)),
                "source_name": "LearnTheta (scraped web JSON)",
                "source_ref": f"page:{q.get('page')}:{q.get('label', i)}",
                "hint_section": q.get("category", ""),
                "hint_topic": q.get("topic", ""),
                "stem": str(q.get("question", "")).strip(),
                "options": opt_list,
                "answer": str(q.get("correct_answer", "")).strip().upper()[:1],
                "has_explanation": bool(str(q.get("explanation", "")).strip()),
                "has_image": bool(q.get("image") or IMAGE_DEP_RE.search(str(q.get("question", "")))),
                "rights_status": "third_party_unclear_rights",
            })

    # 2. Structured GFG Quizzes JSON
    gfg_path = RAW / "gfg" / "gfg-quizzes.json"
    if gfg_path.exists():
        gfg = json.loads(gfg_path.read_text(encoding="utf-8"))
        for q in gfg.get("questions", []):
            opts = q.get("options") or []
            opt_list = [str(o.get("text", "")).strip() for o in opts[:4]]
            ans_letter = next((str(o.get("letter", "")).upper()[:1] for o in opts if o.get("correct")), "")
            all_raw.append({
                "source_file": str(gfg_path.relative_to(ROOT)),
                "source_name": "GeeksforGeeks Quizzes (scraped web JSON)",
                "source_ref": f"gfg:{q.get('id')}:{q.get('source_url','')}",
                "hint_section": q.get("section", ""),
                "hint_topic": q.get("topic", ""),
                "stem": str(q.get("question", "")).strip(),
                "options": opt_list,
                "answer": ans_letter,
                "has_explanation": bool(str(q.get("explanation", "")).strip()),
                "has_image": bool(q.get("has_image") or q.get("images") or IMAGE_DEP_RE.search(str(q.get("question", "")))),
                "rights_status": "third_party_unclear_rights",
            })

    # 3. Curated web markdown files
    for fname, sname in [
        ("09-practice-aptitude-tests-30-mcqs.md", "PracticeAptitudeTests 30 MCQs"),
        ("11-slideshare-500-questions.md", "SlideShare 500 Apti Questions (CN Pragadeeswara Prabhu)"),
        ("12-codeanddebug-100-mcqs-and-formulas.md", "CodeAndDebug 100 MCQs"),
        ("13-codeanddebug-500-questions-pdf.md", "CodeAndDebug 500 Questions PDF"),
    ]:
        p = RAW / fname
        if p.exists():
            all_raw.extend(parse_markdown_mcqs(p, sname))

    # 4. Standalone PDFs (extracted markdown)
    for p in sorted(RAW.glob("0[1-6]-*.md")):
        all_raw.extend(parse_markdown_mcqs(p, f"Standalone PDF: {p.stem}", default_section="Quant"))

    # 5. ZIP extracted placement material (aptitude/reasoning/verbal/company)
    zdir = RAW / "zip-placement-material"
    if zdir.exists():
        for p in sorted(zdir.glob("*.md")):
            if "grammar-practice-for-element" in p.name:
                source_stats[p.name]["skipped_image_only_pdf"] += 1
                continue
            hint = "Verbal" if ("verbal" in p.name or "norman-lewis" in p.name) else ("Logic" if "logical" in p.name else "")
            all_raw.extend(parse_markdown_mcqs(p, f"PlacementMaterial ZIP: {p.name}", default_section=hint))

    # 6. Out-of-syllabus archive files (recorded as skipped, not parsed as MCQs)
    other_dir = RAW / "zip-other-placement"
    out_of_syllabus_files = []
    if other_dir.exists():
        for p in sorted(other_dir.glob("*.md")):
            out_of_syllabus_files.append({
                "source_file": str(p.relative_to(ROOT)),
                "reason": "Out of syllabus (CS/Python/C/DBMS/HR/Algorithms/Cybersecurity interview notes)",
                "bytes": p.stat().st_size,
            })

    # Load existing app questions to track overlap
    existing_path = OUT / "existing_app_questions.json"
    existing_norms = set()
    existing_summary = Counter()
    if existing_path.exists():
        existing = json.loads(existing_path.read_text(encoding="utf-8"))
        for eq in existing:
            existing_norms.add(norm_text(eq["q"]))
            existing_summary[eq["bank"]] += 1

    # Filter, deduplicate, and classify
    seen_exact: dict[str, str] = {}
    seen_shingles: dict[str, list[tuple[set[str], str]]] = defaultdict(list)
    kept: list[dict] = []
    dropped_reasons = Counter()
    dup_samples = []
    rights_review_sources = Counter()
    by_subject = Counter()
    by_chapter = Counter()
    by_diff = Counter()
    topic_blueprint = defaultdict(lambda: {"subject": "", "chapter": "", "topic_label": "", "count": 0, "difficulty": Counter(), "sources": Counter(), "sample_concepts": []})

    for item in all_raw:
        sname = item["source_name"]
        stem = item["stem"]
        source_stats[sname]["raw_parsed"] += 1

        if not stem or len(stem) < 15:
            dropped_reasons["too_short_or_empty_stem"] += 1
            source_stats[sname]["dropped_broken"] += 1
            continue
        if GARBLED_RE.search(stem):
            dropped_reasons["garbled_encoding"] += 1
            source_stats[sname]["dropped_broken"] += 1
            continue
        if OUT_OF_SYLLABUS_RE.search(stem):
            dropped_reasons["out_of_syllabus_code_or_hr"] += 1
            source_stats[sname]["dropped_oos"] += 1
            continue
        if item["has_image"]:
            dropped_reasons["image_dependent"] += 1
            source_stats[sname]["dropped_image"] += 1
            continue
        opts = [o.strip() for o in item["options"] if o and o.strip()]
        if len(opts) < 4 or len(set(norm_text(o) for o in opts[:4])) < 4:
            dropped_reasons["incomplete_or_duplicate_options"] += 1
            source_stats[sname]["dropped_incomplete"] += 1
            continue
        if item["answer"] not in {"A", "B", "C", "D"}:
            dropped_reasons["missing_answer_key"] += 1
            source_stats[sname]["dropped_no_answer"] += 1
            continue

        nst = norm_text(stem)
        if nst in existing_norms:
            dropped_reasons["duplicate_of_existing_app"] += 1
            source_stats[sname]["dropped_dup_app"] += 1
            continue
        if nst in seen_exact:
            dropped_reasons["duplicate_exact_raw"] += 1
            source_stats[sname]["dropped_dup_exact"] += 1
            if len(dup_samples) < 25:
                dup_samples.append({"kind": "exact", "kept": seen_exact[nst], "dropped": item["source_ref"], "stem_preview": stem[:100]})
            continue

        # Near-duplicate check (bucketed by first 2 words for speed)
        toks = nst.split()
        bucket = " ".join(toks[:2]) if len(toks) >= 2 else nst
        sh = shingles(stem, 5)
        near_hit = None
        if len(sh) >= 4:
            for prev_sh, prev_ref in seen_shingles[bucket][:40]:
                inter = len(sh & prev_sh)
                if inter == 0:
                    continue
                jacc = inter / len(sh | prev_sh)
                if jacc >= 0.78:
                    near_hit = prev_ref
                    break
        if near_hit:
            dropped_reasons["duplicate_near_raw"] += 1
            source_stats[sname]["dropped_dup_near"] += 1
            if len(dup_samples) < 25:
                dup_samples.append({"kind": "near", "kept": near_hit, "dropped": item["source_ref"], "stem_preview": stem[:100]})
            continue

        seen_exact[nst] = item["source_ref"]
        if len(sh) >= 4:
            seen_shingles[bucket].append((sh, item["source_ref"]))

        subj, ch, tlabel, diff = classify_item(stem, item["hint_section"], item["hint_topic"])
        source_stats[sname]["kept_clean_ref"] += 1
        by_subject[subj] += 1
        by_chapter[f"{subj} > {ch}"] += 1
        by_diff[f"L{diff}"] += 1
        rights_review_sources[sname] += 1

        bp = topic_blueprint[ch]
        bp["subject"] = subj
        bp["chapter"] = ch
        bp["topic_label"] = tlabel
        bp["count"] += 1
        bp["difficulty"][f"L{diff}"] += 1
        bp["sources"][sname] += 1
        if item["hint_topic"] and item["hint_topic"] not in bp["sample_concepts"] and len(bp["sample_concepts"]) < 12:
            bp["sample_concepts"].append(item["hint_topic"])

        # Keep metadata/provenance ONLY in rights-review catalog (no verbatim text copied into dist!)
        kept.append({
            "id": hashlib.sha1(f"{item['source_ref']}|{nst}".encode("utf-8")).hexdigest()[:12],
            "subject": subj,
            "chapter": ch,
            "topic": item["hint_topic"] or tlabel,
            "difficulty": diff,
            "source_name": sname,
            "source_file": item["source_file"],
            "source_ref": item["source_ref"],
            "has_explanation": item["has_explanation"],
            "rights_status": item["rights_status"],
            "usage_policy": "concept_reference_only_do_not_copy",
        })

    # Formula sheets & concept guides index (mapped to chapters, NOT copied into dist/)
    formula_files = [
        ("00-pasted-cheatsheet.md", "Pasted cheat sheet (mixed web notes)", "unclear_rights_reference_only"),
        ("12-codeanddebug-100-mcqs-and-formulas.md", "CodeAndDebug formula notes", "third_party_unclear_rights"),
        ("gfg/gfg-concept-guides.md", "GeeksforGeeks concept & formula guides (66 pages)", "third_party_unclear_rights"),
        ("gfg/gfg-solved-articles.md", "GeeksforGeeks solved articles (65 pages)", "third_party_unclear_rights"),
        ("zip-placement-material/face-aptitude-primer.md", "FACE Aptitude Primer PDF", "third_party_unclear_rights"),
        ("zip-placement-material/geometry-and-equations-final.md", "Geometry & Equations Final PDF", "third_party_unclear_rights"),
    ]
    formula_index = []
    for rel, label, rstatus in formula_files:
        fp = RAW / rel
        if fp.exists():
            txt = fp.read_text(encoding="utf-8", errors="replace")
            matched_chs = sorted({ch for _, ch, _, pats in COMPILED_RULES if any(p.search(txt[:80000]) for p in pats)})
            formula_index.append({
                "source_file": str(fp.relative_to(ROOT)),
                "source_name": label,
                "chars": len(txt),
                "rights_status": rstatus,
                "mapped_chapters": matched_chs,
                "usage_policy": "topic_and_concept_reference_only_do_not_copy",
            })

    # Write outputs
    inventory = {
        "total_raw_candidates_parsed": len(all_raw),
        "total_kept_clean_reference_items": len(kept),
        "total_dropped": sum(dropped_reasons.values()),
        "dropped_by_reason": dict(dropped_reasons.most_common()),
        "out_of_syllabus_files_skipped": len(out_of_syllabus_files),
        "out_of_syllabus_files": out_of_syllabus_files,
        "by_subject": dict(by_subject.most_common()),
        "by_chapter": dict(by_chapter.most_common()),
        "by_difficulty": dict(sorted(by_diff.items())),
        "per_source_stats": {k: dict(v) for k, v in sorted(source_stats.items())},
        "existing_app_question_counts": dict(existing_summary),
    }

    (OUT / "phase1_inventory.json").write_text(json.dumps(inventory, indent=2, ensure_ascii=False), encoding="utf-8")
    (OUT / "phase1_rights_review.json").write_text(json.dumps({
        "note": "All third-party/scraped/textbook/company items are quarantined here for concept discovery only. None may be copied verbatim into dist/.",
        "quarantined_by_source": dict(rights_review_sources.most_common()),
        "total_quarantined_items": len(kept),
        "items_metadata_only": kept,
    }, indent=2, ensure_ascii=False), encoding="utf-8")
    (OUT / "phase1_topic_blueprint.json").write_text(json.dumps({
        ch: {
            "subject": v["subject"],
            "chapter": v["chapter"],
            "topic_label": v["topic_label"],
            "reference_item_count": v["count"],
            "difficulty": dict(v["difficulty"]),
            "sources": dict(v["sources"].most_common(6)),
            "sample_concepts": v["sample_concepts"],
        }
        for ch, v in sorted(topic_blueprint.items(), key=lambda kv: (kv[1]["subject"], kv[0]))
    }, indent=2, ensure_ascii=False), encoding="utf-8")
    (OUT / "phase1_duplicates_log.json").write_text(json.dumps({
        "exact_duplicates": dropped_reasons["duplicate_exact_raw"],
        "near_duplicates": dropped_reasons["duplicate_near_raw"],
        "duplicates_of_existing_app": dropped_reasons["duplicate_of_existing_app"],
        "samples": dup_samples,
    }, indent=2, ensure_ascii=False), encoding="utf-8")
    (OUT / "phase1_formula_index.json").write_text(json.dumps(formula_index, indent=2, ensure_ascii=False), encoding="utf-8")

    print(json.dumps({
        "status": "ok",
        "raw_parsed": len(all_raw),
        "kept_clean_reference": len(kept),
        "dropped": sum(dropped_reasons.values()),
        "dropped_reasons": dict(dropped_reasons),
        "by_subject": dict(by_subject),
        "by_difficulty": dict(sorted(by_diff.items())),
    }, indent=2))


if __name__ == "__main__":
    main()

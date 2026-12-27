import concurrent.futures
import html as html_lib
import json
import re
import time
import urllib.error
import urllib.request
from pathlib import Path

OUT_DIR = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data\gfg")
OUT_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    )
}

TOPICS = [
    # Quantitative Aptitude (28)
    ("Quant", "Numbers", "https://www.geeksforgeeks.org/aptitude/numbers-in-aptitude/", "https://www.geeksforgeeks.org/aptitude/numbers-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/numbers-gq/"),
    ("Quant", "LCM and HCF", "https://www.geeksforgeeks.org/maths/hcf-and-lcm/", "https://www.geeksforgeeks.org/aptitude/hcf-and-lcm-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/lcm-and-hcf/"),
    ("Quant", "Ratio, Proportion", "https://www.geeksforgeeks.org/maths/ratio-and-proportion/", "https://www.geeksforgeeks.org/aptitude/ratio-and-proportion-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/ratio-and-proportion-gq/"),
    ("Quant", "Average", "https://www.geeksforgeeks.org/aptitude/average/", "https://www.geeksforgeeks.org/aptitude/average-aptitude-questions-answers/", "https://www.geeksforgeeks.org/quizzes/aptitude-average/"),
    ("Quant", "Problem on Age", "https://www.geeksforgeeks.org/aptitude/ages/", "https://www.geeksforgeeks.org/aptitude/problems-on-ages-aptitude/", "https://www.geeksforgeeks.org/quizzes/age-gq/"),
    ("Quant", "Percentages", "https://www.geeksforgeeks.org/maths/percentage/", "https://www.geeksforgeeks.org/aptitude/percentage-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/percentages-gq/"),
    ("Quant", "Profit and Loss", "https://www.geeksforgeeks.org/aptitude/profit-loss/", "https://www.geeksforgeeks.org/aptitude/profit-and-loss-questions-aptitude/", "https://www.geeksforgeeks.org/quizzes/profit-and-loss-gq/"),
    ("Quant", "Mixture and Alligations", "https://www.geeksforgeeks.org/aptitude/mixtures-and-alligation/", "https://www.geeksforgeeks.org/aptitude/alligation-or-mixture-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/mixtures-and-alligation-gq/"),
    ("Quant", "Simple Interest", "https://www.geeksforgeeks.org/maths/simple-interest/", "https://www.geeksforgeeks.org/aptitude/simple-interest-questions-aptitude/", "https://www.geeksforgeeks.org/quizzes/simple-interest-gq/"),
    ("Quant", "Compound Interest", "https://www.geeksforgeeks.org/maths/compound-interest-formula/", "https://www.geeksforgeeks.org/dsa/compound-interest-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/compound-interest-gq/"),
    ("Quant", "Time, Speed, and Distance", "https://www.geeksforgeeks.org/aptitude/speed-time-distance/", "https://www.geeksforgeeks.org/aptitude/speed-time-distance-aptitude-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/time-speed-distance-gq/"),
    ("Quant", "Trains, Boats, and Streams", "https://www.geeksforgeeks.org/aptitude/boats-and-streams/", "https://www.geeksforgeeks.org/aptitude/boats-and-streams-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/trains-boats-and-streams-2-gq/"),
    ("Quant", "Race", "https://www.geeksforgeeks.org/aptitude/race-and-games/", "https://www.geeksforgeeks.org/aptitude/races-and-games-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/race-gq/"),
    ("Quant", "Work and Wages", "https://www.geeksforgeeks.org/aptitude/time-work-and-wages/", "https://www.geeksforgeeks.org/aptitude/work-and-wages-aptitude-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/work-and-wages-gq/"),
    ("Quant", "Pipes and Cistern", "https://www.geeksforgeeks.org/maths/pipes-and-cistern/", "https://www.geeksforgeeks.org/aptitude/pipes-and-cisterns-aptitude-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/pipes-and-cisterns-gq/"),
    ("Quant", "Algebra", "https://www.geeksforgeeks.org/maths/basics-of-algebra/", "https://www.geeksforgeeks.org/maths/algebra-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/algebra-gq/"),
    ("Quant", "Mensuration 2D", "https://www.geeksforgeeks.org/aptitude/2d-mensuration/", "https://www.geeksforgeeks.org/aptitude/mensuration-2d/", "https://www.geeksforgeeks.org/quizzes/mensuration-2d-gq/"),
    ("Quant", "Mensuration 3D", "https://www.geeksforgeeks.org/aptitude/3d-mensuration/", "https://www.geeksforgeeks.org/aptitude/mensuration-3d/", "https://www.geeksforgeeks.org/quizzes/mensuration-3d-gq/"),
    ("Quant", "Geometry", "https://www.geeksforgeeks.org/maths/basic-geometry-formulas/", "https://www.geeksforgeeks.org/aptitude/geometry-aptitude-questions-answers/", "https://www.geeksforgeeks.org/quizzes/geometry-quiz/"),
    ("Quant", "Trigonometry & Height and Distances", "https://www.geeksforgeeks.org/maths/height-and-distance/", "https://www.geeksforgeeks.org/aptitude/height-and-distance-questions-aptitude/", "https://www.geeksforgeeks.org/quizzes/trigonometry-height-and-distances-gq/"),
    ("Quant", "Progressions", "https://www.geeksforgeeks.org/maths/progressions-for-aptitude/", "https://www.geeksforgeeks.org/aptitude/progression-aptitude-questions/", "https://www.geeksforgeeks.org/quizzes/progressions-gq/"),
    ("Quant", "Logarithms", "https://www.geeksforgeeks.org/maths/introduction-to-logarithm/", "https://www.geeksforgeeks.org/aptitude/logarithm-questions/", "https://www.geeksforgeeks.org/quizzes/logarithms/"),
    ("Quant", "Permutation and Combination", "https://www.geeksforgeeks.org/maths/permutations-and-combinations/", "https://www.geeksforgeeks.org/aptitude/permutation-and-combination-questions/", "https://www.geeksforgeeks.org/quizzes/permutation-and-combination-gq/"),
    ("Quant", "Probability", "https://www.geeksforgeeks.org/maths/basic-concepts-of-probability/", "https://www.geeksforgeeks.org/aptitude/probability-questions/", "https://www.geeksforgeeks.org/quizzes/probability-aptitude/"),
    ("Quant", "Clocks", "https://www.geeksforgeeks.org/aptitude/clocks-aptitude/", "https://www.geeksforgeeks.org/aptitude/clock-questions-aptitude/", "https://www.geeksforgeeks.org/quizzes/clocks-clocks-clocks-gq/"),
    ("Quant", "Calendars", "https://www.geeksforgeeks.org/aptitude/calendars/", "https://www.geeksforgeeks.org/aptitude/calendar-questions-aptitude-and-reasoning/", "https://www.geeksforgeeks.org/quizzes/calendars-gq/"),
    ("Quant", "Simplification and Approximation", "https://www.geeksforgeeks.org/aptitude/simplification-and-approximation/", "https://www.geeksforgeeks.org/aptitude/simplification-and-approximation-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/simplification-and-approximation-gq/"),
    ("Quant", "Data Interpretation", "https://www.geeksforgeeks.org/aptitude/data-interpretation-1/", "https://www.geeksforgeeks.org/aptitude/data-interpretation-questions-aptitude/", "https://www.geeksforgeeks.org/quizzes/data-interpretation-gq/"),
    # Logical Reasoning (16)
    ("Logical Reasoning", "Number Series", "https://www.geeksforgeeks.org/aptitude/number-series-in-quantitative-aptitude/", "https://www.geeksforgeeks.org/aptitude/number-series-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/series-gq/"),
    ("Logical Reasoning", "Letter and Symbol Series", "https://www.geeksforgeeks.org/aptitude/alphanumeric-series/", "https://www.geeksforgeeks.org/aptitude/alphanumeric-series-logical-reasoning-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/alphanumeric-series/"),
    ("Logical Reasoning", "Verbal Classification", "https://www.geeksforgeeks.org/aptitude/classification-logical-reasoning-question-and-answer/", "https://www.geeksforgeeks.org/aptitude/classification-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/verbal-classification/"),
    ("Logical Reasoning", "Analogies", "https://www.geeksforgeeks.org/ssc-banking/word-analogy-for-ssc-cgl-exams/", "https://www.geeksforgeeks.org/aptitude/analogy-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/analogies/"),
    ("Logical Reasoning", "Logical Problems", "https://www.geeksforgeeks.org/aptitude/logical-problems-logical-reasoning-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/logical-problems-solved-question-and-answer/", "https://www.geeksforgeeks.org/quizzes/logical-problems/"),
    ("Logical Reasoning", "Course of Action", "https://www.geeksforgeeks.org/aptitude/assumptions-and-conclusions-courses-of-action/", "https://www.geeksforgeeks.org/aptitude/course-of-action-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/course-of-action/"),
    ("Logical Reasoning", "Statement and Conclusion", "https://www.geeksforgeeks.org/aptitude/statement-and-conclusion-analytical-and-logical-reasoning/", "https://www.geeksforgeeks.org/aptitude/statement-and-conclusion-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/syllogism-gq/"),
    ("Logical Reasoning", "Theme Detection", "https://www.geeksforgeeks.org/aptitude/theme-detection/", "https://www.geeksforgeeks.org/aptitude/theme-detection-logical-reasoning/", "https://www.geeksforgeeks.org/quizzes/theme-detection/"),
    ("Logical Reasoning", "Blood Relations", "https://www.geeksforgeeks.org/aptitude/blood-relation-reasoning/", "https://www.geeksforgeeks.org/aptitude/blood-relation-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/blood-relation/"),
    ("Logical Reasoning", "Directions", "https://www.geeksforgeeks.org/aptitude/puzzles-direction/", "https://www.geeksforgeeks.org/aptitude/direction-sense-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/directions/"),
    ("Logical Reasoning", "Statement and Argument", "https://www.geeksforgeeks.org/aptitude/statement-and-argument-analytical-reasoning/", "https://www.geeksforgeeks.org/aptitude/statement-and-argument-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/statement-and-argument/"),
    ("Logical Reasoning", "Logical Deduction", "https://www.geeksforgeeks.org/aptitude/logical-deduction-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/logical-deduction-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/logical-deduction/"),
    ("Logical Reasoning", "Letter Series", "https://www.geeksforgeeks.org/aptitude/letter-series-reasoning-questions/", "https://www.geeksforgeeks.org/ssc-banking/letter-series-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/letter-series/"),
    ("Logical Reasoning", "Coding Decoding", "https://www.geeksforgeeks.org/aptitude/reasoning-tricks-to-solve-coding-decoding/", "https://www.geeksforgeeks.org/python/coding-decoding/", "https://www.geeksforgeeks.org/quizzes/coding-decoding/"),
    ("Logical Reasoning", "Statement and Assumptions", "https://www.geeksforgeeks.org/aptitude/statement-and-assumption/", "https://www.geeksforgeeks.org/aptitude/statement-and-argument-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/statement-and-argument/"),
    ("Logical Reasoning", "Logical Venn Diagram", "https://www.geeksforgeeks.org/aptitude/venn-diagrams-verbal-reasoning-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/venn-diagrams-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/logical-venn-diagrams/"),
    # Verbal Ability (22)
    ("Verbal", "Spotting Errors", "https://www.geeksforgeeks.org/english/tricks-to-solve-spotting-errors/", "https://www.geeksforgeeks.org/aptitude/spotting-errors-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/spotting-errors/"),
    ("Verbal", "Synonyms", "https://www.geeksforgeeks.org/aptitude/synonyms/", "https://www.geeksforgeeks.org/aptitude/synonyms-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/synonyms/"),
    ("Verbal", "Antonyms", "https://www.geeksforgeeks.org/aptitude/antonyms/", "https://www.geeksforgeeks.org/aptitude/antonyms-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/antonyms/"),
    ("Verbal", "Selecting Words", "https://www.geeksforgeeks.org/aptitude/selecting-words/", "https://www.geeksforgeeks.org/aptitude/selecting-words-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/selecting-words/"),
    ("Verbal", "Spellings", "https://www.geeksforgeeks.org/aptitude/spellings/", "https://www.geeksforgeeks.org/ssc-banking/practice-set-on-spelling-test/", "https://www.geeksforgeeks.org/quizzes/spellings/"),
    ("Verbal", "Sentence Formation", "https://www.geeksforgeeks.org/english/verbal-ability-sentence-formation/", "https://www.geeksforgeeks.org/aptitude/sentence-formation-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/sentence-formation/"),
    ("Verbal", "Ordering of Words", "https://www.geeksforgeeks.org/aptitude/ordering-of-words/", "https://www.geeksforgeeks.org/aptitude/ordering-of-words-solved-question-and-answer/", "https://www.geeksforgeeks.org/quizzes/ordering-of-words/"),
    ("Verbal", "Sentence Correction", "https://www.geeksforgeeks.org/aptitude/sentence-correction-verbal-ability/", "https://www.geeksforgeeks.org/aptitude/sentence-correction-solved-question-and-answer/", "https://www.geeksforgeeks.org/quizzes/sentence-correction/"),
    ("Verbal", "Sentence Improvement", "https://www.geeksforgeeks.org/aptitude/sentence-improvement/", "https://www.geeksforgeeks.org/aptitude/sentence-improvement-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/sentence-improvement/"),
    ("Verbal", "Completing Statements", "https://www.geeksforgeeks.org/english/sentence-completion-with-examples/", "https://www.geeksforgeeks.org/aptitude/sentence-completion-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/completing-statement/"),
    ("Verbal", "Para Jumbles", "https://www.geeksforgeeks.org/aptitude/para-jumbles-verbal-ability-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/para-jumbles-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/para-jumbles-1/"),
    ("Verbal", "Paragraph Formation", "https://www.geeksforgeeks.org/aptitude/paragraphs-formation/", "https://www.geeksforgeeks.org/aptitude/paragraph-formation-with-examples/", "https://www.geeksforgeeks.org/quizzes/paragraph-formation/"),
    ("Verbal", "Cloze Test", "https://www.geeksforgeeks.org/aptitude/cloze-test-verbal-ability-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/cloze-test-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/cloze-test/"),
    ("Verbal", "Comprehension", "https://www.geeksforgeeks.org/english/reading-comprehension-questions/", "https://www.geeksforgeeks.org/aptitude/reading-comprehension-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/comprehension/"),
    ("Verbal", "One Word Substitutes", "https://www.geeksforgeeks.org/aptitude/one-word-substitutes-verbal-ability-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/one-word-substitutes-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/one-word-substitution-1/"),
    ("Verbal", "Idioms and Phrases", "https://www.geeksforgeeks.org/english/30-most-common-idioms-and-phrases/", "https://www.geeksforgeeks.org/aptitude/idioms-and-phrases-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/idioms-and-phrases/"),
    ("Verbal", "Change of Voice", "https://www.geeksforgeeks.org/english/change-of-voice-verbal-ability-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/change-of-voice-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/change-of-voice/"),
    ("Verbal", "Change of Speech", "https://www.geeksforgeeks.org/aptitude/change-of-speech-verbal-ability-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/change-of-speech-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/change-of-speech/"),
    ("Verbal", "Verbal Analogies", "https://www.geeksforgeeks.org/aptitude/verbal-analogies-types-with-examples/", "https://www.geeksforgeeks.org/aptitude/verbal-analogies-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/verbal-analogy/"),
    ("Verbal", "Articles", "https://www.geeksforgeeks.org/ssc-banking/definite-and-indefinite-articles/", "https://www.geeksforgeeks.org/aptitude/article-solved-questions-and-answer/", "https://www.geeksforgeeks.org/quizzes/articles/"),
    ("Verbal", "Preposition", "https://www.geeksforgeeks.org/aptitude/preposition-verbal-ability-questions-and-answers/", "https://www.geeksforgeeks.org/aptitude/preposition-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/preposition/"),
    ("Verbal", "Adjectives", "https://www.geeksforgeeks.org/aptitude/adjective/", "https://www.geeksforgeeks.org/aptitude/adjective-solved-questions-and-answers/", "https://www.geeksforgeeks.org/quizzes/adjective-quiz-test-your-knowledge/"),
]


def html_to_text(fragment: str) -> str:
    if not fragment:
        return ""
    s = re.sub(r"<script[^>]*>.*?</script>", "", fragment, flags=re.S | re.I)
    s = re.sub(r"<style[^>]*>.*?</style>", "", s, flags=re.S | re.I)
    s = re.sub(r"<br\s*/?>", "\n", s, flags=re.I)
    s = re.sub(r"<h([1-6])[^>]*>(.*?)</h\1>", lambda m: f"\n\n{'#' * min(6, int(m.group(1)) + 2)} {re.sub(r'<[^>]+>', '', m.group(2)).strip()}\n", s, flags=re.S | re.I)
    s = re.sub(r"<li[^>]*>", "\n- ", s, flags=re.I)
    s = re.sub(r"</(?:p|div|li|tr|blockquote|pre|table)>", "\n", s, flags=re.I)
    s = re.sub(r"<(?:td|th)[^>]*>", " | ", s, flags=re.I)
    s = re.sub(r"<[^>]+>", "", s)
    s = html_lib.unescape(s)
    lines = [re.sub(r"[ \t\r\xa0]+", " ", ln).strip() for ln in s.splitlines()]
    out = []
    prev_blank = False
    for ln in lines:
        if not ln:
            if not prev_blank and out:
                out.append("")
            prev_blank = True
        else:
            out.append(ln)
            prev_blank = False
    return "\n".join(out).strip()


def fetch_url(url: str, timeout: int = 25) -> str:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def extract_next_data(page_html: str) -> dict | None:
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', page_html, re.S)
    if not m:
        return None
    return json.loads(m.group(1))


def fetch_article(kind: str, section: str, topic: str, url: str) -> dict:
    try:
        page_html = fetch_url(url)
        nd = extract_next_data(page_html)
        content_html = ""
        title = topic
        if nd:
            post = nd.get("props", {}).get("pageProps", {}).get("postDataFromWriteApi") or {}
            content_html = post.get("post_content") or ""
            title = post.get("post_title") or topic
        if not content_html:
            # Fallback to title + stripped body
            t = re.search(r"<title[^>]*>(.*?)</title>", page_html, re.S)
            if t:
                title = html_lib.unescape(t.group(1).strip())
            return {"kind": kind, "section": section, "topic": topic, "url": url, "status": "empty", "title": title, "text": "", "chars": 0}
        text = html_to_text(content_html)
        imgs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content_html, re.I)
        return {
            "kind": kind, "section": section, "topic": topic, "url": url,
            "status": "ok", "title": html_lib.unescape(title),
            "text": text, "chars": len(text), "images_count": len(imgs),
        }
    except urllib.error.HTTPError as e:
        return {"kind": kind, "section": section, "topic": topic, "url": url, "status": f"http_{e.code}", "title": topic, "text": "", "chars": 0}
    except Exception as e:
        return {"kind": kind, "section": section, "topic": topic, "url": url, "status": f"error: {e}", "title": topic, "text": "", "chars": 0}


def fetch_quiz(section: str, topic: str, url: str) -> dict:
    questions = []
    seen_ids = set()
    try:
        page_html = fetch_url(url)
        nd = extract_next_data(page_html)
        if not nd:
            return {"kind": "quiz", "section": section, "topic": topic, "url": url, "status": "no_next_data", "questions": []}
        pp = nd.get("props", {}).get("pageProps", {})
        qdata = pp.get("quizData") or {}
        if not qdata:
            return {"kind": "quiz", "section": section, "topic": topic, "url": url, "status": "empty", "questions": []}

        def ingest(results):
            for r in results or []:
                qid = r.get("id")
                if qid in seen_ids:
                    continue
                seen_ids.add(qid)
                ans_list = sorted(r.get("answers") or [], key=lambda a: a.get("sort_order", 0))
                opts = []
                correct_letters = []
                for idx, a in enumerate(ans_list):
                    letter = chr(ord("A") + idx) if idx < 26 else str(idx + 1)
                    opts.append({"letter": letter, "text": html_to_text(a.get("answer") or ""), "correct": bool(a.get("correct"))})
                    if a.get("correct"):
                        correct_letters.append(letter)
                q_html = r.get("question") or ""
                imgs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', q_html, re.I)
                questions.append({
                    "id": qid,
                    "section": section,
                    "topic": topic,
                    "source_url": url,
                    "title": r.get("title") or "",
                    "question": html_to_text(q_html),
                    "options": opts,
                    "correct_answer": ",".join(correct_letters),
                    "explanation": html_to_text(r.get("explanation") or ""),
                    "images": imgs,
                    "is_subjective": bool(r.get("is_subjective_quiz")),
                })

        ingest(qdata.get("results"))
        next_url = qdata.get("next")
        pages_fetched = 1
        while next_url and pages_fetched < 25:
            pages_fetched += 1
            try:
                raw_json = fetch_url(next_url)
                j = json.loads(raw_json)
                ingest(j.get("results"))
                next_url = j.get("next")
            except Exception:
                break

        return {
            "kind": "quiz", "section": section, "topic": topic, "url": url,
            "status": "ok", "reported_count": qdata.get("count"),
            "pages_fetched": pages_fetched, "questions": questions,
        }
    except urllib.error.HTTPError as e:
        return {"kind": "quiz", "section": section, "topic": topic, "url": url, "status": f"http_{e.code}", "questions": []}
    except Exception as e:
        return {"kind": "quiz", "section": section, "topic": topic, "url": url, "status": f"error: {e}", "questions": []}


def main():
    t0 = time.time()
    tasks = []
    seen_urls = set()
    for section, topic, concept_url, solved_url, quiz_url in TOPICS:
        for kind, u in (("concept", concept_url), ("solved", solved_url), ("quiz", quiz_url)):
            if u in seen_urls:
                continue
            seen_urls.add(u)
            tasks.append((kind, section, topic, u))

    print(f"Total unique URLs to fetch: {len(tasks)} (from {len(TOPICS)} topics)")

    concepts = []
    solved = []
    quizzes = []
    failed = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:
        futs = {}
        for kind, section, topic, u in tasks:
            if kind == "quiz":
                futs[ex.submit(fetch_quiz, section, topic, u)] = (kind, topic, u)
            else:
                futs[ex.submit(fetch_article, kind, section, topic, u)] = (kind, topic, u)

        done = 0
        for fut in concurrent.futures.as_completed(futs):
            done += 1
            kind, topic, u = futs[fut]
            res = fut.result()
            st = res["status"]
            if st != "ok":
                failed.append({"kind": kind, "topic": topic, "url": u, "status": st})
            if kind == "concept":
                concepts.append(res)
            elif kind == "solved":
                solved.append(res)
            else:
                quizzes.append(res)
            if done % 25 == 0 or done == len(tasks):
                q_total = sum(len(q["questions"]) for q in quizzes)
                print(f"  Progress: {done}/{len(tasks)} URLs | quizzes so far: {q_total} Qs | failed: {len(failed)}")

    # Flatten unique quiz questions by id
    all_quiz_qs = []
    seen_qids = set()
    for qres in quizzes:
        for q in qres["questions"]:
            if q["id"] in seen_qids:
                continue
            seen_qids.add(q["id"])
            all_quiz_qs.append(q)

    # Save quizzes JSON
    q_with_ans = sum(1 for q in all_quiz_qs if q["correct_answer"])
    q_with_exp = sum(1 for q in all_quiz_qs if q["explanation"])
    q_with_imgs = sum(1 for q in all_quiz_qs if q["images"])
    quiz_json_path = OUT_DIR / "gfg-quizzes.json"
    quiz_json_path.write_text(
        json.dumps(
            {
                "total_unique_questions": len(all_quiz_qs),
                "with_answer": q_with_ans,
                "with_explanation": q_with_exp,
                "with_images": q_with_imgs,
                "questions": all_quiz_qs,
            },
            indent=2,
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )

    # Save quizzes MD
    q_md = [
        "# GeeksforGeeks Aptitude Quizzes (Raw Dump)",
        "",
        f"- Unique quiz MCQs: **{len(all_quiz_qs)}**",
        f"- With answer key: {q_with_ans}",
        f"- With explanation: {q_with_exp}",
        f"- Containing image URLs: {q_with_imgs}",
        "",
    ]
    for i, q in enumerate(all_quiz_qs, start=1):
        q_md.append(f"## Q{i} [{q['section']} / {q['topic']}] (id:{q['id']})")
        q_md.append(q["question"])
        if q["images"]:
            for im in q["images"]:
                q_md.append(f"- Image: {im}")
        q_md.append("")
        for o in q["options"]:
            q_md.append(f"- **{o['letter']}.** {o['text']}")
        q_md.append(f"\n**Answer:** {q['correct_answer']}")
        if q["explanation"]:
            q_md.append(f"\n**Explanation:** {q['explanation']}")
        q_md.append("\n---\n")
    (OUT_DIR / "gfg-quizzes.md").write_text("\n".join(q_md), encoding="utf-8")

    # Save solved articles MD
    s_ok = [x for x in solved if x["status"] == "ok"]
    s_md = ["# GeeksforGeeks Solved Questions Pages (Raw Dump)\n", f"- Pages extracted: **{len(s_ok)} / {len(solved)}**\n"]
    for x in sorted(s_ok, key=lambda r: (r["section"], r["topic"])):
        s_md.append(f"\n\n<!-- === [{x['section']}] {x['topic']} | {x['url']} === -->\n")
        s_md.append(f"## [{x['section']}] {x['topic']} — {x['title']}\n")
        s_md.append(x["text"])
    (OUT_DIR / "gfg-solved-articles.md").write_text("\n".join(s_md) + "\n", encoding="utf-8")

    # Save concept guides MD
    c_ok = [x for x in concepts if x["status"] == "ok"]
    c_md = ["# GeeksforGeeks Concept & Formula Guides (Raw Dump)\n", f"- Pages extracted: **{len(c_ok)} / {len(concepts)}**\n"]
    for x in sorted(c_ok, key=lambda r: (r["section"], r["topic"])):
        c_md.append(f"\n\n<!-- === [{x['section']}] {x['topic']} | {x['url']} === -->\n")
        c_md.append(f"## [{x['section']}] {x['topic']} — {x['title']}\n")
        c_md.append(x["text"])
    (OUT_DIR / "gfg-concept-guides.md").write_text("\n".join(c_md) + "\n", encoding="utf-8")

    # Manifest
    manifest = {
        "topics_count": len(TOPICS),
        "unique_urls_fetched": len(tasks),
        "concepts_ok": len(c_ok),
        "concepts_chars": sum(x["chars"] for x in c_ok),
        "solved_ok": len(s_ok),
        "solved_chars": sum(x["chars"] for x in s_ok),
        "quizzes_ok": sum(1 for q in quizzes if q["status"] == "ok"),
        "quiz_unique_questions": len(all_quiz_qs),
        "quiz_with_answer": q_with_ans,
        "quiz_with_explanation": q_with_exp,
        "quiz_with_images": q_with_imgs,
        "failed_urls": failed,
        "elapsed_seconds": round(time.time() - t0, 2),
    }
    (OUT_DIR / "gfg-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    print("\n=== DONE ===")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()

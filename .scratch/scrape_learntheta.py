import html as html_lib
import json
import re
import time
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

BASE_URL = "https://www.learntheta.com/aptitude-questions/"
OUT_DIR = Path(r"d:\MRAPPS\DailyReasoning\.scratch\unfiltered-data")
OUT_JSON = OUT_DIR / "10-learntheta-1319-questions.json"
OUT_MD = OUT_DIR / "10-learntheta-1319-questions.md"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    )
}


def clean_html_text(fragment: str) -> str:
    # Convert line-break / block tags to newlines first
    s = re.sub(r"<br\s*/?>", "\n", fragment, flags=re.I)
    s = re.sub(r"</(?:p|div|li|tr|h[1-6])>", "\n", s, flags=re.I)
    s = re.sub(r"<(?:td|th)[^>]*>", " | ", s, flags=re.I)
    s = re.sub(r"<[^>]+>", "", s)
    s = html_lib.unescape(s)
    # Normalize whitespace per line without collapsing paragraphs
    lines = [re.sub(r"[ \t\r]+", " ", ln).strip() for ln in s.splitlines()]
    # Remove consecutive blank lines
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


def fetch_page(page_num: int) -> str:
    url = BASE_URL if page_num == 1 else f"{BASE_URL}?questions_page={page_num}"
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="replace")


def parse_questions(page_html: str, page_num: int) -> tuple[list[dict], int | None]:
    total = None
    m_total = re.search(r"Showing\s+\d+\s+of\s+([\d,]+)\s+questions", page_html, re.I)
    if m_total:
        total = int(m_total.group(1).replace(",", ""))

    articles = re.findall(
        r'<article\b([^>]*class=["\'][^"\']*geqp-question[^"\']*["\'][^>]*)>(.*?)</article>',
        page_html,
        re.S | re.I,
    )
    items = []
    for attrs, body in articles:
        m_seq = re.search(r'data-sequence=["\']([^"\']*)["\']', attrs)
        m_ans = re.search(r'data-correct-answer=["\']([^"\']*)["\']', attrs)
        m_topic = re.search(r'data-topic=["\']([^"\']*)["\']', attrs)
        m_cat = re.search(r'data-category=["\']([^"\']*)["\']', attrs)
        m_qnum = re.search(
            r'<div[^>]*class=["\'][^"\']*geqp-question-number[^"\']*["\'][^>]*>(.*?)</div>',
            body,
            re.S | re.I,
        )
        m_qtxt = re.search(
            r'<div[^>]*class=["\'][^"\']*geqp-question-text[^"\']*["\'][^>]*>(.*?)</div>\s*<div[^>]*class=["\'][^"\']*geqp-options',
            body,
            re.S | re.I,
        )
        if not m_qtxt:
            m_qtxt = re.search(
                r'<div[^>]*class=["\'][^"\']*geqp-question-text[^"\']*["\'][^>]*>(.*?)</div>',
                body,
                re.S | re.I,
            )

        options = {}
        for opt_attrs, opt_text_html in re.findall(
            r'<button\b([^>]*class=["\'][^"\']*geqp-option[^"\']*["\'][^>]*)>.*?<span[^>]*class=["\'][^"\']*geqp-option-text[^"\']*["\'][^>]*>(.*?)</span>.*?</button>',
            body,
            re.S | re.I,
        ):
            m_key = re.search(r'data-option=["\']([^"\']+)["\']', opt_attrs)
            if m_key:
                options[m_key.group(1).strip()] = clean_html_text(opt_text_html)

        m_exp = re.search(
            r'<div[^>]*class=["\'][^"\']*geqp-explanation-content[^"\']*["\'][^>]*>(.*?)</div>\s*</details>',
            body,
            re.S | re.I,
        )
        if not m_exp:
            m_exp = re.search(
                r'<div[^>]*class=["\'][^"\']*geqp-explanation-content[^"\']*["\'][^>]*>(.*?)</div>',
                body,
                re.S | re.I,
            )

        exp_text = clean_html_text(m_exp.group(1)) if m_exp else ""
        exp_text = re.sub(r"^Explanation:\s*", "", exp_text, flags=re.I).strip()

        q_imgs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', body, re.I)

        items.append({
            "page": page_num,
            "sequence": m_seq.group(1) if m_seq else "",
            "label": clean_html_text(m_qnum.group(1)) if m_qnum else "",
            "topic": html_lib.unescape(m_topic.group(1)) if m_topic else "",
            "category": html_lib.unescape(m_cat.group(1)) if m_cat else "",
            "question": clean_html_text(m_qtxt.group(1)) if m_qtxt else "",
            "options": options,
            "correct_answer": (m_ans.group(1).strip() if m_ans else ""),
            "explanation": exp_text,
            "images": q_imgs,
        })
    return items, total


def main():
    all_items = []
    seen_keys = set()
    page = 1
    expected_total = None
    max_pages = 25

    while page <= max_pages:
        print(f"Fetching page {page}...")
        page_html = fetch_page(page)
        items, total = parse_questions(page_html, page)
        if total is not None and expected_total is None:
            expected_total = total
            max_pages = min(30, (expected_total + 99) // 100 + 2)
            print(f"Site reports total questions: {expected_total} (will fetch up to ~{(expected_total + 99) // 100} pages)")

        if not items:
            print(f"  No questions on page {page}, stopping.")
            break

        new_count = 0
        for it in items:
            key = (it["sequence"], it["question"][:120])
            if key in seen_keys:
                continue
            seen_keys.add(key)
            all_items.append(it)
            new_count += 1

        print(f"  Found {len(items)} articles ({new_count} new). Cumulative unique: {len(all_items)}")
        if new_count == 0:
            print("  No new unique questions on this page, stopping.")
            break
        if expected_total and len(all_items) >= expected_total:
            print("  Reached expected total, stopping.")
            break

        page += 1
        time.sleep(0.6)

    # Stats
    with_ans = sum(1 for x in all_items if x["correct_answer"])
    with_exp = sum(1 for x in all_items if x["explanation"])
    with_opts = sum(1 for x in all_items if len(x["options"]) >= 4)
    with_imgs = sum(1 for x in all_items if x["images"])

    payload = {
        "source": BASE_URL,
        "expected_total": expected_total,
        "extracted_count": len(all_items),
        "with_4plus_options": with_opts,
        "with_answer": with_ans,
        "with_explanation": with_exp,
        "with_images": with_imgs,
        "questions": all_items,
    }
    OUT_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")

    # Write clean readable Markdown
    md = [
        "# LearnTheta Aptitude Questions (Complete Raw Dump)",
        "",
        f"- Source: {BASE_URL}",
        f"- Site reported total: {expected_total}",
        f"- Unique questions extracted: **{len(all_items)}**",
        f"- With 4+ options: {with_opts}",
        f"- With answer key: {with_ans}",
        f"- With explanation: {with_exp}",
        f"- Containing image URLs: {with_imgs}",
        f"- Structured JSON copy: `{OUT_JSON.name}`",
        "",
    ]
    for idx, q in enumerate(all_items, start=1):
        meta_parts = [f"page {q['page']}"]
        if q["sequence"]:
            meta_parts.append(f"seq {q['sequence']}")
        if q["topic"]:
            meta_parts.append(q["topic"])
        md.append(f"## Q{idx} ({', '.join(meta_parts)})")
        md.append(q["question"])
        if q["images"]:
            md.append("")
            for img in q["images"]:
                md.append(f"- Image: {img}")
        md.append("")
        for k in ("A", "B", "C", "D", "E"):
            if k in q["options"]:
                md.append(f"- **{k}.** {q['options'][k]}")
        md.append(f"\n**Answer:** {q['correct_answer']}")
        if q["explanation"]:
            md.append(f"\n**Explanation:** {q['explanation']}")
        md.append("\n---\n")

    OUT_MD.write_text("\n".join(md), encoding="utf-8")
    print(f"\nDONE!")
    print(f"JSON: {OUT_JSON} ({OUT_JSON.stat().st_size:,} bytes)")
    print(f"MD:   {OUT_MD} ({OUT_MD.stat().st_size:,} bytes)")
    print(f"Unique={len(all_items)}, 4+opts={with_opts}, ans={with_ans}, exp={with_exp}, imgs={with_imgs}")


if __name__ == "__main__":
    main()

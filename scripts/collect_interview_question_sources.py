#!/usr/bin/env python3
"""Create a review report from recent Google News RSS results."""

from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path
import json
import re
import sys
from urllib.error import URLError
from urllib.parse import urlencode, urlparse
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET


TOPICS = ("Java", "Spring", "Python", "Angular", "React", "Android", "AWS", "Linux", "Struts")
TOPIC_KEYS = {"Java": "java", "Spring": "spring", "Python": "python", "Angular": "angular", "React": "react", "Android": "android", "AWS": "aws", "Linux": "linux", "Struts": "struts"}
WINDOW_DAYS = 30
MAX_RESULTS_PER_TOPIC = 8
TIMEOUT_SECONDS = 20
OUTPUT_PATH = Path("output/interview-question-sources.md")
ARTICLES_PATH = Path("data/interview-articles.js")


def _clean(value):
    return re.sub(r"\s+", " ", value or "").strip()


def _plain_text(value):
    return _clean(re.sub(r"<[^>]*>", " ", unescape(value or "")))


def _markdown_text(value):
    return (
        _clean(value)
        .replace("\\", "\\\\")
        .replace("|", "\\|")
        .replace("[", "\\[")
        .replace("]", "\\]")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def _published_at(value):
    if not value:
        return None
    try:
        parsed = parsedate_to_datetime(value)
    except (TypeError, ValueError, OverflowError):
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def _https_url(value):
    url = _clean(value)
    parsed = urlparse(url)
    return url if parsed.scheme == "https" and parsed.netloc else None


def _is_relevant(topic, title, description):
    text = _plain_text(f"{title} {description}").casefold()
    topic_pattern = re.escape(topic.casefold())
    has_topic = re.search(rf"(?<!\w){topic_pattern}(?!\w)", text) is not None
    return has_topic and "interview" in text and re.search(r"\bquestions?\b", text) is not None


def parse_feed(xml_text, topic, now=None):
    """Extract recent, safe article links from one Google News RSS response."""
    now = now or datetime.now(timezone.utc)
    if now.tzinfo is None:
        now = now.replace(tzinfo=timezone.utc)
    cutoff = now.astimezone(timezone.utc) - timedelta(days=WINDOW_DAYS)
    root = ET.fromstring(xml_text)
    found = []
    seen = set()

    for item in root.findall("./channel/item"):
        title = _clean(item.findtext("title"))
        description = item.findtext("description") or ""
        url = _https_url(item.findtext("link"))
        if not title or not url or url in seen or not _is_relevant(topic, title, description):
            continue
        published = _published_at(item.findtext("pubDate"))
        if published and (published < cutoff or published > now + timedelta(days=1)):
            continue
        source = item.find("source")
        source_name = _clean(source.text if source is not None else "")
        if not source_name:
            source_name = urlparse(url).hostname or "Unknown source"
        seen.add(url)
        found.append(
            {
                "topic": topic,
                "title": title,
                "url": url,
                "source": source_name,
                "published": published,
            }
        )
        if len(found) >= MAX_RESULTS_PER_TOPIC:
            break
    return found


def fetch_topic(topic):
    query = f'"{topic} interview questions"'
    params = urlencode({"q": query, "hl": "en", "gl": "IN", "ceid": "IN:en"})
    url = "https://news.google.com/rss/search?" + params
    request = Request(
        url,
        headers={"User-Agent": "TechChronicleInterviewQuestionResearch/1.0"},
    )
    with urlopen(request, timeout=TIMEOUT_SECONDS) as response:
        return parse_feed(response.read(), topic)


def render_report(results, errors, generated_at=None):
    generated_at = generated_at or datetime.now(timezone.utc)
    lines = [
        "# Recent interview-question source report",
        "",
        f"Generated: {generated_at.astimezone(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}",
        "",
        f"Source: Google News RSS. Window: {WINDOW_DAYS} days; maximum {MAX_RESULTS_PER_TOPIC} article links per topic.",
        "",
        "Results must mention the topic, interviews, and questions in the title or snippet. Google News RSS can miss relevant articles or return noisy results. This report contains article links for human review, not verified interview questions; it does not modify the curated question bank.",
        "",
    ]
    total = 0
    for topic in TOPICS:
        items = results.get(topic, [])
        total += len(items)
        lines.extend((f"## {topic}", ""))
        if topic in errors:
            lines.extend((f"Feed error: {_markdown_text(errors[topic])}", ""))
            continue
        if not items:
            lines.extend(("No recent matches found.", ""))
            continue
        for item in items:
            date = item["published"].strftime("%Y-%m-%d") if item["published"] else "date unknown"
            title = _markdown_text(item["title"])
            source = _markdown_text(item["source"])
            lines.append(f"- **{title}** — {source}; {date}. [Open source](<{item['url']}>)")
        lines.append("")
    lines.extend((f"Total recent source links: {total}", ""))
    return "\n".join(lines)


def render_articles(results, errors, generated_at=None):
    """Build the JavaScript snapshot shown on the Interview prep page."""
    generated_at = generated_at or datetime.now(timezone.utc)
    topics = {}
    for topic in TOPICS:
        items = []
        for item in results.get(topic, []):
            published = item.get("published")
            items.append(
                {
                    "title": item["title"],
                    "url": item["url"],
                    "source": item["source"],
                    "published": published.strftime("%Y-%m-%d") if published else None,
                }
            )
        entry = {"name": topic, "items": items}
        if topic in errors:
            entry["error"] = _clean(errors[topic])
        topics[TOPIC_KEYS[topic]] = entry
    payload = {
        "generatedAt": generated_at.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
        "windowDays": WINDOW_DAYS,
        "topics": topics,
    }
    return "window.DATA = window.DATA || {};\nDATA.interviewArticles = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"


def main():
    results = {}
    errors = {}
    for topic in TOPICS:
        try:
            results[topic] = fetch_topic(topic)
        except (ET.ParseError, URLError, TimeoutError, OSError, ValueError) as error:
            errors[topic] = f"{type(error).__name__}: {_clean(str(error))}"

    generated_at = datetime.now(timezone.utc)
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(render_report(results, errors, generated_at), encoding="utf-8")
    total = sum(len(items) for items in results.values())
    print(f"Wrote {OUTPUT_PATH} with {total} recent links.")
    if any(topic in results for topic in TOPICS):
        ARTICLES_PATH.parent.mkdir(parents=True, exist_ok=True)
        ARTICLES_PATH.write_text(render_articles(results, errors, generated_at), encoding="utf-8")
        print(f"Wrote {ARTICLES_PATH} generated at {generated_at.astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')} with {total} links.")
    else:
        print(f"No article feeds succeeded; keeping existing {ARTICLES_PATH}.", file=sys.stderr)
    for topic, error in errors.items():
        print(f"{topic}: {error}", file=sys.stderr)
    return 1 if len(errors) == len(TOPICS) else 0


if __name__ == "__main__":
    raise SystemExit(main())

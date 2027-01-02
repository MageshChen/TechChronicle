#!/usr/bin/env python3
"""Build a fallback snapshot of live interview-question sources.

The interviews page fetches Stack Overflow, GitHub and Hacker News directly
when the browser allows it. Some embedded previews block external requests, so
this script writes data/live-interviews.js as a bundled fallback.
"""

from datetime import datetime, timezone
from html import unescape
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen
import json
import os
import re
import sys


TOPICS = (
    {"key": "java", "name": "Java", "tag": "java"},
    {"key": "spring", "name": "Spring", "tag": "spring-boot"},
    {"key": "python", "name": "Python", "tag": "python"},
    {"key": "angular", "name": "Angular", "tag": "angular"},
    {"key": "react", "name": "React", "tag": "reactjs"},
    {"key": "android", "name": "Android", "tag": "android"},
    {"key": "aws", "name": "AWS", "tag": "amazon-web-services"},
    {"key": "linux", "name": "Linux", "tag": "linux"},
    {"key": "struts", "name": "Struts", "tag": "struts2"},
    {"key": "data", "name": "Data & messaging", "query": "Kafka messaging", "tag": "apache-kafka"},
    {"key": "devops", "name": "DevOps", "tag": "devops"},
    {"key": "secwatch", "name": "Security", "query": "security", "tag": "security"},
    {"key": "iac", "name": "Terraform & IaC", "query": "Terraform", "tag": "terraform"},
    {"key": "cicd", "name": "CI/CD", "query": "CI CD", "tag": "cicd"},
    {"key": "jpa", "name": "JPA", "tag": "jpa"},
    {"key": "docker-practice", "name": "Docker", "tag": "docker"},
    {"key": "kubernetes-practice", "name": "Kubernetes", "tag": "kubernetes"},
    {"key": "kafka-practice", "name": "Kafka", "tag": "apache-kafka"},
    {"key": "redis-practice", "name": "Redis", "tag": "redis"},
    {"key": "sql-practice", "name": "SQL", "tag": "sql"},
    {"key": "mongodb-practice", "name": "MongoDB", "tag": "mongodb"},
    {"key": "jenkins-practice", "name": "Jenkins", "tag": "jenkins"},
    {"key": "cloud-practice", "name": "Azure & GCP", "query": "Azure GCP", "tag": "azure"},
    {"key": "github-ai-practice", "name": "GitHub Actions & AI", "query": "GitHub Actions AI", "tag": "github-actions"},
    {"key": "llm-practice", "name": "LLM & RAG", "query": "LLM RAG", "tag": "large-language-model"},
    {"key": "big-o-practice", "name": "Big O", "tag": "big-o"},
    {"key": "resilience4j-practice", "name": "Resilience4j", "tag": "resilience4j"},
)
OUTPUT_PATH = Path("data/live-interviews.js")
TIMEOUT_SECONDS = 20
MAX_SO_ITEMS = 8
MAX_GH_ITEMS = 5
MAX_HN_ITEMS = 5
MAX_DESCRIPTION_CHARS = 240
MAX_SOURCE_DESCRIPTION_CHARS = 1200


def _clean(value):
    return re.sub(r"\s+", " ", value or "").strip()


def _iso(timestamp):
    if not timestamp:
        return None
    if isinstance(timestamp, (int, float)):
        return datetime.fromtimestamp(timestamp, tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    return _clean(str(timestamp))


def _get_json(url, headers=None):
    request = Request(url, headers={"User-Agent": "TechChronicleLiveInterviews/1.0", **(headers or {})})
    with urlopen(request, timeout=TIMEOUT_SECONDS) as response:
        return json.loads(response.read().decode("utf-8"))


def _topic_matches(text, topic):
    lowered = _clean(text).lower()
    terms = [topic["name"].lower(), topic["tag"].lower(), *topic.get("query", "").lower().split()]
    if topic["key"] == "spring":
        terms.append("spring")
    return any(re.search(r"(^|[^a-z0-9])" + re.escape(term) + r"($|[^a-z0-9])", lowered) for term in terms if term)


def fetch_stack_overflow(topic):
    params = urlencode(
        {
            "order": "desc",
            "sort": "creation",
            "title": "interview",
            "tagged": topic["tag"],
            "site": "stackoverflow",
            "pagesize": str(MAX_SO_ITEMS),
        }
    )
    data = _get_json("https://api.stackexchange.com/2.3/search/advanced?" + params)
    items = []
    for item in data.get("items", [])[:MAX_SO_ITEMS]:
        url = _clean(item.get("link"))
        if not url.startswith("https://"):
            continue
        meta = [
            f"{item.get('score', 0)} votes",
            f"{item.get('answer_count', 0)} answers",
            ", ".join((item.get("tags") or [])[:3]),
        ]
        items.append(
            {
                "title": unescape(_clean(item.get("title"))),
                "url": url,
                "date": _iso(item.get("creation_date")),
                "meta": " · ".join(part for part in meta if part),
            }
        )
    return items


def fetch_github(topic):
    query = quote(f"{topic.get('query') or topic['name']} interview in:name,description")
    url = f"https://api.github.com/search/repositories?q={query}&sort=stars&order=desc&per_page=10"
    headers = {"Accept": "application/vnd.github+json"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    data = _get_json(url, headers)
    items = []
    for item in data.get("items", []):
        text = f"{item.get('name', '')} {item.get('description') or ''}"
        if not re.search(r"interview", text, re.IGNORECASE) or not _topic_matches(text, topic):
            continue
        html_url = _clean(item.get("html_url"))
        if not html_url.startswith("https://"):
            continue
        description = _clean(item.get("description"))
        # Extremely long descriptions are usually keyword-stuffed spam; skip them
        # and cap normal descriptions so the snapshot stays small enough to cache.
        if len(description) > MAX_SOURCE_DESCRIPTION_CHARS:
            continue
        if len(description) > MAX_DESCRIPTION_CHARS:
            description = description[: MAX_DESCRIPTION_CHARS - 1].rstrip() + "…"
        items.append(
            {
                "title": _clean(item.get("full_name")),
                "url": html_url,
                "date": _iso(item.get("pushed_at")),
                "meta": f"★ {item.get('stargazers_count', 0)}" + (f" · {description}" if description else ""),
            }
        )
        if len(items) >= MAX_GH_ITEMS:
            break
    return items


def fetch_hacker_news(topic):
    params = urlencode(
        {
            "query": f"{topic.get('query') or topic['name']} interview",
            "tags": "story",
            "hitsPerPage": "30",
        }
    )
    data = _get_json("https://hn.algolia.com/api/v1/search_by_date?" + params)
    items = []
    for hit in data.get("hits", []):
        title = _clean(hit.get("title"))
        if not re.search(r"interview", title, re.IGNORECASE) or re.search(r"interview with\b", title, re.IGNORECASE):
            continue
        if not _topic_matches(title, topic):
            continue
        link = _clean(hit.get("url")) or f"https://news.ycombinator.com/item?id={hit.get('objectID')}"
        if not link.startswith("https://"):
            continue
        items.append(
            {
                "title": title,
                "url": link,
                "date": _iso(hit.get("created_at")),
                "meta": f"{hit.get('points', 0)} points · {hit.get('num_comments', 0)} comments",
            }
        )
        if len(items) >= MAX_HN_ITEMS:
            break
    return items


def build_snapshot():
    topics = {}
    total = 0
    for topic in TOPICS:
        sources = []
        for label, fetcher in (
            ("Stack Overflow questions", fetch_stack_overflow),
            ("GitHub repositories", fetch_github),
            ("Hacker News discussions", fetch_hacker_news),
        ):
            try:
                items = fetcher(topic)
                sources.append({"label": label, "items": items})
                total += len(items)
            except (HTTPError, URLError, TimeoutError, OSError, ValueError, json.JSONDecodeError) as error:
                sources.append({"label": label, "items": [], "error": f"{type(error).__name__}: {_clean(str(error))}"})
        topics[topic["key"]] = {"name": topic["name"], "sources": sources}
    return {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
        "topics": topics,
    }, total


def main():
    snapshot, total = build_snapshot()
    if total == 0:
        print("No live interview items were fetched; keeping the existing snapshot.", file=sys.stderr)
        return 1
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(snapshot, ensure_ascii=False, separators=(",", ":"))
    OUTPUT_PATH.write_text("window.DATA = window.DATA || {};\nDATA.liveInterviews = " + payload + ";\n", encoding="utf-8")
    print(f"Wrote {OUTPUT_PATH} generated at {snapshot['generatedAt']} with {total} items.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

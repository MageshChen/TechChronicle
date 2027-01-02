import json
import unittest
from datetime import datetime, timezone

from scripts.collect_interview_question_sources import parse_feed, render_articles, render_report


class InterviewQuestionSourceTests(unittest.TestCase):
    def test_parse_feed_keeps_recent_https_links_and_deduplicates(self):
        feed = """\
        <rss><channel>
          <item>
            <title>Java interview questions for 2027</title>
            <link>https://news.google.com/rss/articles/one</link>
            <pubDate>Fri, 01 Jan 2027 12:00:00 GMT</pubDate>
            <source>Example Daily</source>
          </item>
          <item>
            <title>Java interview questions duplicated</title>
            <link>https://news.google.com/rss/articles/one</link>
            <pubDate>Fri, 01 Jan 2027 12:00:00 GMT</pubDate>
          </item>
          <item>
            <title>Java interview questions old article</title>
            <link>https://example.com/old</link>
            <pubDate>Mon, 01 Jun 2026 12:00:00 GMT</pubDate>
          </item>
          <item>
            <title>Java interview questions insecure link</title>
            <link>http://example.com/insecure</link>
            <pubDate>Fri, 01 Jan 2027 12:00:00 GMT</pubDate>
          </item>
          <item>
            <title>React interview questions</title>
            <link>https://example.com/unrelated</link>
            <description>React frontend topics.</description>
            <pubDate>Fri, 01 Jan 2027 12:00:00 GMT</pubDate>
          </item>
          <item>
            <title>JavaScript interview questions</title>
            <link>https://example.com/javascript</link>
            <pubDate>Fri, 01 Jan 2027 12:00:00 GMT</pubDate>
          </item>
        </channel></rss>
        """
        now = datetime(2027, 1, 2, tzinfo=timezone.utc)

        results = parse_feed(feed, "Java", now=now)

        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["topic"], "Java")
        self.assertEqual(results[0]["source"], "Example Daily")
        self.assertEqual(results[0]["url"], "https://news.google.com/rss/articles/one")

    def test_report_states_that_links_are_not_verified_question_content(self):
        report = render_report({}, {}, datetime(2027, 1, 2, tzinfo=timezone.utc))

        self.assertIn("not verified interview questions", report)
        self.assertIn("does not modify the curated question bank", report)
        self.assertIn("return noisy results", report)
        self.assertIn("No recent matches found.", report)

    def test_articles_snapshot_is_valid_javascript_data(self):
        results = {
            "Java": [
                {
                    "topic": "Java",
                    "title": "Java interview questions for 2027",
                    "url": "https://example.com/java",
                    "source": "Example Daily",
                    "published": datetime(2027, 1, 1, 12, 0, tzinfo=timezone.utc),
                }
            ]
        }
        errors = {"Spring": "URLError: offline"}

        script = render_articles(results, errors, datetime(2027, 1, 2, tzinfo=timezone.utc))
        prefix = "window.DATA = window.DATA || {};\nDATA.interviewArticles = "
        self.assertTrue(script.startswith(prefix))
        payload = json.loads(script[len(prefix) :].rstrip().removesuffix(";"))
        self.assertEqual(payload["windowDays"], 180)
        self.assertEqual(payload["topics"]["java"]["items"][0]["published"], "2027-01-01")
        self.assertEqual(payload["topics"]["react"]["items"], [])
        self.assertEqual(payload["topics"]["spring"]["error"], "URLError: offline")

    def test_common_word_topics_require_technology_context(self):
        feed = """\
        <rss><channel>
          <item>
            <title>In the spring of 2027, there will be one question for Russia</title>
            <link>https://example.com/season</link>
            <description>An interview about politics.</description>
            <pubDate>Fri, 25 Dec 2026 12:00:00 GMT</pubDate>
          </item>
          <item>
            <title>Top Spring Boot interview questions for 2027</title>
            <link>https://example.com/spring-boot</link>
            <description>Java microservice interview questions.</description>
            <pubDate>Fri, 25 Dec 2026 12:00:00 GMT</pubDate>
          </item>
          <item>
            <title>Musicians React to Bad Interview Questions</title>
            <link>https://example.com/react-music</link>
            <pubDate>Fri, 25 Dec 2026 12:00:00 GMT</pubDate>
          </item>
          <item>
            <title>ReactJS interview questions and answers</title>
            <link>https://example.com/reactjs</link>
            <description>JavaScript frontend component interview questions.</description>
            <pubDate>Fri, 25 Dec 2026 12:00:00 GMT</pubDate>
          </item>
        </channel></rss>
        """
        now = datetime(2027, 1, 2, tzinfo=timezone.utc)

        self.assertEqual([item["url"] for item in parse_feed(feed, "Spring", now=now)], ["https://example.com/spring-boot"])
        self.assertEqual([item["url"] for item in parse_feed(feed, "React", now=now)], ["https://example.com/reactjs"])


if __name__ == "__main__":
    unittest.main()

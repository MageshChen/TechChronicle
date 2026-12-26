window.DATA = window.DATA || {};
DATA["mysql"] = {
  "name": "MySQL",
  "releases": [
    {
      "version": "5.6",
      "date": "unknown",
      "releaseMonth": "2013-02",
      "lts": false,
      "changes": [
        {
          "title": "Full-text search",
          "notes": "InnoDB gained support for full-text indexes.",
          "code": "",
          "type": "added",
          "topics": [
            "Full-text search"
          ]
        },
        {
          "title": "Fractional seconds",
          "notes": "TIME, DATETIME and TIMESTAMP support fractional-second precision.",
          "code": "CREATE TABLE events (created_at DATETIME(6));",
          "type": "added",
          "topics": [
            "Fractional seconds"
          ]
        }
      ],
      "sources": [
        "https://dev.mysql.com/doc/relnotes/mysql/5.6/en/"
      ],
      "versionOrder": 1
    },
    {
      "version": "5.7",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2015-10",
      "lts": false,
      "changes": [
        {
          "title": "JSON type",
          "notes": "The native JSON type validates JSON documents and stores them in a binary format.",
          "code": "",
          "type": "added",
          "topics": [
            "JSON type"
          ]
        }
      ],
      "sources": [
        "https://dev.mysql.com/doc/relnotes/mysql/5.7/en/"
      ]
    },
    {
      "version": "8.0",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2018-04",
      "lts": false,
      "changes": [
        {
          "title": "Window functions",
          "notes": "Window functions calculate values across related rows without grouping them into one row.",
          "code": "SELECT n, ROW_NUMBER() OVER (ORDER BY n) FROM numbers;",
          "type": "added",
          "topics": [
            "Window functions"
          ]
        },
        {
          "title": "Common table expressions",
          "notes": "WITH introduces named query results for a statement.",
          "code": "WITH totals AS (SELECT 1 AS n) SELECT n FROM totals;",
          "type": "added",
          "topics": [
            "Common table expressions"
          ]
        }
      ],
      "sources": [
        "https://dev.mysql.com/doc/refman/8.0/en/mysql-nutshell.html"
      ]
    },
    {
      "version": "8.4",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "2024-04",
      "lts": false,
      "changes": [
        {
          "title": "LTS series",
          "notes": "MySQL 8.4 begins an LTS series. Review the release notes for changed defaults and removed features.",
          "code": "",
          "type": "changed",
          "topics": [
            "LTS series"
          ]
        }
      ],
      "sources": [
        "https://dev.mysql.com/doc/refman/8.4/en/mysql-nutshell.html"
      ]
    }
  ]
};

window.DATA = window.DATA || {};
DATA["mongodb"] = {
  "name": "MongoDB",
  "releases": [
    {
      "version": "4.4",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2020-07",
      "lts": false,
      "changes": [
        {
          "title": "Aggregation updates",
          "notes": "The aggregation pipeline gained $unionWith to combine results from two collections.",
          "code": "",
          "type": "added",
          "topics": [
            "Aggregation updates"
          ]
        }
      ],
      "sources": [
        "https://www.mongodb.com/docs/v4.4/release-notes/4.4/"
      ]
    },
    {
      "version": "6.0",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2022-07",
      "lts": false,
      "changes": [
        {
          "title": "Time series",
          "notes": "Time-series collections gained query and storage improvements.",
          "code": "",
          "type": "changed",
          "topics": [
            "Time series"
          ]
        }
      ],
      "sources": [
        "https://www.mongodb.com/docs/v6.0/release-notes/6.0/"
      ]
    },
    {
      "version": "7.0",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2023-08",
      "lts": false,
      "changes": [
        {
          "title": "Compound wildcard indexes",
          "notes": "Wildcard indexes can include additional fields in a compound index.",
          "code": "",
          "type": "added",
          "topics": [
            "Compound wildcard indexes"
          ]
        }
      ],
      "sources": [
        "https://www.mongodb.com/docs/v7.0/release-notes/7.0/"
      ]
    },
    {
      "version": "8.0",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "2024-10",
      "lts": false,
      "changes": [
        {
          "title": "Bulk writes",
          "notes": "The bulkWrite command can write to multiple collections in one request.",
          "code": "",
          "type": "added",
          "topics": [
            "Bulk writes"
          ]
        },
        {
          "title": "Time-series updates",
          "notes": "Time-series query and write behavior received further improvements.",
          "code": "",
          "type": "changed",
          "topics": [
            "Time-series updates"
          ]
        }
      ],
      "sources": [
        "https://www.mongodb.com/docs/manual/release-notes/8.0/"
      ]
    },
    {
      "version": "9.0.9",
      "versionOrder": 5,
      "date": "2026-12-08",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Security and reliability fixes",
          "notes": "MongoDB 9.0.9 includes important security and reliability improvements. Review the version-specific advisories and upgrade guidance before deploying.",
          "code": "",
          "type": "fixed",
          "topics": ["security", "reliability"]
        }
      ],
      "sources": [
        "https://www.mongodb.com/docs/manual/release-notes/9.0/"
      ]
    }
  ]
};

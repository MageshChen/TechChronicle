window.DATA = window.DATA || {};
DATA["struts"] = {
  "name": "Apache Struts",
  "releases": [
    {
      "version": "2.5",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Action framework",
          "notes": "The 2.5 line continues the action, interceptor and result model. Consult its migration guide for changes.",
          "code": "",
          "type": "changed",
          "topics": [
            "Action framework"
          ]
        }
      ],
      "sources": [
        "https://struts.apache.org/announce.html"
      ]
    },
    {
      "version": "6.0",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2022-06",
      "lts": false,
      "changes": [
        {
          "title": "Java baseline",
          "notes": "The 6.x generation raises the minimum Java version to Java 8.",
          "code": "",
          "type": "changed",
          "topics": [
            "Java baseline"
          ]
        }
      ],
      "sources": [
        "https://struts.apache.org/announce.html"
      ]
    },
    {
      "version": "7.0",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2024-12",
      "lts": false,
      "changes": [
        {
          "title": "Jakarta migration",
          "notes": "Struts 7 moves to Jakarta Servlet APIs and requires Java 17. Review application dependencies.",
          "code": "",
          "type": "changed",
          "topics": [
            "Jakarta migration"
          ]
        }
      ],
      "sources": [
        "https://struts.apache.org/announce.html"
      ]
    },
    {
      "version": "7.5.1",
      "versionOrder": 4,
      "date": "2026-11-25",
      "releaseMonth": "2026-11",
      "lts": false,
      "changes": [
        {
          "title": "Preserve padded request parameters",
          "notes": "String action properties now retain request parameter whitespace instead of being trimmed, fixing data loss for values where leading or trailing spaces are meaningful.",
          "code": "",
          "type": "fixed",
          "topics": ["request parameters", "ParametersInterceptor"]
        }
      ],
      "sources": [
        "https://github.com/apache/struts/releases/tag/STRUTS_7_5_1"
      ]
    }
  ]
};

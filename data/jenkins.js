window.DATA = window.DATA || {};
DATA["jenkins"] = {
  "name": "Jenkins",
  "releases": [
    {
      "version": "2.0",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2016-04",
      "lts": false,
      "changes": [
        {
          "title": "Pipeline by default",
          "notes": "Pipeline support made it easier to keep build definitions alongside source code.",
          "code": "",
          "type": "added",
          "topics": [
            "Pipeline by default"
          ]
        }
      ],
      "sources": [
        "https://wiki.jenkins.io/JENKINS/Jenkins-2.0.html"
      ]
    },
    {
      "version": "2.361",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2022-09",
      "lts": false,
      "changes": [
        {
          "title": "Java baseline",
          "notes": "The 2.361 LTS line requires Java 11 or newer. Check plugin compatibility.",
          "code": "",
          "type": "changed",
          "topics": [
            "Java baseline"
          ]
        }
      ],
      "sources": [
        "https://www.jenkins.io/doc/upgrade-guide/2.361/"
      ]
    },
    {
      "version": "2.479",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2024-10",
      "lts": false,
      "changes": [
        {
          "title": "Java 17 baseline",
          "notes": "The 2.479 LTS line requires Java 17 or newer.",
          "code": "",
          "type": "changed",
          "topics": [
            "Java 17 baseline"
          ]
        }
      ],
      "sources": [
        "https://www.jenkins.io/doc/upgrade-guide/2.479/"
      ]
    }
  ]
};

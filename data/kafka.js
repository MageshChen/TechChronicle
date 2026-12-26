window.DATA = window.DATA || {};
DATA["kafka"] = {
  "name": "Apache Kafka",
  "releases": [
    {
      "version": "2.8",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2021-04",
      "lts": false,
      "changes": [
        {
          "title": "KRaft preview",
          "notes": "The early-access KRaft mode explored managing broker metadata without ZooKeeper. It was not production-ready.",
          "code": "",
          "type": "added",
          "topics": [
            "KRaft preview"
          ]
        }
      ],
      "sources": [
        "https://kafka.apache.org/28/documentation/"
      ]
    },
    {
      "version": "3.3",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2022-10",
      "lts": false,
      "changes": [
        {
          "title": "KRaft production readiness",
          "notes": "KRaft was declared production-ready for new clusters with documented limitations.",
          "code": "",
          "type": "changed",
          "topics": [
            "KRaft production readiness"
          ]
        }
      ],
      "sources": [
        "https://kafka.apache.org/33/documentation/"
      ]
    },
    {
      "version": "4.0",
      "versionOrder": 3,
      "date": "2025-03-18",
      "releaseMonth": "2025-03",
      "lts": false,
      "changes": [
        {
          "title": "KRaft only",
          "notes": "Kafka 4 removes ZooKeeper mode. Existing clusters must follow the documented migration path.",
          "code": "",
          "type": "removed",
          "topics": [
            "KRaft only"
          ]
        }
      ],
      "sources": [
        "https://kafka.apache.org/blog/2025/03/18/apache-kafka-4.0.0-release-announcement/"
      ]
    }
  ]
};

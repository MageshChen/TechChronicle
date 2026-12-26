window.DATA = window.DATA || {};
DATA["jpa"] = {
  "name": "JPA / Hibernate ORM",
  "releases": [
    {
      "version": "Hibernate 5.6",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2021-10",
      "lts": false,
      "changes": [
        {
          "title": "ORM 5 line",
          "notes": "The 5.6 series provides maintenance and compatibility updates for applications using the Hibernate 5 generation.",
          "code": "",
          "type": "changed",
          "topics": [
            "ORM 5 line"
          ]
        }
      ],
      "sources": [
        "https://hibernate.org/orm/releases/5.6/"
      ]
    },
    {
      "version": "Hibernate 6.0",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2022-03",
      "lts": false,
      "changes": [
        {
          "title": "Jakarta Persistence",
          "notes": "Hibernate 6 moves to jakarta.persistence packages. Update imports and dependencies.",
          "code": "",
          "type": "changed",
          "topics": [
            "Jakarta Persistence"
          ]
        },
        {
          "title": "Query engine",
          "notes": "The revised query engine changes some HQL behavior and result typing. Review migration notes.",
          "code": "",
          "type": "changed",
          "topics": [
            "Query engine"
          ]
        }
      ],
      "sources": [
        "https://docs.jboss.org/hibernate/orm/6.0/migration-guide/migration-guide.html"
      ]
    },
    {
      "version": "Hibernate 6.6",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2024-08",
      "lts": false,
      "changes": [
        {
          "title": "ORM 6.6",
          "notes": "The 6.6 series targets Jakarta Persistence 3.1 and includes query and mapping improvements. Consult migration notes for changed merge behavior.",
          "code": "",
          "type": "changed",
          "topics": [
            "ORM 6.6"
          ]
        }
      ],
      "sources": [
        "https://hibernate.org/orm/releases/6.6/"
      ]
    }
  ]
};

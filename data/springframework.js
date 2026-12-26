window.DATA = window.DATA || {};
DATA["springframework"] = {
  "name": "Spring Framework",
  "releases": [
    {
      "version": "3.0",
      "date": "2009-12-16",
      "releaseMonth": "2009-12",
      "lts": false,
      "changes": [
        {
          "title": "Spring Expression Language",
          "notes": "SpEL evaluates expressions in bean definitions and other supported contexts.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Java configuration",
          "notes": "Configuration classes and annotated factory methods can define beans.",
          "code": "@Configuration\nclass Config {\n    @Bean String greeting() { return \"hello\"; }\n}",
          "type": "added"
        }
      ],
      "sources": [
        "https://spring.io/blog/2009/12/16/spring-framework-3-0-goes-ga/"
      ],
      "versionOrder": 1
    },
    {
      "version": "4.0",
      "date": "2013-12-12",
      "releaseMonth": "2013-12",
      "lts": false,
      "changes": [
        {
          "title": "Java 8 support",
          "notes": "Spring 4 added support for developing with Java 8. Review the runtime compatibility requirements for the specific patch version.",
          "code": "",
          "type": "changed"
        }
      ],
      "sources": [
        "https://spring.io/blog/2013/12/12/announcing-spring-framework-4-0-ga-release/"
      ],
      "versionOrder": 2
    },
    {
      "version": "5.0",
      "date": "2017-09-28",
      "releaseMonth": "2017-09",
      "lts": false,
      "changes": [
        {
          "title": "WebFlux",
          "notes": "A reactive web stack supports nonblocking request handling alongside Spring MVC.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Kotlin support",
          "notes": "The framework added first-class Kotlin support.",
          "code": "",
          "type": "added"
        }
      ],
      "sources": [
        "https://spring.io/blog/2017/09/28/spring-framework-5-0-goes-ga/"
      ],
      "versionOrder": 3
    },
    {
      "version": "6.0",
      "date": "2022-11-16",
      "releaseMonth": "2022-11",
      "lts": false,
      "changes": [
        {
          "title": "Java and Jakarta baseline",
          "notes": "Spring 6 requires Java 17 and moves to Jakarta EE namespaces.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "HTTP interfaces",
          "notes": "Annotated interfaces can describe HTTP client operations.",
          "code": "",
          "type": "added"
        }
      ],
      "sources": [
        "https://spring.io/blog/2022/11/16/spring-framework-6-0-goes-ga/"
      ],
      "versionOrder": 4
    },
    {
      "version": "6.1",
      "date": "2023-11-16",
      "releaseMonth": "2023-11",
      "lts": false,
      "changes": [
        {
          "title": "RestClient",
          "notes": "The synchronous fluent client offers a builder-based API.",
          "code": "RestClient client = RestClient.create(\"https://example.com\");",
          "type": "added"
        },
        {
          "title": "JdbcClient",
          "notes": "JdbcClient provides a fluent facade for common JDBC operations.",
          "code": "",
          "type": "added"
        }
      ],
      "sources": [
        "https://spring.io/blog/2023/11/16/spring-framework-6-1-goes-ga/"
      ],
      "versionOrder": 5
    },
    {
      "version": "6.2",
      "date": "2024-11-14",
      "releaseMonth": "2024-11",
      "lts": false,
      "changes": [
        {
          "title": "Fallback beans",
          "notes": "@Fallback marks a bean as a fallback candidate when selecting among candidates.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Test bean overrides",
          "notes": "Test annotations support replacing beans with test implementations.",
          "code": "",
          "type": "added"
        }
      ],
      "sources": [
        "https://spring.io/blog/2024/11/14/spring-framework-6-2-0-available-now/"
      ],
      "versionOrder": 6
    },
    {
      "version": "7.0",
      "date": "2025-11-13",
      "releaseMonth": "2025-11",
      "lts": false,
      "changes": [
        {
          "title": "API versioning",
          "notes": "The web framework supports API version selection.",
          "code": "",
          "type": "added"
        },
        {
          "title": "HTTP interfaces",
          "notes": "HTTP interface clients gained additional configuration support.",
          "code": "",
          "type": "changed"
        }
      ],
      "sources": [
        "https://spring.io/blog/2025/11/13/spring-framework-7-0-general-availability/"
      ],
      "versionOrder": 7
    }
  ]
};

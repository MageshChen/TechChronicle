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
    },
    {
      "version": "7.1.0",
      "date": "2026-11-19",
      "releaseMonth": "2026-11",
      "lts": false,
      "changes": [
        {
          "title": "Bound SpEL expression nesting",
          "notes": "The default maximum nesting depth for SpEL expressions is lowered to 200 to limit pathological expression depth.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "Consistent property-path errors",
          "notes": "Invalid list and array indexes in property paths are reported consistently, improving diagnostics for binding and expression access.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "Consistent constructor-binding exceptions",
          "notes": "Constructor binding consistently reports BeanInstantiationException for instantiation failures.",
          "code": "",
          "type": "changed"
        }
      ],
      "sources": [
        "https://github.com/spring-projects/spring-framework/releases/tag/v7.1.0"
      ],
      "versionOrder": 8
    }
  ]
};

DATA.springGuide1 = {
  "name": "Spring Framework guide",
  "kind": "guide",
  "sectionFor": "Spring Framework",
  "sectionTitle": "Spring Framework guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Container and wiring",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "IoC and dependency injection",
          "notes": "The container creates and wires beans. Constructor injection makes required dependencies explicit.",
          "code": "interface Greeting { String text(); }\n@org.springframework.stereotype.Service\nclass HelloGreeting implements Greeting {\n    public String text() { return \"Hello\"; }\n}\n@org.springframework.stereotype.Service\nclass Welcome {\n    private final Greeting greeting;\n    Welcome(Greeting greeting) { this.greeting = greeting; }\n}",
          "type": "topic"
        },
        {
          "title": "Bean lifecycle",
          "notes": "The container instantiates and configures a bean, runs initialization callbacks, and may invoke destruction callbacks when its scope ends.",
          "code": "class ReportCache {\n    @jakarta.annotation.PostConstruct\n    void initialize() { System.out.println(\"Initialize cache\"); }\n    @jakarta.annotation.PreDestroy\n    void close() { System.out.println(\"Release resources\"); }\n}",
          "type": "topic"
        },
        {
          "title": "Scopes",
          "notes": "Singleton is one bean instance per container and bean definition by default. Prototype creates a new instance when requested.",
          "code": "@org.springframework.context.annotation.Bean\n@org.springframework.context.annotation.Scope(\"prototype\")\nTask task() { return new Task(); }\nclass Task {}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/core/beans.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html",
        "https://docs.spring.io/spring-framework/reference/core/aop.html"
      ]
    },
    {
      "version": "Application services",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2 topics",
      "changes": [
        {
          "title": "AOP",
          "notes": "Spring AOP applies cross-cutting behavior through proxies around eligible method calls.",
          "code": "@org.aspectj.lang.annotation.Aspect\n@org.springframework.stereotype.Component\nclass Timing {\n    @org.aspectj.lang.annotation.Before(\"execution(* example.service..*(..))\")\n    public void before() { System.out.println(\"Service call\"); }\n}\n// Requires Spring AOP configuration and a matching package.",
          "type": "topic"
        },
        {
          "title": "Transactions",
          "notes": "A transactional boundary groups database work. In default proxy mode, calls must pass through the proxy for advice to apply.",
          "code": "@org.springframework.stereotype.Service\nclass TransferService {\n    @org.springframework.transaction.annotation.Transactional\n    public void transfer() {\n        // Update both balances through a repository.\n    }\n}\n// Requires a configured transaction manager.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/core/beans.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html",
        "https://docs.spring.io/spring-framework/reference/core/aop.html"
      ]
    }
  ]
};

window.DATA = window.DATA || {};
DATA["spring"] = {
  "name": "Spring Boot",
  "releases": [
    {
      "version": "1.0.0",
      "date": "2014-04-01",
      "releaseMonth": "2014-04",
      "lts": false,
      "changes": [
        {
          "title": "Starter dependencies",
          "notes": "Starter POMs group common dependencies for application types. Auto-configuration supplies defaults based on the classpath.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Executable applications",
          "notes": "An application can start from a main method with an embedded web server.",
          "code": "public static void main(String[] args) {\n    SpringApplication.run(Application.class, args);\n}",
          "type": "added"
        }
      ],
      "sources": [
        "https://spring.io/blog/2014/04/01/spring-boot-1-0-ga-released/"
      ],
      "versionOrder": 1
    },
    {
      "version": "2.0.0",
      "date": "2018-03-01",
      "releaseMonth": "2018-03",
      "lts": false,
      "changes": [
        {
          "title": "Spring Framework 5",
          "notes": "Boot 2.0 moves to Spring Framework 5 and requires Java 8 or later.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "Reactive web applications",
          "notes": "Reactive starters and auto-configuration support WebFlux applications.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Actuator architecture",
          "notes": "The actuator architecture was revised to support multiple web stacks. Review endpoint configuration when migrating.",
          "code": "",
          "type": "changed"
        }
      ],
      "sources": [
        "https://spring.io/blog/2018/03/01/spring-boot-2-0-goes-ga/"
      ],
      "versionOrder": 2
    },
    {
      "version": "3.0.0",
      "versionOrder": 3,
      "date": "2022-11-24",
      "releaseMonth": "2022-11",
      "lts": false,
      "changes": [
        {
          "title": "Java 17 baseline",
          "type": "changed",
          "notes": "Spring Boot 3 requires Java 17 or later and uses Spring Framework 6.",
          "code": ""
        },
        {
          "title": "GraalVM native images",
          "type": "added",
          "notes": "Native image support allows ahead-of-time compilation of compatible applications.",
          "code": ""
        },
        {
          "title": "Jakarta EE baseline",
          "type": "changed",
          "notes": "The move to Spring Framework 6 uses Jakarta EE namespaces. Existing javax imports may need migration.",
          "code": ""
        }
      ],
      "sources": [
        "https://spring.io/blog/2022/11/24/spring-boot-3-0-goes-ga/",
        "https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Release-Notes"
      ]
    },
    {
      "version": "3.1.0",
      "date": "2023-05-18",
      "releaseMonth": "2023-05",
      "lts": false,
      "changes": [
        {
          "title": "Development service connections",
          "type": "added",
          "notes": "Spring Boot can discover services started with Docker Compose or Testcontainers during development. Service connection details supply connection properties automatically.",
          "code": ""
        },
        {
          "title": "Testcontainers integration tests",
          "type": "added",
          "notes": "The service connection annotation can supply connection details for supported container types in tests. Add the spring-boot-testcontainers test dependency.",
          "code": "@Container\n@ServiceConnection\nstatic PostgreSQLContainer<?> database = new PostgreSQLContainer<>(\"postgres:16\");"
        },
        {
          "title": "Maven compiler release",
          "type": "changed",
          "notes": "The starter parent uses maven.compiler.release for the Java target. Review custom source and target overrides when upgrading.",
          "code": ""
        },
        {
          "title": "Hibernate 6.2",
          "type": "changed",
          "notes": "The managed Hibernate version moved to 6.2. Check the Hibernate migration guide for mapping and query changes.",
          "code": ""
        }
      ],
      "sources": [
        "https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.1-Release-Notes"
      ],
      "versionOrder": 4
    },
    {
      "version": "3.2.0",
      "versionOrder": 5,
      "date": "2023-11-23",
      "releaseMonth": "2023-11",
      "lts": false,
      "changes": [
        {
          "title": "Virtual threads",
          "type": "added",
          "notes": "On Java 21, Spring Boot can use virtual threads for supported task execution.",
          "code": "spring:\n  threads:\n    virtual:\n      enabled: true"
        },
        {
          "title": "Dependency updates",
          "type": "changed",
          "notes": "The release updates the managed dependency set, including Spring Framework 6.1. Check the release notes for compatibility changes.",
          "code": ""
        },
        {
          "title": "RestClient and JdbcClient",
          "type": "added",
          "notes": "Spring Boot supports the new Spring Framework RestClient and JdbcClient APIs. RestClient.Builder can be injected into application components.",
          "code": "@Bean\nRestClient client(RestClient.Builder builder) {\n    return builder.baseUrl(\"https://example.com\").build();\n}"
        },
        {
          "title": "Checkpoint restore",
          "type": "added",
          "notes": "Initial support for JVM checkpoint and restore uses Project CRaC. Runtime and platform requirements apply.",
          "code": ""
        },
        {
          "title": "Nested JAR handling",
          "type": "changed",
          "notes": "The executable archive loader was reworked. Check custom launchers and archive integrations when upgrading.",
          "code": ""
        },
        {
          "title": "Jetty 12 and Pulsar",
          "type": "added",
          "notes": "The release adds support for Jetty 12 and Spring for Apache Pulsar.",
          "code": ""
        }
      ],
      "sources": [
        "https://spring.io/blog/2023/11/23/spring-boot-3-2-0-available-now/",
        "https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.2-Release-Notes"
      ]
    },
    {
      "version": "3.3.0",
      "date": "2024-05-23",
      "releaseMonth": "2024-05",
      "lts": false,
      "changes": [
        {
          "title": "Class data sharing",
          "type": "added",
          "notes": "The tools JAR mode can extract an executable archive into a layout suitable for class data sharing. Startup benefits depend on the application.",
          "code": "java -Djarmode=tools -jar app.jar extract"
        },
        {
          "title": "Archive tools",
          "type": "added",
          "notes": "The tools mode provides extract and list-layers commands. It supersedes the corresponding layertools commands.",
          "code": "java -Djarmode=tools -jar app.jar help"
        },
        {
          "title": "Process information",
          "type": "added",
          "notes": "A process information contributor can add process details to application info when enabled.",
          "code": "management:\n  info:\n    process:\n      enabled: true"
        },
        {
          "title": "Service connections",
          "type": "added",
          "notes": "Docker Compose and Testcontainers support additional ActiveMQ Artemis connections. Supported Bitnami images can also be recognized by Compose.",
          "code": ""
        }
      ],
      "sources": [
        "https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.3-Release-Notes"
      ],
      "versionOrder": 6
    },
    {
      "version": "3.4.0",
      "date": "2024-11-21",
      "releaseMonth": "2024-11",
      "lts": false,
      "changes": [
        {
          "title": "Structured logging",
          "type": "added",
          "notes": "Console or file logs can be emitted in ECS, GELF or Logstash formats. Select the desired format in application configuration.",
          "code": "logging:\n  structured:\n    format:\n      console: ecs"
        },
        {
          "title": "Graceful shutdown by default",
          "type": "changed",
          "notes": "Embedded web servers now shut down gracefully by default. Set server.shutdown to immediate to retain immediate shutdown.",
          "code": ""
        },
        {
          "title": "Additional beans",
          "type": "added",
          "notes": "A bean declared with defaultCandidate=false does not cause a matching auto-configured bean to back off. This is useful when defining an additional data source.",
          "code": "@Bean(defaultCandidate = false)\nDataSource reportingDataSource() {\n    return buildReportingDataSource();\n}"
        },
        {
          "title": "Nested configuration validation",
          "type": "changed",
          "notes": "Nested configuration properties are validated when the corresponding field is annotated with @Valid. Review nested validation when upgrading.",
          "code": ""
        },
        {
          "title": "MockMvcTester",
          "type": "added",
          "notes": "Spring Boot adds auto-configuration for the AssertJ-based MockMvcTester in MVC tests.",
          "code": ""
        }
      ],
      "sources": [
        "https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.4-Release-Notes"
      ],
      "versionOrder": 7
    },
    {
      "version": "3.5.0",
      "date": "2025-05-22",
      "releaseMonth": "2025-05",
      "lts": false,
      "changes": [
        {
          "title": "Import configuration from an environment variable",
          "type": "added",
          "notes": "The env: import loads multiple properties from one environment variable. It supports properties and YAML content.",
          "code": "spring:\n  config:\n    import: env:MY_CONFIGURATION"
        },
        {
          "title": "Structured stack traces",
          "type": "added",
          "notes": "Structured JSON log stack traces can be customized with properties under logging.structured.json.stacktrace.",
          "code": ""
        },
        {
          "title": "Async executor with custom executors",
          "type": "added",
          "notes": "Set the execution mode to force to retain an auto-configured AsyncTaskExecutor when another Executor bean exists.",
          "code": "spring:\n  task:\n    execution:\n      mode: force"
        },
        {
          "title": "Scheduled task decoration",
          "type": "added",
          "notes": "An available TaskDecorator is applied to auto-configured schedulers and scheduler builders.",
          "code": ""
        },
        {
          "title": "Reactive client configuration",
          "type": "added",
          "notes": "WebClient supports shared configuration properties and a connector builder for customizing underlying HTTP clients.",
          "code": ""
        }
      ],
      "sources": [
        "https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.5-Release-Notes"
      ],
      "versionOrder": 8
    },
    {
      "version": "4.0.0",
      "date": "2025-11-20",
      "releaseMonth": "2025-11",
      "lts": false,
      "changes": [
        {
          "title": "Spring Framework 7",
          "notes": "Boot 4 builds on Spring Framework 7 and supports Java 25 while retaining Java 17 compatibility.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "Modularization",
          "notes": "Auto-configuration is split into more focused modules. Review starter dependencies during migration.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "API versioning",
          "notes": "Boot supports Framework API versioning and HTTP service clients.",
          "code": "",
          "type": "added"
        }
      ],
      "sources": [
        "https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now/"
      ],
      "versionOrder": 9
    },
    {
      "version": "4.2.0",
      "date": "2026-11-19",
      "releaseMonth": "2026-11",
      "lts": false,
      "changes": [
        {
          "title": "AMQP 1.0 support",
          "notes": "Spring Boot adds generic AMQP 1.0 support and tailored integration for RabbitMQ.",
          "code": "",
          "type": "added"
        },
        {
          "title": "OpenTelemetry semantic conventions",
          "notes": "Applications can opt in to OpenTelemetry semantic conventions, alongside broader observability improvements.",
          "code": "",
          "type": "added"
        },
        {
          "title": "LDAP SSL bundles",
          "notes": "SSL bundles can configure LDAP connections, including the embedded LDAP server.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Share build caches across CI runners",
          "notes": "Cloud Native Buildpacks can use registry-backed caches so separate CI runners reuse build layers.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Deprecate RestTemplate support",
          "notes": "The release deprecates RestTemplate and TestRestTemplate support in favor of RestClient and RestTestClient. Review migration needs before upgrading.",
          "code": "RestClient client = RestClient.create(\"https://api.example\");\nString status = client.get()\n    .uri(\"/health\")\n    .retrieve()\n    .body(String.class);",
          "type": "changed"
        }
      ],
      "sources": [
        "https://spring.io/blog/2026/11/19/spring-boot-4-2-0-available-now/",
        "https://github.com/spring-projects/spring-boot/releases/tag/v4.2.0"
      ],
      "versionOrder": 10
    }
  ]
};

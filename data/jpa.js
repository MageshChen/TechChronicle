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
    },
    {
      "version": "Hibernate 7.4.18.Final",
      "versionOrder": 4,
      "date": "2026-12-07",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Improve association limits and fetch joins",
          "notes": "The current stable 7.4 series includes improvements to limits with fetch joins, auditing, temporal mappings, hbm.xml transformation, and CacheMode.REFRESH_SESSION.",
          "code": "",
          "type": "changed",
          "topics": ["fetch joins", "auditing", "mapping"]
        }
      ],
      "sources": [
        "https://hibernate.org/orm/releases/",
        "https://hibernate.org/orm/releases/7.4/"
      ]
    }
  ]
};

DATA.jpaGuide1 = {
  "name": "JPA & Hibernate guide",
  "kind": "guide",
  "sectionFor": "JPA / Hibernate ORM",
  "sectionTitle": "JPA and Hibernate guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Mapping and lifecycle",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Entities and identifiers",
          "notes": "An entity has persistent identity. Jakarta Persistence defines the API; Hibernate ORM is an implementation.",
          "code": "import jakarta.persistence.*;\n\n@Entity\nclass Author {\n    @Id @GeneratedValue\n    private Long id;\n    private String name;\n    protected Author() {}\n    Author(String name) { this.name = name; }\n}",
          "type": "topic"
        },
        {
          "title": "Entity lifecycle",
          "notes": "A new entity can become managed through persist. A managed entity is tracked by the persistence context; detached entities are outside it.",
          "code": "// Inside an active transaction with an EntityManager em\nAuthor author = new Author(\"Ada\");\nem.persist(author);\nem.flush();\nem.detach(author);",
          "type": "topic"
        },
        {
          "title": "Relationships",
          "notes": "Map associations with cardinality annotations. In a bidirectional one-to-many relationship, mappedBy identifies the owning side's field.",
          "code": "@Entity\nclass Book {\n    protected Book() {}\n    @Id @GeneratedValue Long id;\n    @ManyToOne(fetch = FetchType.LAZY) Author author;\n}\n@Entity\nclass Author {\n    protected Author() {}\n    @Id @GeneratedValue Long id;\n    @OneToMany(mappedBy = \"author\")\n    java.util.List<Book> books = new java.util.ArrayList<>();\n}\n// Illustrative mapping; place public entities in their own files.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
        "https://docs.hibernate.org/orm/7.1/userguide/html_single/"
      ]
    },
    {
      "version": "Queries and performance",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "JPQL",
          "notes": "JPQL queries entity names and fields. Bind parameters with setParameter.",
          "code": "var authors = em.createQuery(\n    \"select a from Author a where a.name = :name\", Author.class)\n    .setParameter(\"name\", \"Ada\")\n    .getResultList();",
          "type": "topic"
        },
        {
          "title": "Fetching and N+1",
          "notes": "Accessing associations for many entities can cause additional queries. A fetch join can load a needed association with the query.",
          "code": "var books = em.createQuery(\n    \"select b from Book b join fetch b.author\", Book.class)\n    .getResultList();",
          "type": "topic"
        },
        {
          "title": "Transactions and versioning",
          "notes": "A version field supports optimistic locking when concurrent updates conflict.",
          "code": "@Entity\nclass Product {\n    @Id @GeneratedValue Long id;\n    @Version long version;\n    String name;\n}",
          "type": "topic"
        },
        {
          "title": "Caching",
          "notes": "The persistence context maintains managed instances. An optional second-level cache can share cached state across contexts, subject to provider configuration.",
          "code": "// Within the same persistence context\nAuthor first = em.find(Author.class, id);\nAuthor again = em.find(Author.class, id);\nSystem.out.println(first == again); // true for the managed identity",
          "type": "topic"
        }
      ],
      "sources": [
        "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
        "https://docs.hibernate.org/orm/7.1/userguide/html_single/"
      ]
    }
  ]
};

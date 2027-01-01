(function () {
  const topic = (title, notes, code = "") => ({ title, notes, code });
  const guide = (root, groups) => ({
    name: `${root} Guide`,
    kind: "guide",
    sectionFor: root,
    sectionTitle: `${root} Guide`,
    itemLabel: "topics",
    releases: groups.map((group, index) => ({
      version: group.title,
      versionOrder: index + 1,
      date: "unknown",
      releaseMonth: `${group.changes.length} topics`,
      changes: group.changes,
      sources: group.sources
    }))
  });

  DATA.strutsGuide = guide("Apache Struts", [
    {
      title: "Actions and request mapping",
      changes: [
        topic("Build a small action", "An action handles one request and exposes data needed by the result. Keep request handling separate from persistence and business rules.", "public class ProductAction {\n    private List<Product> products;\n\n    public String execute() {\n        products = catalog.findAll();\n        return SUCCESS;\n    }\n\n    public List<Product> getProducts() { return products; }\n}"),
        topic("Map an action in struts.xml", "Explicit action configuration makes the URL, action class, and result view easy to audit.", "<package name=\"shop\" extends=\"struts-default\" namespace=\"/\">\n  <action name=\"products\" class=\"app.ProductAction\">\n    <result name=\"success\">/WEB-INF/jsp/products.jsp</result>\n  </action>\n</package>"),
        topic("Use annotation-based mapping", "Convention and annotation plugins can reduce XML for teams that prefer mapping beside the action class.", "@Action(value = \"/products\", results = {\n    @Result(name = \"success\", location = \"/WEB-INF/jsp/products.jsp\")\n})\npublic String execute() {\n    products = catalog.findAll();\n    return SUCCESS;\n}"),
        topic("Return JSON deliberately", "Use the JSON result for API responses and explicitly choose which properties are serialized rather than exposing an entire object graph.", "@Action(value = \"/api/products\", results = {\n    @Result(name = \"success\", type = \"json\", params = {\"root\", \"products\"})\n})\npublic String list() {\n    products = catalog.findAll();\n    return SUCCESS;\n}")
      ],
      sources: ["https://struts.apache.org/core-developers/action-configuration.html", "https://struts.apache.org/plugins/json/"]
    },
    {
      title: "Validation and request safety",
      changes: [
        topic("Validate form input", "Validate at the web boundary and return field errors to the view; validate business invariants again in the service layer when needed.", "public class SignupAction extends ActionSupport {\n    @NotBlank private String email;\n\n    public String execute() {\n        accountService.register(email);\n        return SUCCESS;\n    }\n}"),
        topic("Use an interceptor stack", "Interceptors provide reusable request behavior such as validation, parameter binding, and exception handling. Keep custom interceptors narrow and ordered intentionally.", "<interceptors>\n  <interceptor name=\"audit\" class=\"app.AuditInterceptor\"/>\n  <interceptor-stack name=\"shopStack\">\n    <interceptor-ref name=\"defaultStack\"/>\n    <interceptor-ref name=\"audit\"/>\n  </interceptor-stack>\n</interceptors>"),
        topic("Protect state-changing requests", "Keep Struts token protection enabled for browser forms that mutate state and use the framework token tags instead of inventing a hidden-token convention.", "<s:form action=\"placeOrder\">\n  <s:token />\n  <s:submit value=\"Place order\" />\n</s:form>"),
        topic("Handle failures centrally", "Map expected exceptions to safe user-facing results while logging diagnostic details on the server.", "<global-exception-mappings>\n  <exception-mapping exception=\"app.NotFoundException\" result=\"notFound\"/>\n</global-exception-mappings>\n<global-results>\n  <result name=\"notFound\">/WEB-INF/jsp/not-found.jsp</result>\n</global-results>")
      ],
      sources: ["https://struts.apache.org/core-developers/validation.html", "https://struts.apache.org/core-developers/interceptors.html", "https://struts.apache.org/core-developers/token-interceptor.html"]
    },
    {
      title: "Composition and production",
      changes: [
        topic("Inject a service into an action", "Actions should delegate business work to a service. Configure the object factory or integration plugin so dependencies are managed rather than created inside execute().", "public class ProductAction {\n    private final ProductService products;\n\n    public ProductAction(ProductService products) {\n        this.products = products;\n    }\n}"),
        topic("Keep views escaped by default", "Use the framework tag library and preserve output escaping for untrusted values to reduce cross-site scripting risk.", "<s:property value=\"product.name\" escapeHtml=\"true\" />"),
        topic("Upload files with constraints", "Validate upload size and content type on the server, store files outside the web root, and use generated names instead of trusting the client filename.", "<s:file name=\"upload\" label=\"Select a document\" />\n<!-- Enforce upload limits and storage policy server-side. -->"),
        topic("Test action behavior", "Test action outcomes and observable state independently from servlet wiring, then add an integration test for the configured interceptor stack.", "@Test\nvoid loadsProducts() {\n    ProductAction action = new ProductAction(service);\n    assertEquals(Action.SUCCESS, action.execute());\n    assertEquals(2, action.getProducts().size());\n}")
      ],
      sources: ["https://struts.apache.org/getting-started/", "https://struts.apache.org/core-developers/testing.html", "https://struts.apache.org/core-developers/file-upload.html"]
    }
  ]);

  DATA.jpaGuide1 = guide("JPA / Hibernate ORM", [
    {
      title: "Mapping and persistence",
      changes: [
        topic("Map an entity", "Entities represent persistent identity. Use a generated or domain-assigned identifier and keep database constraints aligned with the model.", "@Entity\n@Table(name = \"orders\")\npublic class Order {\n    @Id @GeneratedValue\n    private Long id;\n\n    @Column(nullable = false)\n    private String reference;\n}"),
        topic("Model a relationship", "Choose relationship ownership explicitly and avoid serializing bidirectional entity graphs directly from an API.", "@ManyToOne(fetch = FetchType.LAZY, optional = false)\n@JoinColumn(name = \"customer_id\")\nprivate Customer customer;"),
        topic("Persist in a transaction", "A persistence context tracks changes; flush and commit happen within the transaction boundary. Do not share an EntityManager across threads.", "@Transactional\npublic Long createOrder(String reference) {\n    Order order = new Order(reference);\n    entityManager.persist(order);\n    return order.getId();\n}"),
        topic("Use a repository query", "JPQL queries entity names and properties rather than physical table names. Bind parameters instead of concatenating user input.", "@Query(\"select o from Order o where o.reference = :reference\")\nOptional<Order> findByReference(@Param(\"reference\") String reference);")
      ],
      sources: ["https://jakarta.ee/specifications/persistence/", "https://hibernate.org/orm/documentation/"]
    },
    {
      title: "Queries and performance",
      changes: [
        topic("Fetch only the needed projection", "DTO projections reduce transferred columns and avoid loading entire entity graphs for read-only screens.", "@Query(\"select new app.OrderSummary(o.id, o.reference) from Order o\")\nList<OrderSummary> findSummaries();"),
        topic("Page large result sets", "Use stable ordering with pagination so the database returns bounded results. For very large data sets, consider keyset pagination.", "Page<Order> page = repository.findAll(\n    PageRequest.of(0, 25, Sort.by(\"id\").descending())\n);"),
        topic("Prevent N+1 queries", "Use an entity graph or explicit fetch join for the associations needed by a use case; avoid globally eager relationships.", "@EntityGraph(attributePaths = \"customer\")\nOptional<Order> findWithCustomerById(Long id);"),
        topic("Use optimistic locking", "A version column detects concurrent updates and lets the application retry or report a conflict instead of overwriting newer data.", "@Version\nprivate long version;")
      ],
      sources: ["https://docs.hibernate.org/orm/current/userguide/html_single/Hibernate_User_Guide.html#fetching", "https://jakarta.ee/specifications/persistence/"]
    },
    {
      title: "Schema, lifecycle, and testing",
      changes: [
        topic("Choose flush behavior intentionally", "Flush synchronizes pending changes with the database but does not commit the transaction. Avoid forcing a flush on every write.", "entityManager.persist(order);\nentityManager.flush(); // SQL is sent; the transaction is still open."),
        topic("Use bulk updates carefully", "Bulk JPQL updates bypass managed entity state. Clear or refresh affected entities after bulk operations to avoid stale values.", "int changed = entityManager.createQuery(\n    \"update Order o set o.status = :status where o.id = :id\")\n    .setParameter(\"status\", Status.CANCELLED)\n    .setParameter(\"id\", orderId)\n    .executeUpdate();\nentityManager.clear();"),
        topic("Keep schema migration separate", "Use a migration tool to evolve production schemas; automatic create or update modes are for local development, not reliable deployment history.", "spring.jpa.hibernate.ddl-auto=validate\nspring.flyway.enabled=true"),
        topic("Test persistence behavior", "Use an isolated database and assert persisted behavior, including constraints and query results, rather than only mocking EntityManager calls.", "@DataJpaTest\nclass OrderRepositoryTest {\n    @Autowired OrderRepository orders;\n\n    @Test void findsByReference() {\n        orders.save(new Order(\"ORD-1\"));\n        assertTrue(orders.findByReference(\"ORD-1\").isPresent());\n    }\n}")
      ],
      sources: ["https://docs.hibernate.org/orm/current/userguide/html_single/Hibernate_User_Guide.html", "https://docs.spring.io/spring-boot/reference/data/sql.html"]
    }
  ]);

  DATA.postgresqlGuide = guide("PostgreSQL", [
    {
      title: "Relational modeling and queries",
      changes: [
        topic("Create a constrained table", "Use primary keys, NOT NULL, and CHECK constraints to enforce invariants close to the data.", "CREATE TABLE account (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email text NOT NULL UNIQUE,\n  balance numeric(12, 2) NOT NULL CHECK (balance >= 0)\n);"),
        topic("Return inserted rows", "RETURNING returns values from inserted or updated rows without a second query.", "INSERT INTO account (email, balance)\nVALUES ('ada@example.test', 25.00)\nRETURNING id, email;"),
        topic("Compose a query with CTEs", "A common table expression names an intermediate result and helps make multi-step SQL easier to reason about.", "WITH recent AS (\n  SELECT id, total FROM orders\n  WHERE created_at >= current_date - 30\n)\nSELECT count(*), sum(total) FROM recent;"),
        topic("Calculate a running total", "Window functions calculate over related rows while preserving row-level results.", "SELECT account_id, created_at, amount,\n       sum(amount) OVER (PARTITION BY account_id ORDER BY created_at) AS balance\nFROM ledger;")
      ],
      sources: ["https://www.postgresql.org/docs/current/sql.html", "https://www.postgresql.org/docs/current/tutorial.html"]
    },
    {
      title: "Indexes and semi-structured data",
      changes: [
        topic("Index JSONB documents", "JSONB supports indexing and containment queries for structured data stored alongside relational columns.", "CREATE INDEX events_payload_gin ON events USING GIN (payload);\nSELECT id FROM events WHERE payload @> '{\"kind\":\"payment\"}';"),
        topic("Add a targeted partial index", "A partial index stores only rows matching a predicate and can keep common filtered queries efficient.", "CREATE INDEX orders_open_created_idx\nON orders (created_at DESC)\nWHERE status = 'open';"),
        topic("Inspect a query plan", "EXPLAIN shows the planner strategy; use EXPLAIN ANALYZE carefully because it executes the query.", "EXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM orders WHERE customer_id = 42;"),
        topic("Search text with built-in operators", "Full-text search tokenizes and ranks text using a language-aware configuration.", "SELECT id, ts_rank(search_vector, plainto_tsquery('english', 'database tuning')) AS rank\nFROM articles\nWHERE search_vector @@ plainto_tsquery('english', 'database tuning')\nORDER BY rank DESC;")
      ],
      sources: ["https://www.postgresql.org/docs/current/datatype-json.html", "https://www.postgresql.org/docs/current/indexes.html", "https://www.postgresql.org/docs/current/textsearch.html"]
    },
    {
      title: "Transactions and operations",
      changes: [
        topic("Upsert on a unique key", "ON CONFLICT expresses an atomic insert-or-update operation using a unique constraint as the conflict target.", "INSERT INTO settings (key, value)\nVALUES ('theme', 'dark')\nON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;"),
        topic("Bound a transaction", "Keep transactions short and handle serialization failures when using stronger isolation levels.", "BEGIN;\nUPDATE inventory SET quantity = quantity - 1 WHERE sku = 'A-1' AND quantity > 0;\nCOMMIT;"),
        topic("Partition a time-series table", "Partitioning can simplify retention and pruning for very large tables; define a policy for creating and dropping partitions.", "CREATE TABLE measurements (\n  recorded_at date NOT NULL,\n  value double precision\n) PARTITION BY RANGE (recorded_at);"),
        topic("Back up with pg_dump", "Use pg_dump for a consistent logical backup and test restore procedures regularly.", "pg_dump --format=custom --file=app.dump appdb\npg_restore --list app.dump")
      ],
      sources: ["https://www.postgresql.org/docs/current/sql-insert.html", "https://www.postgresql.org/docs/current/ddl-partitioning.html", "https://www.postgresql.org/docs/current/app-pgdump.html"]
    }
  ]);

  DATA.mysqlGuide = guide("MySQL", [
    {
      title: "Schema and query basics",
      changes: [
        topic("Create an InnoDB table", "InnoDB is the transactional default engine. Declare keys and data constraints explicitly and use a compatible character set.", "CREATE TABLE customer (\n  id BIGINT PRIMARY KEY AUTO_INCREMENT,\n  email VARCHAR(320) NOT NULL UNIQUE,\n  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP\n) ENGINE=InnoDB;"),
        topic("Use prepared statements", "Bind values through prepared statements to avoid injection and improve statement reuse.", "PREPARE find_customer FROM\n  'SELECT id, email FROM customer WHERE email = ?';\nSET @email = 'ada@example.test';\nEXECUTE find_customer USING @email;"),
        topic("Use a common table expression", "CTEs make multi-step queries easier to read and can use recursion for hierarchical data.", "WITH recent_orders AS (\n  SELECT id, customer_id, total\n  FROM orders\n  WHERE created_at >= CURRENT_DATE - INTERVAL 30 DAY\n)\nSELECT customer_id, SUM(total) FROM recent_orders GROUP BY customer_id;"),
        topic("Rank rows with a window function", "Window functions compute values over related rows without collapsing them into a grouped result.", "SELECT customer_id, id, total,\n       ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) AS rank_in_customer\nFROM orders;")
      ],
      sources: ["https://dev.mysql.com/doc/refman/8.4/en/tutorial.html", "https://dev.mysql.com/doc/refman/8.4/en/"]
    },
    {
      title: "Indexing and JSON",
      changes: [
        topic("Choose a composite index", "Column order matters: put commonly constrained leading columns first and verify the query plan against representative data.", "CREATE INDEX orders_customer_date_idx\nON orders (customer_id, created_at DESC);"),
        topic("Inspect execution plans", "EXPLAIN shows the access path and estimated work. Compare plans before and after indexing.", "EXPLAIN ANALYZE\nSELECT id, total FROM orders WHERE customer_id = 42;"),
        topic("Query JSON fields", "The JSON type validates JSON documents and offers extraction operators for semi-structured attributes.", "SELECT id, details->>'$.shipping.city' AS city\nFROM orders\nWHERE details->>'$.priority' = 'high';"),
        topic("Add a generated JSON index", "A generated column can expose a frequently queried JSON value to a conventional index.", "ALTER TABLE orders\n  ADD COLUMN priority VARCHAR(16)\n    GENERATED ALWAYS AS (details->>'$.priority') STORED,\n  ADD INDEX orders_priority_idx (priority);")
      ],
      sources: ["https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html", "https://dev.mysql.com/doc/refman/8.4/en/json.html", "https://dev.mysql.com/doc/refman/8.4/en/explain.html"]
    },
    {
      title: "Transactions and operations",
      changes: [
        topic("Write an atomic upsert", "ON DUPLICATE KEY UPDATE handles a unique-key collision as part of one statement.", "INSERT INTO preferences (user_id, theme)\nVALUES (7, 'dark')\nON DUPLICATE KEY UPDATE theme = VALUES(theme);"),
        topic("Use explicit transactions", "Commit related writes together and roll back when a step fails; keep lock duration short.", "START TRANSACTION;\nUPDATE inventory SET quantity = quantity - 1 WHERE sku = 'A-1' AND quantity > 0;\nCOMMIT;"),
        topic("Use row-level locking safely", "Lock only the rows required by a transaction and follow one lock ordering to reduce deadlocks.", "START TRANSACTION;\nSELECT quantity FROM inventory WHERE sku = 'A-1' FOR UPDATE;\nUPDATE inventory SET quantity = quantity - 1 WHERE sku = 'A-1';\nCOMMIT;"),
        topic("Create a least-privilege account", "Grant only the database and operations the application needs; avoid using an administrative account at runtime.", "CREATE USER 'app'@'10.%' IDENTIFIED BY 'use-a-secret-manager';\nGRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'app'@'10.%';")
      ],
      sources: ["https://dev.mysql.com/doc/refman/8.4/en/commit.html", "https://dev.mysql.com/doc/refman/8.4/en/insert-on-duplicate.html", "https://dev.mysql.com/doc/refman/8.4/en/privileges-provided.html"]
    }
  ]);

  DATA.mongodbGuide = guide("MongoDB", [
    {
      title: "Documents and CRUD",
      changes: [
        topic("Insert a document", "Model data around the access patterns of the application, and include stable identifiers and timestamps where useful.", "db.books.insertOne({\n  _id: \"book-1\",\n  title: \"The Dispossessed\",\n  tags: [\"fiction\", \"classic\"]\n});"),
        topic("Filter and project results", "Use selective filters and projections so queries read only the documents and fields required.", "db.books.find(\n  { tags: \"fiction\" },\n  { title: 1, tags: 1, _id: 0 }\n).limit(20);"),
        topic("Update atomically", "Single-document updates are atomic. Use update operators instead of replacing a document when only selected fields should change.", "db.books.updateOne(\n  { _id: \"book-1\" },\n  { $set: { available: true }, $inc: { copies: 1 } }\n);"),
        topic("Validate document shape", "Collection validation can enforce required fields and BSON types while preserving schema flexibility.", "db.createCollection(\"members\", {\n  validator: { $jsonSchema: {\n    bsonType: \"object\",\n    required: [\"email\"],\n    properties: { email: { bsonType: \"string\" } }\n  } }\n});")
      ],
      sources: ["https://www.mongodb.com/docs/manual/crud/", "https://www.mongodb.com/docs/manual/core/schema-validation/"]
    },
    {
      title: "Aggregation and indexing",
      changes: [
        topic("Build an aggregation pipeline", "Aggregation stages transform documents sequentially; place selective matches early when it preserves semantics.", "db.orders.aggregate([\n  { $match: { status: \"paid\" } },\n  { $group: { _id: \"$customerId\", total: { $sum: \"$amount\" } } },\n  { $sort: { total: -1 } }\n]);"),
        topic("Index a common query", "Build indexes to match filters and sorts used by real queries, then review their storage and write costs.", "db.orders.createIndex({ customerId: 1, createdAt: -1 });"),
        topic("Use TTL for expiring records", "A TTL index removes documents asynchronously after their expiration time; do not depend on exact deletion timing.", "db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });"),
        topic("Explain query execution", "Use explain to inspect index selection, scanned documents, and execution work before tuning a production query.", "db.orders.find({ customerId: 42 }).sort({ createdAt: -1 }).explain(\"executionStats\");")
      ],
      sources: ["https://www.mongodb.com/docs/manual/aggregation/", "https://www.mongodb.com/docs/manual/indexes/", "https://www.mongodb.com/docs/manual/core/index-ttl/"]
    },
    {
      title: "Consistency and scale",
      changes: [
        topic("Use a multi-document transaction", "Use transactions for invariants spanning documents, while preferring single-document atomic updates when the data model allows it.", "const session = db.getMongo().startSession();\nsession.withTransaction(() => {\n  session.getDatabase(\"shop\").orders.insertOne({ _id: \"o-1\", status: \"created\" });\n  session.getDatabase(\"shop\").inventory.updateOne({ sku: \"A-1\" }, { $inc: { reserved: 1 } });\n});\nsession.endSession();"),
        topic("Watch a change stream", "Change streams let applications react to committed data changes without polling; persist resume tokens for recovery.", "const stream = db.orders.watch();\nwhile (stream.hasNext()) {\n  const change = stream.next();\n  print(change.operationType, change.documentKey._id);\n}"),
        topic("Choose a shard key deliberately", "A shard key determines distribution and query targeting. Evaluate cardinality, write distribution, and common query filters before deployment.", "sh.shardCollection(\"shop.events\", { tenantId: 1, eventId: 1 });"),
        topic("Use bulk writes for batches", "Bulk operations reduce round trips for independent writes; make retry behavior and partial failures explicit.", "db.inventory.bulkWrite([\n  { updateOne: { filter: { sku: \"A-1\" }, update: { $inc: { stock: 2 } } } },\n  { updateOne: { filter: { sku: \"B-2\" }, update: { $inc: { stock: 1 } } } }\n]);")
      ],
      sources: ["https://www.mongodb.com/docs/manual/core/transactions/", "https://www.mongodb.com/docs/manual/changeStreams/", "https://www.mongodb.com/docs/manual/sharding/"]
    }
  ]);

  DATA.redisGuide = guide("Redis", [
    {
      title: "Data structures and expiration",
      changes: [
        topic("Cache a value with a TTL", "Set the expiration with the value to avoid leaving stale cache entries indefinitely.", "SET profile:42 \"{\\\"name\\\":\\\"Ada\\\"}\" EX 300\nGET profile:42"),
        topic("Use hashes for structured fields", "Hashes store field-value pairs and let clients update one attribute without replacing the full record.", "HSET user:42 name Ada plan pro\nHGET user:42 name\nHINCRBY user:42 login_count 1"),
        topic("Track unique members with sets", "Sets provide membership and set-algebra operations useful for tags, cohorts, and deduplication.", "SADD article:7:readers user:42 user:56\nSISMEMBER article:7:readers user:42"),
        topic("Rank values with sorted sets", "Sorted sets order members by score and support range queries for leaderboards and scheduling.", "ZADD leaderboard 1200 ada 980 lin\nZREVRANGE leaderboard 0 9 WITHSCORES")
      ],
      sources: ["https://redis.io/docs/latest/develop/data-types/"]
    },
    {
      title: "Atomic workflows and messaging",
      changes: [
        topic("Use a transaction for grouped commands", "MULTI and EXEC execute queued commands together, but they do not provide rollback semantics like a relational transaction.", "MULTI\nINCR page:views\nEXPIRE page:views 3600\nEXEC"),
        topic("Publish a message", "Pub/Sub is low-latency but at-most-once: offline subscribers miss messages. Use Streams when messages must be retained and acknowledged.", "SUBSCRIBE updates\n\nPUBLISH updates \"cache-invalidated\""),
        topic("Use Streams with a consumer group", "Consumer groups track pending entries so workers can acknowledge messages and recover work after interruption.", "XGROUP CREATE orders workers 0 MKSTREAM\nXREADGROUP GROUP workers worker-1 BLOCK 5000 STREAMS orders >\nXACK orders workers 1710000000000-0"),
        topic("Protect a critical section with Lua", "A Lua script runs atomically on the server. Keep scripts short and avoid doing external I/O inside them.", "EVAL \"local n=redis.call('GET',KEYS[1]); if not n then return 0 end; if tonumber(n)>0 then redis.call('DECR',KEYS[1]); return 1 end; return 0\" 1 stock:A-1")
      ],
      sources: ["https://redis.io/docs/latest/develop/interact/transactions/", "https://redis.io/docs/latest/develop/pubsub/", "https://redis.io/docs/latest/develop/data-types/streams/"]
    },
    {
      title: "Reliability and operations",
      changes: [
        topic("Choose persistence intentionally", "RDB snapshots and AOF logs trade recovery point, write cost, and startup time differently; choose based on data durability requirements.", "CONFIG SET appendonly yes\nCONFIG SET appendfsync everysec"),
        topic("Configure a bounded cache", "Use an eviction policy and memory limit suitable for the cache workload; monitor evictions and hit rates.", "CONFIG SET maxmemory 512mb\nCONFIG SET maxmemory-policy allkeys-lru"),
        topic("Use TLS and ACL users", "Use ACLs to scope commands and key patterns, and require TLS for network paths that cross trust boundaries.", "ACL SETUSER app on >use-a-secret-manager ~cache:* +get +set +del"),
        topic("Observe latency and memory", "Use operational commands and metrics to diagnose slow commands, memory pressure, and key growth; avoid running expensive scans in tight loops.", "SLOWLOG GET 10\nINFO memory\nSCAN 0 MATCH cache:* COUNT 100")
      ],
      sources: ["https://redis.io/docs/latest/operate/oss_and_stack/management/security/", "https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/", "https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/"]
    }
  ]);

  DATA.kafkaGuide = guide("Apache Kafka", [
    {
      title: "Topics and client basics",
      changes: [
        topic("Create a topic with partitions", "Partitions enable parallelism and ordering within a partition. Choose a key that keeps related events ordered.", "kafka-topics.sh --bootstrap-server localhost:9092 \\\n  --create --topic orders --partitions 6 --replication-factor 3"),
        topic("Produce keyed events", "A stable key routes related events to the same partition; use schemas and versioning for long-lived event contracts.", "kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n  --topic orders --property parse.key=true --property key.separator=:"),
        topic("Consume from the beginning", "Consumer groups distribute partitions among consumers. The committed offset is the group recovery point.", "kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n  --topic orders --group order-workers --from-beginning"),
        topic("Configure a producer for durability", "Idempotence and acknowledgements reduce duplicate and lost writes; pair settings with suitable broker replication and in-sync replica policy.", "Properties p = new Properties();\np.put(\"bootstrap.servers\", \"localhost:9092\");\np.put(\"enable.idempotence\", \"true\");\np.put(\"acks\", \"all\");")
      ],
      sources: ["https://kafka.apache.org/documentation/#gettingStarted", "https://kafka.apache.org/documentation/#producerconfigs"]
    },
    {
      title: "Processing and delivery",
      changes: [
        topic("Process records with Kafka Streams", "Kafka Streams builds stateful processing topologies in the application and supports event-time operations and local state stores.", "StreamsBuilder builder = new StreamsBuilder();\nKStream<String, Order> orders = builder.stream(\"orders\");\norders.filter((key, order) -> order.total() > 100)\n      .to(\"large-orders\");"),
        topic("Use transactions for exactly-once processing", "Exactly-once semantics require transactional producer configuration and read_committed consumers, with appropriate external-system coordination.", "producer.initTransactions();\nproducer.beginTransaction();\nproducer.send(record);\nproducer.sendOffsetsToTransaction(offsets, consumer.groupMetadata());\nproducer.commitTransaction();"),
        topic("Retry and dead-letter failures", "Separate transient retry from poison-message handling, cap retry attempts, and preserve enough metadata for diagnosis.", "new DeadLetterPublishingRecoverer(kafkaTemplate),\nnew DefaultErrorHandler(recoverer, new FixedBackOff(1000L, 3L));"),
        topic("Commit after processing", "Disable automatic commits when processing needs at-least-once behavior; commit only after the record's side effects complete.", "consumer.subscribe(List.of(\"orders\"));\nwhile (running) {\n    var records = consumer.poll(Duration.ofMillis(500));\n    process(records);\n    consumer.commitSync();\n}")
      ],
      sources: ["https://kafka.apache.org/documentation/#semantics", "https://kafka.apache.org/documentation/streams/", "https://kafka.apache.org/documentation/#consumerconfigs"]
    },
    {
      title: "Operations and governance",
      changes: [
        topic("Use Kafka Connect for integrations", "Connectors move data between Kafka and external systems; externalize credentials and monitor task failures and lag.", "curl -X POST http://localhost:8083/connectors \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"name\":\"source\",\"config\":{\"connector.class\":\"...\",\"tasks.max\":\"1\"}}'"),
        topic("Plan consumer-group capacity", "A group can run at most one active consumer per assigned partition. Monitor lag and rebalance behavior before scaling workers.", "kafka-consumer-groups.sh --bootstrap-server localhost:9092 \\\n  --describe --group order-workers"),
        topic("Secure clients with TLS and SASL", "Require authentication and encryption, scope ACLs to the topics and groups each application needs, and rotate credentials.", "security.protocol=SASL_SSL\nsasl.mechanism=SCRAM-SHA-512\nsasl.jaas.config=org.apache.kafka.common.security.scram.ScramLoginModule required username=\"app\" password=\"${KAFKA_PASSWORD}\";"),
        topic("Inspect topic health", "Review partition leadership, replication, and under-replicated partitions to detect availability risks.", "kafka-topics.sh --bootstrap-server localhost:9092 \\\n  --describe --topic orders")
      ],
      sources: ["https://kafka.apache.org/documentation/#connect", "https://kafka.apache.org/documentation/#security", "https://kafka.apache.org/documentation/#basic_ops"]
    }
  ]);

  const databaseSections = [
    ["postgresql", "postgresqlGuide"],
    ["mysql", "mysqlGuide"],
    ["mongodb", "mongodbGuide"],
    ["redis", "redisGuide"],
    ["jpa", "jpaGuide1"]
  ];
  const databaseRootKeys = new Set(databaseSections.map(([rootKey]) => rootKey));
  const databaseGuideKeys = new Set(databaseSections.map(([, guideKey]) => guideKey));
  const databaseChildren = [];

  if (DATA.db) throw new Error("The DB portfolio key is already in use.");
  for (const [rootKey, guideKey] of databaseSections) {
    const history = DATA[rootKey];
    const databaseGuide = DATA[guideKey];
    if (!history || !databaseGuide) {
      throw new Error(`Missing database history or guide data for ${rootKey}.`);
    }
    history.kind = "guide";
    history.sectionFor = "DB";
    history.name = `${history.name} release history`;
    history.sectionTitle = history.name;
    history.itemLabel = "changes";
    databaseGuide.sectionFor = "DB";
    databaseChildren.push([`${rootKey}History`, history], [guideKey, databaseGuide]);
  }

  const databasePortfolio = {
    name: "DB",
    releases: [{
      version: "Database portfolio",
      versionOrder: 1,
      date: "unknown",
      releaseMonth: "overview",
      lts: false,
      changes: [{
        title: "Browse database and ORM sections",
        notes: "This section groups database engines and the JPA / Hibernate persistence stack. Each project keeps its own sourced release history and practical guide; Apache Kafka remains separate as an event-streaming platform.",
        code: "",
        type: "overview"
      }],
      sources: []
    }]
  };

  const entries = Object.entries(DATA);
  const firstDatabaseIndex = entries.findIndex(([key]) => databaseRootKeys.has(key));
  if (firstDatabaseIndex < 0) throw new Error("No database histories were registered.");

  const consumedKeys = new Set([...databaseRootKeys, ...databaseGuideKeys]);
  const orderedEntries = [];
  entries.forEach(([key, value], index) => {
    if (index === firstDatabaseIndex) {
      orderedEntries.push(["db", databasePortfolio], ...databaseChildren);
    }
    if (!consumedKeys.has(key)) orderedEntries.push([key, value]);
  });

  for (const key of Object.keys(DATA)) delete DATA[key];
  for (const [key, value] of orderedEntries) DATA[key] = value;
})();

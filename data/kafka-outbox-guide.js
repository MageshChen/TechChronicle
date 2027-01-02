window.DATA = window.DATA || {};
DATA.kafkaOutboxGuide = {
  "name": "Apache Kafka Outbox Pattern Guide",
  "kind": "guide",
  "sectionFor": "Apache Kafka",
  "sectionTitle": "Outbox pattern with Kafka",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Why the outbox pattern",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "The dual-write problem",
          "notes": "A service often needs to change its database and publish a Kafka event. Those are two separate systems with no shared transaction. If the database commits and the process crashes before the Kafka send, the event is lost. If the Kafka send succeeds and the database transaction rolls back, consumers see an event for a change that never happened. Retrying the send cannot fix the first case once the process is gone, and retrying the database write can double-apply the business change.",
          "code": "@Transactional\npublic void placeOrder(PlaceOrder command) {\n    Order order = Order.place(command);\n    orders.save(order);           // database commit\n    kafkaTemplate.send(\"orders\", order.id(), order.placedEvent());\n    // If this send fails or the JVM crashes, the event is lost.\n    // If Kafka succeeds but the DB commit fails later, the event is a ghost.\n}",
          "type": "topic"
        },
        {
          "title": "How the transactional outbox works",
          "notes": "Write the business change and one or more outbox rows in the same local database transaction. The event is part of the database commit, so it exists if and only if the business change exists. A separate relay reads committed outbox rows and publishes them to Kafka, then marks or deletes them. The application transaction never waits for Kafka; if Kafka is down, the outbox grows and drains later.",
          "code": "BEGIN;\nUPDATE orders\n   SET status = 'PLACED'\n WHERE id = 'o-42';\n\nINSERT INTO outbox\n  (id, aggregatetype, aggregateid, type, payload)\nVALUES\n  ('evt-7f3a', 'Order', 'o-42', 'OrderPlaced',\n   '{\"orderId\":\"o-42\",\"amount\":4999}');\nCOMMIT;\n-- The relay publishes the outbox row to Kafka afterwards.",
          "type": "topic"
        },
        {
          "title": "Guarantees and tradeoffs",
          "notes": "The outbox gives atomicity between local state and the event record, at-least-once delivery to Kafka, eventual consistency for consumers, and isolation from Kafka outages during the business transaction. It does not give exactly-once delivery end to end: a relay can crash after Kafka acknowledges the message but before the outbox row is marked sent. Consumers must deduplicate by event id or use idempotent writes. The outbox table also needs indexes, cleanup and monitoring.",
          "code": "Guarantee: committed business change <=> committed outbox row\nDelivery:  at-least-once (duplicates are possible)\nOrdering:  per aggregate if relay and partition key cooperate\nCost:      extra table, relay/CDC, cleanup, idempotent consumers",
          "type": "topic"
        },
        {
          "title": "Outbox vs Kafka transactions vs CDC",
          "notes": "Kafka transactions and an idempotent producer give exactly-once semantics inside Kafka: consume, produce and commit consumer offsets as one Kafka transaction. They cannot make a JDBC commit and a Kafka send one transaction. Two-phase commit (XA) can span both systems but is fragile and operationally expensive. Change data capture on business tables captures row changes, but consumers then depend on internal table schemas instead of explicit domain events. Outbox plus CDC gives an explicit event table and log-tailing delivery without application polling.",
          "code": "Kafka-only work:       Kafka transactions + idempotent producer + read_committed\nDatabase + Kafka work: transactional outbox (this page)\nBusiness-table replay: CDC on the business tables (schema coupling)\nAvoid:                 dual writes and XA/2PC for routine event publishing",
          "type": "topic"
        }
      ],
      "sources": [
        "https://microservices.io/patterns/data/transactional-outbox.html",
        "https://kafka.apache.org/documentation/#semantics"
      ]
    },
    {
      "version": "Table and relay",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Outbox table design",
          "notes": "Store the event id, aggregate type, aggregate id, event type, JSON/ Avro payload and creation time. The id becomes the event identity used for consumer deduplication. The aggregate id is normally the Kafka message key so events for one aggregate stay ordered. Use column names expected by your relay: Debezium's default EventRouter expects id, aggregatetype, aggregateid, type and payload. Index only what the relay queries, and keep payloads bounded and free of unnecessary personal data.",
          "code": "CREATE TABLE outbox (\n  id            uuid PRIMARY KEY,\n  aggregatetype varchar(100) NOT NULL,\n  aggregateid   varchar(100) NOT NULL,\n  type          varchar(100) NOT NULL,\n  payload       jsonb        NOT NULL,\n  created_at    timestamptz  NOT NULL DEFAULT now(),\n  published_at  timestamptz\n);\n\nCREATE INDEX outbox_pending_idx\n  ON outbox (created_at)\n  WHERE published_at IS NULL;",
          "type": "topic"
        },
        {
          "title": "Write the business row and outbox row atomically",
          "notes": "Use the same transaction, datasource and transaction manager for the business change and the outbox insert. Do not save the outbox row in REQUIRES_NEW, do not send to Kafka before the commit, and do not rely only on an AFTER_COMMIT listener that sends directly to Kafka: a crash after commit and before the listener still loses the event. In Spring, annotate the service method with @Transactional and save both entities through the same transaction. Test that a rollback leaves neither row.",
          "code": "@Service\nclass OrderService {\n    private final OrderRepository orders;\n    private final OutboxRepository outbox;\n\n    @Transactional\n    public void placeOrder(PlaceOrder command) {\n        Order order = Order.place(command);\n        orders.save(order);\n        outbox.save(OutboxEvent.of(\n            \"Order\", order.id(), \"OrderPlaced\", order.payload()));\n    }\n}",
          "type": "topic"
        },
        {
          "title": "Polling publisher relay",
          "notes": "A scheduled worker claims a batch of unpublished rows, sends each record to Kafka with the aggregate id as key, waits for acknowledgement, then marks the row published or deletes it. Use SELECT FOR UPDATE SKIP LOCKED, a processing status or a lease so two relay instances do not normally send the same row. Do not hold a database lock while waiting indefinitely on Kafka; claim rows in a short transaction, publish outside it, then record the outcome. Use retry with backoff and monitor the oldest pending row.",
          "code": "List<OutboxEvent> batch = outbox.claimBatch(100); // short tx: status = PROCESSING\nfor (OutboxEvent event : batch) {\n    try {\n        kafkaTemplate.send(\"orders\", event.aggregateId(), event.payload())\n            .get(10, TimeUnit.SECONDS);\n        outbox.markPublished(event.id());\n    } catch (Exception failure) {\n        outbox.markRetry(event.id(), failure);\n    }\n}",
          "type": "topic"
        },
        {
          "title": "CDC relay with Debezium",
          "notes": "Instead of polling from the application, Debezium can tail the database transaction log through Kafka Connect and transform outbox INSERTs with the Outbox Event Router single message transformation. The connector emits the payload as the Kafka value, uses aggregateid as the message key, and routes to a topic based on aggregatetype. This lowers latency and removes polling load, but adds a connector, replication slot or binlog access, monitoring and schema coordination. The outbox table should receive INSERTs only; clean up old rows separately.",
          "code": "# Kafka Connect / Debezium connector configuration (excerpt)\ntransforms=outbox\ntransforms.outbox.type=io.debezium.transforms.outbox.EventRouter\n\n# Default behavior:\n#   key   = aggregateid\n#   topic = outbox.event.<aggregatetype>\n# Example: aggregatetype = Order -> topic outbox.event.Order",
          "type": "topic"
        }
      ],
      "sources": [
        "https://microservices.io/patterns/data/transactional-outbox.html",
        "https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html"
      ]
    },
    {
      "version": "Delivery and consistency",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "At-least-once delivery and idempotent consumers",
          "notes": "Duplicates are expected: the relay may send to Kafka, crash before marking the outbox row, and resend after restart; a CDC connector may replay records after a disconnect. Kafka's idempotent producer removes duplicates caused by producer retries within a session, but it does not span the database commit and the Kafka send. Consumers must deduplicate with the event id. Record processed event ids in an inbox table in the same transaction as the consumer's state change, or use a naturally idempotent upsert.",
          "code": "CREATE TABLE processed_event (\n  event_id     uuid PRIMARY KEY,\n  consumer     varchar(100) NOT NULL,\n  processed_at timestamptz NOT NULL DEFAULT now()\n);\n\nBEGIN;\nINSERT INTO processed_event (event_id, consumer)\nVALUES ('evt-7f3a', 'billing')\nON CONFLICT (event_id) DO NOTHING;\n-- If no row was inserted, this event is a duplicate: skip the side effect.\n-- Otherwise update billing state in the same transaction, then COMMIT.",
          "type": "topic"
        },
        {
          "title": "Ordering per aggregate",
          "notes": "Kafka preserves order within a partition, not across a topic. Key every event for the same aggregate with the same value, typically the aggregate id, so those events land in one partition. The relay should also preserve creation order for that aggregate: process outbox rows in id/sequence order and avoid sending event 2 while event 1 is still retrying if order matters. Consumer concurrency must respect partition ordering. Include an aggregate version and reject stale events so retries or out-of-order side effects remain visible.",
          "code": "// Same aggregate id -> same partition -> ordered within the partition\nProducerRecord<String, String> record = new ProducerRecord<>(\n    \"orders\",          // topic\n    event.aggregateId(), // key\n    event.payload());\n\nkafkaTemplate.send(record);",
          "type": "topic"
        },
        {
          "title": "Event contract and versioning",
          "notes": "Put an explicit envelope around the payload: eventId, eventType, aggregateId, version, occurredAt and payload. Version the event type when fields change and keep consumers backward compatible during rolling deploys. Do not leak internal table columns into the event by accident. The event id must be generated once when the outbox row is written, not by the relay, otherwise duplicate sends get different ids and consumer deduplication fails.",
          "code": "{\n  \"eventId\": \"7f3a6f40-3f4d-4a5e-9d6a-2a1f5f2c9b10\",\n  \"eventType\": \"OrderPlaced\",\n  \"aggregateId\": \"o-42\",\n  \"version\": 3,\n  \"occurredAt\": \"2027-01-02T10:00:00Z\",\n  \"payload\": { \"orderId\": \"o-42\", \"amount\": 4999 }\n}",
          "type": "topic"
        },
        {
          "title": "Poison events and retries",
          "notes": "An outbox relay retries transient failures such as broker timeouts, but a malformed event or an invalid downstream state will never succeed. Cap producer retries and record attempts, then park or alert on a poison outbox row so it does not block the whole table. On the consumer side, use Spring Kafka error handling with retry topics or a dead-letter topic, and remember that moving one record to a retry topic can break ordering for that aggregate while later records continue. Decide explicitly whether to pause the partition, retry in place with backoff, or fail the consumer.",
          "code": "@Bean\nDefaultErrorHandler errorHandler(DeadLetterPublishingRecoverer recoverer) {\n    return new DefaultErrorHandler(\n        recoverer, new FixedBackOff(500L, 3));\n}\n\n// Outbox relay side: mark retry with nextAttemptAt and attempts++,\n// and alert when a row exceeds the attempt or age threshold.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://kafka.apache.org/documentation/#semantics",
        "https://docs.spring.io/spring-kafka/reference/kafka/transactions.html"
      ]
    },
    {
      "version": "Operating and testing",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Producer settings for durability",
          "notes": "The relay should wait for durable acknowledgement instead of fire-and-forget. Use acks=all and enable.idempotence=true; with replication factor 3, set min.insync.replicas=2 so the broker rejects writes that cannot survive a broker loss. Set delivery.timeout.ms and a bounded send timeout so a stuck Kafka cluster does not hold relay workers forever. Do not enable Kafka transactions for the relay unless you are doing a Kafka-only consume-transform-produce flow; a transaction cannot include the database outbox insert.",
          "code": "acks=all\nenable.idempotence=true\ndelivery.timeout.ms=30000\nrequest.timeout.ms=10000\n\n# Topic/broker durability:\nreplication.factor=3\nmin.insync.replicas=2",
          "type": "topic"
        },
        {
          "title": "Monitoring, cleanup, and backlog control",
          "notes": "Treat the outbox table as a queue with service-level signals: pending row count, age of the oldest pending row, publish rate, failure count and retry count. Alert on oldest pending age because that directly measures end-to-end event delay. Delete or archive published rows in bounded batches and keep the partial index small; in PostgreSQL, large deletes create bloat and need vacuum planning. If Kafka is unavailable, the backlog grows in the database, so watch database disk and apply backpressure rather than letting the table grow forever.",
          "code": "-- Batch cleanup of published rows (run periodically)\nDELETE FROM outbox\nWHERE id IN (\n  SELECT id FROM outbox\n  WHERE published_at < now() - interval '7 days'\n  ORDER BY created_at\n  LIMIT 1000\n);",
          "type": "topic"
        },
        {
          "title": "Testing the failure windows",
          "notes": "Test the database transaction and the relay separately. Verify that a business rollback leaves no outbox row and a commit always leaves one. Simulate a crash after the Kafka send but before the published mark: the consumer must receive the duplicate and ignore it. Stop Kafka or the relay and verify the business write still succeeds and the backlog drains later. Test concurrent relay instances, poison rows, late/out-of-order events and schema upgrades. Testcontainers with the real database and Kafka is more useful here than mocking KafkaTemplate.",
          "code": "Failure test checklist:\n[ ] DB transaction rolls back -> no outbox row and no Kafka event\n[ ] Relay dies after send, before mark -> duplicate arrives, consumer dedupes\n[ ] Kafka down -> orders still commit; outbox backlog drains on recovery\n[ ] Two relay pods -> no row lost; duplicates are tolerated\n[ ] Poison outbox row -> retries are capped and alert fires\n[ ] Replayed old event -> stale aggregate version is ignored",
          "type": "topic"
        },
        {
          "title": "When to use the outbox pattern",
          "notes": "Use the outbox when one service owns database state and must reliably publish domain events, especially when Kafka availability should not fail the business transaction. Do not add it when the operation only writes to Kafka: Kafka transactions or an idempotent producer are simpler. Event sourcing can replace outbox when events are the source of truth, but that is a larger architectural change. Plain CDC on business tables is lighter when consumers only need row changes, but the outbox keeps an explicit, versioned domain-event contract under your control.",
          "code": "Need DB change + event together?        -> transactional outbox\nNeed exactly-once within Kafka only?   -> Kafka transactions + idempotence\nNeed row-level replication/reporting?   -> CDC on business tables\nEvents are the source of truth?         -> event sourcing",
          "type": "topic"
        }
      ],
      "sources": [
        "https://kafka.apache.org/documentation/#producerconfigs",
        "https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html"
      ]
    }
  ]
};

window.DATA = window.DATA || {};
DATA.microservices = {
  "name": "Microservices",
  "sectionTitle": "Microservices guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Core concepts",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Independent services and bounded contexts",
          "notes": "Microservices split a system into small, independently deployable services aligned around business capabilities (bounded contexts). Teams can build, scale, and release each service on its own cadence.",
          "type": "Concept"
        },
        {
          "title": "Database per service",
          "notes": "Each microservice owns its own data store and schema rather than sharing a single database. Other services read or modify that data only through APIs or events, preserving loose coupling.",
          "type": "Concept"
        },
        {
          "title": "Communication styles",
          "notes": "Services communicate synchronously (REST, gRPC) for immediate request/response calls, or asynchronously through a message broker (such as Kafka) to decouple producers and consumers.",
          "type": "Concept"
        },
        {
          "title": "Distributed patterns and reliability",
          "notes": "Because network calls fail and transactions span multiple databases, microservices rely on patterns such as Saga, Transactional Outbox, Circuit Breaker, Retries with backoff, Idempotency, and distributed tracing. Use the Microservices section dropdown to open specific pattern guides.",
          "type": "Concept"
        }
      ],
      "sources": [
        "https://microservices.io/patterns/microservices.html"
      ]
    }
  ]
};
DATA.microservicesSaga = {
  "name": "Saga pattern",
  "kind": "guide",
  "sectionFor": "Microservices",
  "sectionTitle": "Saga pattern",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Saga pattern",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "7 topics",
      "changes": [
        {
          "title": "Why sagas (no two-phase commit)",
          "notes": "Microservices avoid distributed two-phase commit (2PC) because each service owns and commits to its own database. You cannot roll back a transaction that is already committed, so you undo it with a new compensating transaction. For example, if payment succeeds but inventory reservation fails, you issue a refund.",
          "code": "Local TX 1 (commit) -> Local TX 2 (commit) -> Local TX 3 (fail)\nCompensate TX 2 (undo) <- Compensate TX 1 (undo)",
          "type": "Pattern"
        },
        {
          "title": "Order flow example",
          "notes": "A typical e-commerce order spans multiple services. Each forward step has a matching compensation that runs in reverse order if a later step fails.",
          "code": "Happy path:\n  1. Create order\n  2. Reserve inventory\n  3. Charge payment\n  4. Ship order\n\nIf payment fails:\n  -> Release inventory\n  -> Cancel order",
          "type": "Pattern"
        },
        {
          "title": "Choreography vs orchestration",
          "notes": "Sagas come in two styles. Choreography has services react to each other's events over a broker such as Kafka with no central controller—simple for small flows, but hard to follow as the flow grows. Orchestration uses a central orchestrator to invoke each service and trigger compensations on failure—easier to track and debug. Common orchestration tools include Camunda, Temporal, and Axon.",
          "code": "Choreography (events, no controller):\n  Order -> [OrderCreated] -> Inventory -> [Reserved] -> Payment\n\nOrchestration (central controller):\n  Orchestrator -> Order\n  Orchestrator -> Inventory\n  Orchestrator -> Payment (fails -> triggers compensations)",
          "type": "Pattern"
        },
        {
          "title": "Idempotency and retries",
          "notes": "Messages and commands can be delivered more than once, so every saga step and every compensation must be idempotent and safely retryable. Deduplicate by a unique key (such as orderId + step) so replays never double-charge or double-refund.",
          "code": "// Same compensation delivered twice must have the same effect:\nrefund(orderId, idempotencyKey) // second call is a safe no-op",
          "type": "Pattern"
        },
        {
          "title": "Reliable messaging with the outbox pattern",
          "notes": "Use the transactional outbox pattern so a service's database update and its outgoing event cannot get out of sync. Write business data and the event row in the same local DB transaction, then relay the event to Kafka asynchronously. See also the Apache Kafka Outbox Pattern guide in TechChronicle.",
          "code": "BEGIN LOCAL TRANSACTION\n  INSERT INTO orders (...);\n  INSERT INTO outbox (event_type, payload, status);\nCOMMIT\n// Relay publishes outbox rows to Kafka reliably",
          "type": "Pattern"
        },
        {
          "title": "Trade-offs and non-undoable steps",
          "notes": "Sagas provide eventual consistency rather than instant ACID isolation, so other services may briefly observe partial state. Reduce the impact with an explicit \"pending\" status and careful step ordering. Some actions cannot be truly undone (such as sending an email); put them last, or compensate with a follow-up action like a correction email.",
          "code": "Mitigations:\n  - Use explicit PENDING / COMPENSATING states\n  - Order low-risk checks before hard-to-undo steps\n  - Put irreversible side effects (e.g. email) last\n  - Compensate irreversible actions with follow-ups (correction email)",
          "type": "Pattern"
        },
        {
          "title": "Sample interview answer and follow-up",
          "notes": "Stronger sample answer: \"A saga manages a business transaction across services as a sequence of local transactions. If one step fails, compensating transactions undo the earlier steps. I'd use orchestration for complex flows and choreography for simple ones. Every step and compensation is idempotent, and I publish events through an outbox. The trade-off is eventual consistency.\" Follow-up to prepare: what happens if the compensation itself fails? Retry with backoff, route exhausted failures to a dead-letter queue, alert for manual reconciliation, and keep the saga state visible.",
          "code": "If compensation fails:\n  1. Retry with exponential backoff (safe because idempotent)\n  2. Persist saga state (e.g. COMPENSATION_FAILED)\n  3. Send to DLQ + alert on-call for manual intervention / reconciliation",
          "type": "Interview"
        }
      ],
      "sources": [
        "https://microservices.io/patterns/data/saga.html",
        "https://microservices.io/patterns/data/transactional-outbox.html"
      ]
    }
  ]
};

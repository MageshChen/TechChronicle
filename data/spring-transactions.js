window.DATA = window.DATA || {};
DATA.springTransactions = {
  "name": "Spring Transactions",
  "kind": "guide",
  "sectionFor": "Spring",
  "sectionTitle": "Spring Transactions guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "@Transactional fundamentals",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "How @Transactional works (proxies)",
          "notes": "Spring wraps your bean in a proxy. Before the method runs, the proxy opens a transaction context; after it finishes, it commits or rolls back. PlatformTransactionManager performs the actual begin, commit, and rollback work.",
          "code": "Caller -> Spring Proxy -> begin transaction\n                       -> target method runs\n                       -> commit or rollback (PlatformTransactionManager)",
          "type": "Core"
        },
        {
          "title": "readOnly = true is a hint, not a hard block",
          "notes": "readOnly = true tells Spring and the database that the transaction is intended for reading, which improves performance and shows intent. It is not guaranteed to reject writes: Hibernate skips dirty checking and flushing so changes are usually just not saved. Some databases do reject writes, but you should not rely on that.",
          "code": "@Transactional(readOnly = true)\npublic OrderView findOrder(Long id) {\n    return orderRepository.findById(id).map(OrderView::from).orElseThrow();\n}",
          "type": "Core"
        },
        {
          "title": "Rollback rules",
          "notes": "By default, Spring rolls back only on unchecked exceptions (RuntimeException and Error). Checked exceptions still commit unless you configure rollbackFor = Exception.class.",
          "code": "// Default: rolls back on RuntimeException & Error only\n@Transactional\npublic void process() { ... }\n\n// Also roll back on checked exceptions\n@Transactional(rollbackFor = Exception.class)\npublic void processWithChecked() throws IOException { ... }",
          "type": "Core"
        },
        {
          "title": "Propagation levels",
          "notes": "REQUIRED is the default: it joins an existing transaction or starts a new one. REQUIRES_NEW suspends the current transaction and starts an independent one. NESTED uses savepoints. Other options include SUPPORTS, MANDATORY, and NEVER.",
          "code": "@Transactional(propagation = Propagation.REQUIRED)     // default: join or create\n@Transactional(propagation = Propagation.REQUIRES_NEW) // suspend current, start new\n@Transactional(propagation = Propagation.NESTED)       // savepoint inside current\n// Also: SUPPORTS, MANDATORY, NEVER",
          "type": "Core"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html"
      ]
    },
    {
      "version": "Isolation, pitfalls & interview",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Isolation levels",
          "notes": "Isolation levels such as READ_COMMITTED, REPEATABLE_READ, and SERIALIZABLE control what concurrent transactions can see (dirty reads, non-repeatable reads, phantom reads). The default depends on the underlying database.",
          "code": "@Transactional(isolation = Isolation.READ_COMMITTED)\n@Transactional(isolation = Isolation.REPEATABLE_READ)\n@Transactional(isolation = Isolation.SERIALIZABLE)\n// Default (Isolation.DEFAULT) uses the database's default",
          "type": "Core"
        },
        {
          "title": "Pitfalls: proxies and exception handling",
          "notes": "Self-invocation (calling a @Transactional method from another method in the same class) bypasses the proxy, so no transaction starts. Private or final methods cannot be intercepted by proxies, so make transactional methods public. Swallowing exceptions inside a catch block prevents the proxy from seeing the failure and rolling back. Remember that checked exceptions do not roll back by default.",
          "code": "// Pitfall 1: self-invocation bypasses proxy\npublic void outer() { this.inner(); } // @Transactional on inner() is ignored\n\n// Pitfall 2: non-public / final methods cannot be proxied\n// Pitfall 3: catching & swallowing exception skips rollback\n// Pitfall 4: checked exceptions commit unless rollbackFor is set",
          "type": "Pitfall"
        },
        {
          "title": "Pitfalls: lazy loading, connections, and threads",
          "notes": "Accessing lazy-loaded JPA associations outside a transaction throws LazyInitializationException. Long transactions that hold a database connection while making remote HTTP/RPC calls hurt throughput and exhaust connection pools. Because the transaction context is bound to the current thread, newly spawned threads do not participate in it.",
          "code": "// Keep remote calls OUTSIDE @Transactional:\nvar quote = pricingClient.fetchQuote(orderId); // no DB connection held\nsaveOrderWithQuote(orderId, quote);            // short @Transactional method\n\n// Threads spawned inside a transaction do NOT inherit the transaction.",
          "type": "Pitfall"
        },
        {
          "title": "Sample interview answer and follow-up",
          "notes": "Stronger sample answer: \"@Transactional works through a Spring proxy that starts a transaction before the method and commits or rolls back afterward. By default it rolls back only on unchecked exceptions. REQUIRED propagation joins an existing transaction, and REQUIRES_NEW starts a separate one. readOnly is an optimization hint. Common pitfalls are self-invocation, swallowed exceptions, and non-public methods.\" Follow-up to prepare: what happens if a REQUIRES_NEW method is called from inside another transaction and then fails? The inner transaction rolls back independently; if the exception propagates out and is not caught, the outer transaction rolls back too. If the outer transaction catches it, the outer transaction can still commit.",
          "code": "Outer (TX 1) calls Inner (REQUIRES_NEW -> TX 2):\n  TX 2 fails -> TX 2 rolls back.\n  - Exception uncaught in TX 1 -> TX 1 also rolls back.\n  - Exception caught in TX 1   -> TX 1 can still commit.",
          "type": "Interview"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/applying-more-than-just-tx-advice.html"
      ]
    },
    {
      "version": "REQUIRES_NEW deep dive",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "6 topics",
      "changes": [
        {
          "title": "Independent lifecycle and exception propagation",
          "notes": "REQUIRES_NEW suspends the outer transaction and runs the inner method in a separate transaction with its own connection. If the inner fails, only the inner rolls back—the outer can carry on and commit, but only if the outer method catches the exception. If the exception is not caught and is a RuntimeException, it propagates out of the outer method and rolls back the outer transaction too.",
          "code": "Outer (TX 1) calls Inner (REQUIRES_NEW -> TX 2):\n  TX 2 throws RuntimeException -> TX 2 rolls back.\n  - Uncaught in TX 1 -> propagates out -> TX 1 ALSO rolls back.\n  - Caught in TX 1   -> isolated -> TX 1 can continue and commit.",
          "type": "Core"
        },
        {
          "title": "Independent commit (audit logs)",
          "notes": "The inner transaction commits on its own. If the inner method succeeds and the outer transaction fails later, the inner changes stay committed and are not rolled back with the outer. This is why REQUIRES_NEW is commonly used for audit logs or saving a failed-attempt record even when the main transaction rolls back.",
          "code": "Outer (TX 1) calls AuditService.recordAttempt() (REQUIRES_NEW -> TX 2):\n  TX 2 succeeds -> commits immediately.\n  TX 1 fails later -> TX 1 rolls back.\n  Result: audit row remains committed in DB.",
          "type": "Use case"
        },
        {
          "title": "Self-invocation applies here too",
          "notes": "If the REQUIRES_NEW method is in the same class and called via this.method(), the Spring proxy is bypassed and it simply joins the outer transaction. Put the REQUIRES_NEW method in a separate Spring bean.",
          "code": "// Wrong: same class bypasses proxy -> joins outer TX\n// Right: move to a separate bean (e.g. AuditService) and inject it",
          "type": "Pitfall"
        },
        {
          "title": "Two connections at once (pool exhaustion)",
          "notes": "The outer transaction keeps holding its database connection while suspended, and the inner transaction borrows a second connection from the pool. Under high load, this can exhaust the connection pool and cause a deadlock when all threads hold one connection waiting for a second.",
          "code": "Pool size = N, concurrent requests = N:\n  Every thread holds 1 connection (outer TX)\n  and waits for a 2nd connection (REQUIRES_NEW) -> pool deadlock",
          "type": "Pitfall"
        },
        {
          "title": "Visibility and row-locking risk",
          "notes": "Because the inner transaction is separate, it cannot see the outer transaction's uncommitted changes. It can also block (or deadlock) if it tries to update or lock rows that the outer transaction has already locked.",
          "code": "Outer (TX 1) locks row id=42 (uncommitted).\nInner (TX 2, REQUIRES_NEW) tries to update row id=42:\n  -> cannot see TX 1's changes\n  -> waits on TX 1's lock (TX 1 is waiting for TX 2 -> deadlock!)",
          "type": "Pitfall"
        },
        {
          "title": "Short interview answer",
          "notes": "\"REQUIRES_NEW suspends the outer transaction and starts an independent one. If it fails, it rolls back alone, and the outer transaction survives if I catch the exception. If the inner one commits, it stays committed even if the outer one rolls back later. I use it for things like audit logging, and I watch for connection pool exhaustion.\"",
          "type": "Interview"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html"
      ]
    }
  ]
};

window.DATA = window.DATA || {};
DATA.caching = {
  "name": "Caching",
  "sectionTitle": "Caching guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Core concepts",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Why caching matters",
          "notes": "Caching stores frequently read data in faster memory so repeated requests avoid expensive database queries or remote calls, reducing latency and load on backing stores.",
          "type": "Concept"
        },
        {
          "title": "Local vs. distributed cache",
          "notes": "An in-process local cache (such as Caffeine) is fast but isolated to one app instance. A distributed cache (such as Redis) is shared across all instances so every node sees the same entries.",
          "type": "Concept"
        },
        {
          "title": "TTL and invalidation",
          "notes": "Combine TTL expiration with explicit eviction or updates when source data changes. Use the Caching section dropdown to open technology-specific guides such as Redis.",
          "type": "Concept"
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/develop/use/patterns/"
      ]
    }
  ]
};
DATA.cachingRedis = {
  "name": "Redis",
  "kind": "guide",
  "sectionFor": "Caching",
  "sectionTitle": "Redis caching guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Core Redis caching",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "Distributed cache and TTL",
          "notes": "Redis acts as a shared distributed cache: every instance of the application reads the same data. Setting a TTL makes entries expire automatically, after which the next read goes to the database and fetches fresh data.",
          "code": "SET user:42 '{\"name\":\"Alice\"}' EX 300   # expires in 300s\nGET user:42",
          "type": "Core"
        },
        {
          "title": "Cache vs. messaging (not a source of truth)",
          "notes": "A cache speeds up reads of data that lives in a database—such as user profiles, product details, or configuration. Sending an email or SMS after a transaction succeeds is better done with events (Kafka, or Redis Pub/Sub or Streams) rather than polling a cache. Never use the cache as the source of truth for a payment result.",
          "code": "Good to cache: user profiles, product details, config\nUse events (Kafka / Redis Streams): send email, SMS, async workflows\nDo NOT use as source of truth: payment results, ledger balances",
          "type": "Core"
        },
        {
          "title": "Cache-aside pattern",
          "notes": "Cache-aside is the most common caching pattern. The app checks Redis first; on a miss it queries the database, stores the result in Redis with a TTL, and returns it. In Spring, @Cacheable, @CacheEvict, and @CachePut implement this cleanly.",
          "code": "@Cacheable(value = \"users\", key = \"#id\")\npublic UserDto getUser(Long id) {\n    return userRepository.findById(id).map(UserDto::from).orElseThrow();\n}\n\n@CacheEvict(value = \"users\", key = \"#id\")\npublic void updateUser(Long id, UpdateUserRequest req) { ... }\n\n@CachePut(value = \"users\", key = \"#result.id\")\npublic UserDto saveUser(UserDto dto) { ... }",
          "type": "Pattern"
        },
        {
          "title": "Preventing stale data",
          "notes": "Relying on TTL alone means users can see stale data until the entry expires. Pair a short TTL with explicit eviction or cache update whenever the underlying database record changes.",
          "code": "// Best practice:\n// 1. Short TTL as a safety net\n// 2. Evict (@CacheEvict) or refresh on write",
          "type": "Core"
        },
        {
          "title": "Write strategies: write-through vs. write-behind",
          "notes": "Write-through updates the cache and the database together on each write, keeping them aligned at the cost of write latency. Write-behind (write-back) writes to the cache first and flushes to the database asynchronously later—faster, but riskier if the cache fails before flushing.",
          "code": "Write-through: App -> Cache + DB (consistent, slower writes)\nWrite-behind:  App -> Cache -> async DB flush (faster, data-loss risk)",
          "type": "Pattern"
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/develop/use/patterns/",
        "https://docs.spring.io/spring-framework/reference/integration/cache.html"
      ]
    },
    {
      "version": "Failure modes, HA & interview",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "6 topics",
      "changes": [
        {
          "title": "Cache stampede",
          "notes": "A cache stampede happens when a hot key expires and many concurrent requests hit the database at once to rebuild it. Mitigate it with a lock around cache rebuild, random jitter on TTLs so keys don't expire together, or proactively refreshing before expiry.",
          "code": "int ttlSeconds = 300 + random.nextInt(60); // jitter: 300–359s\n// Or acquire a short rebuild lock before querying the DB",
          "type": "Pitfall"
        },
        {
          "title": "Cache penetration",
          "notes": "Cache penetration occurs when repeated requests look up keys that do not exist in either the cache or the database, forcing every request to hit the DB. Cache a \"not found\" marker briefly with a short TTL, or check existence with a Bloom filter first.",
          "code": "// On DB miss:\n//   Store sentinel value (e.g. \"__NULL__\") with short TTL (e.g. 30s)\n// Or filter nonexistent keys using a Bloom filter",
          "type": "Pitfall"
        },
        {
          "title": "Hot keys and memory management",
          "notes": "Configure a maxmemory limit and an eviction policy such as allkeys-lru so Redis does not run out of memory and fail writes when it fills up.",
          "code": "maxmemory 2gb\nmaxmemory-policy allkeys-lru",
          "type": "Ops"
        },
        {
          "title": "Availability and graceful fallback",
          "notes": "Use Redis replication with Sentinel for failover, or Redis Cluster for sharding and scale. Design the application to survive a Redis outage by falling back to the database instead of crashing requests.",
          "code": "High availability:\n  - Replication + Sentinel (automatic failover)\n  - Redis Cluster (sharding across nodes)\n\nResilience:\n  try Redis -> on timeout/error, log & fall back to DB",
          "type": "Ops"
        },
        {
          "title": "Idempotency keys and short-lived locks",
          "notes": "Redis supports atomic conditional writes with SET key value NX EX 60, making it useful for storing idempotency keys and short-lived distributed locks.",
          "code": "# Set only if key does not exist (NX), expire in 60s (EX 60)\nSET idemp:order:901 \"processing\" NX EX 60",
          "type": "Pattern"
        },
        {
          "title": "Short interview answer",
          "notes": "\"I use Redis as a shared cache with the cache-aside pattern. Data is stored with a TTL, and I evict the entry when the source data changes. I guard against stampedes with TTL jitter and locking. I don't use the cache as the source of truth, and the app falls back to the database if Redis is unavailable.\"",
          "type": "Interview"
        }
      ],
      "sources": [
        "https://redis.io/docs/latest/develop/reference/eviction/",
        "https://redis.io/docs/latest/commands/set/"
      ]
    }
  ]
};

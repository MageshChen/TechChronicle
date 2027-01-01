window.DATA = window.DATA || {};
DATA.javaconcurrency = {
  "name": "Java Concurrency",
  "kind": "guide",
  "sectionTitle": "Concurrency guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Fundamentals",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Concurrency vs parallelism",
          "notes": "Concurrency lets tasks make progress over overlapping periods. Parallelism executes work simultaneously when hardware and scheduling allow.",
          "code": "Concurrent: A A · B B · A\nParallel:   A A A A\n            B B B B",
          "type": "topic"
        },
        {
          "title": "Threads and task execution",
          "notes": "A Thread represents an execution thread. Prefer an executor when managing multiple tasks and their lifecycle.",
          "code": "Thread worker = new Thread(() -> System.out.println(\"Working\"));\nworker.start();\nworker.join(); // Handle InterruptedException in the caller",
          "type": "topic"
        },
        {
          "title": "Race conditions",
          "notes": "A read-modify-write operation such as count++ can interleave across threads. Protect shared mutable state or use atomic operations.",
          "code": "class Counter {\n    private int count;\n    synchronized void increment() { count++; }\n    synchronized int value() { return count; }\n}",
          "type": "topic"
        },
        {
          "title": "Visibility and happens-before",
          "notes": "The Java memory model defines when writes become visible across threads. A volatile write happens-before a subsequent read of that field. Incrementing a volatile field is still not atomic.",
          "code": "class Worker {\n    private volatile boolean running = true;\n    void stop() { running = false; }\n    void run() { while (running) Thread.onSpinWait(); }\n}\n// Illustrative visibility example; prefer blocking coordination for long waits.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/core/concurrency.html",
        "https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html",
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html"
      ]
    },
    {
      "version": "Utilities",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "6 topics",
      "changes": [
        {
          "title": "Executors",
          "notes": "ExecutorService separates task submission from execution. A fixed pool limits concurrent worker threads. Close the service when finished.",
          "code": "try (var pool = java.util.concurrent.Executors.newFixedThreadPool(2)) {\n    var result = pool.submit(() -> 20 + 22);\n    System.out.println(result.get()); // 42\n}\n// Java 21+; handle checked exceptions in the caller.",
          "type": "topic"
        },
        {
          "title": "Virtual threads",
          "notes": "Java 21 finalized virtual threads. They are useful for many tasks that spend time waiting. CPU-bound work still needs CPU capacity.",
          "code": "try (var tasks = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {\n    var result = tasks.submit(() -> \"Done\");\n    System.out.println(result.get());\n}\n// Java 21+; handle checked exceptions in the caller.",
          "type": "topic"
        },
        {
          "title": "Atomic variables",
          "notes": "Atomic classes provide atomic operations on individual values. Compound invariants spanning several values may require a lock.",
          "code": "var count = new java.util.concurrent.atomic.AtomicInteger();\nint next = count.incrementAndGet();",
          "type": "topic"
        },
        {
          "title": "Locks",
          "notes": "ReentrantLock provides explicit locking with additional features such as timed acquisition. Release an acquired lock in a finally block.",
          "code": "var lock = new java.util.concurrent.locks.ReentrantLock();\nlock.lock();\ntry {\n    // Update shared state\n} finally {\n    lock.unlock();\n}",
          "type": "topic"
        },
        {
          "title": "CompletableFuture",
          "notes": "A CompletableFuture represents an eventual result and supports composition. Choose an appropriate executor for blocking work.",
          "code": "var result = java.util.concurrent.CompletableFuture\n    .supplyAsync(() -> 21)\n    .thenApply(n -> n * 2);\nSystem.out.println(result.join()); // 42",
          "type": "topic"
        },
        {
          "title": "Coordination",
          "notes": "CountDownLatch lets one or more threads wait for a set number of events. A Semaphore limits access to a fixed number of permits.",
          "code": "var ready = new java.util.concurrent.CountDownLatch(1);\nnew Thread(ready::countDown).start();\nready.await(); // Handle InterruptedException",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/core/concurrency.html",
        "https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html",
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html"
      ]
    },
    {
      "version": "Choosing an approach",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2 topics",
      "changes": [
        {
          "title": "Shared state vs message passing",
          "notes": "Immutable values and queues can simplify coordination. A blocking queue supports producer-consumer workflows.",
          "code": "var queue = new java.util.concurrent.ArrayBlockingQueue<String>(10);\nqueue.put(\"work\");\nString task = queue.take();\n// Handle InterruptedException in the caller.",
          "type": "topic"
        },
        {
          "title": "Deadlock and interruption",
          "notes": "Deadlock can occur when threads wait in a cycle for locks. Acquire multiple locks in a consistent order. Interruption is a cooperative cancellation signal.",
          "code": "Thread task = new Thread(() -> {\n    try {\n        Thread.sleep(1000);\n    } catch (InterruptedException e) {\n        Thread.currentThread().interrupt();\n    }\n});\ntask.start();\ntask.interrupt();",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/core/concurrency.html",
        "https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html",
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html"
      ]
    }
  ]
};

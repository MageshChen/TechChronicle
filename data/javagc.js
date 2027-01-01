window.DATA = window.DATA || {};
DATA.javaGC = {
  "name": "Java Garbage Collection",
  "kind": "guide",
  "sectionTitle": "Garbage collection guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Fundamentals",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Reachability and GC roots",
          "notes": "Objects reachable from roots such as active thread stacks and static references remain live. Unreachable objects become eligible for collection. Eligibility does not guarantee immediate reclamation.",
          "code": "GC root → reference → live object\n                     ↘ another live object\n\nUnreachable object → eligible for collection",
          "type": "GC"
        },
        {
          "title": "Heap generations",
          "notes": "Many collectors exploit the observation that most objects die young. Young objects that survive collections may be promoted. The exact layout depends on the collector.",
          "code": "Young allocation → young collection\n                 → survivor or reclamation\nSurviving objects → possible promotion",
          "type": "GC"
        },
        {
          "title": "Collection phases",
          "notes": "Collectors identify live objects and reclaim space. Depending on the algorithm, they may move objects to reduce fragmentation or copy survivors into another space.",
          "code": "Mark: identify live objects\nReclaim: recover space from dead objects\nCompact or copy: move live objects when needed",
          "type": "GC"
        },
        {
          "title": "Stop-the-world pauses",
          "notes": "Application threads are paused during certain GC operations. Concurrent collectors perform much of their work alongside the application, but can still have pauses.",
          "code": "Application: running ── pause ── running\nGC:                  work",
          "type": "GC"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html",
        "https://docs.oracle.com/en/java/javase/21/gctuning/available-collectors.html",
        "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html",
        "https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html"
      ]
    },
    {
      "version": "Collectors",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "Serial GC",
          "notes": "Uses a single GC worker for collection work. It can suit small heaps and simple workloads where pauses are acceptable.",
          "code": "java -XX:+UseSerialGC -jar app.jar",
          "type": "GC"
        },
        {
          "title": "Parallel GC",
          "notes": "Uses multiple workers for stop-the-world collection and emphasizes throughput. Measure pause times as well as total throughput.",
          "code": "java -XX:+UseParallelGC -jar app.jar",
          "type": "GC"
        },
        {
          "title": "G1 GC",
          "notes": "Divides the heap into regions and collects selected regions to balance throughput with pause-time goals. G1 is the default on many HotSpot configurations.",
          "code": "java -XX:+UseG1GC -jar app.jar",
          "type": "GC"
        },
        {
          "title": "ZGC",
          "notes": "Performs much of its work concurrently and targets low pause times. Evaluate CPU and memory overhead under your actual workload.",
          "code": "java -XX:+UseZGC -jar app.jar",
          "type": "GC"
        },
        {
          "title": "Shenandoah GC",
          "notes": "A low-pause collector that performs concurrent work including evacuation. Availability depends on the JDK distribution and build.",
          "code": "java -XX:+UseShenandoahGC -jar app.jar",
          "type": "GC"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html",
        "https://docs.oracle.com/en/java/javase/21/gctuning/available-collectors.html",
        "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html",
        "https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html"
      ]
    },
    {
      "version": "Diagnostics",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "GC logging",
          "notes": "Unified JVM logging can show collection events and timing. Use logs to investigate pause frequency and heap occupancy.",
          "code": "java -Xlog:gc* -jar app.jar",
          "type": "GC"
        },
        {
          "title": "Memory retention",
          "notes": "A Java memory leak can occur when objects remain reachable after they are no longer needed. Compare heap histograms over time and inspect retention paths when growth persists.",
          "code": "// Example of unintended retention\nclass EventHistory {\n    private final java.util.List<String> events =\n        new java.util.ArrayList<>();\n    void record(String event) { events.add(event); }\n    // Bound or clear the history when appropriate.\n}",
          "type": "GC"
        },
        {
          "title": "Heap dumps and histograms",
          "notes": "A histogram summarizes object counts and sizes by class. A heap dump captures object references for deeper analysis. These operations can pause the application and dumps can contain application data.",
          "code": "jcmd <pid> GC.class_histogram\njcmd <pid> GC.heap_dump filename=heap.hprof",
          "type": "GC"
        },
        {
          "title": "GC tuning",
          "notes": "Start with representative measurements of throughput, latency and memory usage. Adjust heap limits or pause goals incrementally and compare results.",
          "code": "java -Xms512m -Xmx2g -XX:+UseG1GC \\\n  -XX:MaxGCPauseMillis=200 -Xlog:gc -jar app.jar",
          "type": "GC"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html",
        "https://docs.oracle.com/en/java/javase/21/gctuning/available-collectors.html",
        "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html",
        "https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html"
      ]
    }
  ]
};

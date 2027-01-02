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
    },
    {
      "version": "Troubleshooting runbook",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "8 topics",
      "changes": [
        {
          "title": "1. Confirm the problem with metrics",
          "notes": "Start with JVM metrics in Prometheus/Grafana or Micrometer before changing flags. Live heap usage that keeps climbing after each full GC strongly points to a memory leak. Heap usage that drops back down to a steady baseline points to something else, such as high allocation pressure or an undersized heap.",
          "code": "Post-full-GC heap trend:\n  Sawtooth climbing up  -> likely memory leak (retention)\n  Flat baseline after GC -> likely allocation pressure / sizing",
          "type": "GC"
        },
        {
          "title": "2. Enable and read GC logs",
          "notes": "Turn on unified GC logging to inspect pause times, how often collections run, and how much memory each cycle frees. Upload or open the log in tools like GCEasy or GCViewer to spot trends quickly.",
          "code": "java -Xlog:gc*:file=gc.log -jar app.jar\n# Optional rotation for long-running services:\n# -Xlog:gc*:file=gc.log:time,uptime,level,tags:filecount=5,filesize=20m",
          "type": "GC"
        },
        {
          "title": "3. Capture heap and thread dumps",
          "notes": "Take a heap dump on demand with jcmd or configure automatic capture on OutOfMemoryError. For thread dumps, capture 3 or 4 snapshots a few seconds apart and compare them to spot blocked or looping threads. Caution: a heap dump pauses the JVM (and can contain sensitive in-memory data), so be careful running it on a live production instance—consider draining traffic from one node or taking a lighter class histogram first.",
          "code": "# Heap dump (pauses the JVM — use with care in production)\njcmd <pid> GC.heap_dump file.hprof\n\n# Automatic heap dump on OOM\n-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/var/dumps\n\n# Thread dumps (take 3–4 snapshots a few seconds apart)\njstack <pid> > thread-1.txt\njcmd <pid> Thread.print > thread-2.txt",
          "type": "GC"
        },
        {
          "title": "4. Analyze the heap dump",
          "notes": "Open the .hprof file in Eclipse MAT or VisualVM. Inspect the dominator tree to find the largest retained objects, then trace the \"path to GC roots\" to see exactly what reference chain is keeping them alive.",
          "code": "Analysis checklist:\n  1. Dominator Tree -> sort by Retained Heap\n  2. Largest suspects -> Path to GC Roots (exclude weak/soft refs)\n  3. Identify the owner holding the unexpected reference",
          "type": "GC"
        },
        {
          "title": "5. Common memory leak causes",
          "notes": "Most Java leaks come from unintended long-lived references rather than JVM bugs. Look first for static collections that only grow, unbounded caches with no eviction policy, listeners or ThreadLocal values that are never removed, unclosed resources (streams, connections, executors), and classloader leaks on redeploy.",
          "code": "// Common leak patterns to audit:\n// - static Map/List that only adds entries\n// - Cache without maxSize / TTL eviction\n// - Event listeners or ThreadLocal never calling remove()\n// - Unclosed IO/JDBC/HTTP resources\n// - Classloader retained by threads, drivers, or singletons",
          "type": "GC"
        },
        {
          "title": "6. Profile in production",
          "notes": "Use low-overhead continuous profilers in production to pinpoint allocation hot spots without stopping the world like a heap dump. Java Flight Recorder (JFR) is built into the JDK, and async-profiler is a strong alternative for CPU and allocation flame graphs.",
          "code": "# Start a 60-second JFR recording\njcmd <pid> JFR.start name=alloc duration=60s filename=recording.jfr\n\n# async-profiler allocation profile (example)\n./asprof -e alloc -d 60 -f alloc.html <pid>",
          "type": "GC"
        },
        {
          "title": "7. Fixes for GC pauses",
          "notes": "Once you have data, reduce allocation churn (for example, avoid creating large numbers of short-lived temporary objects in hot paths), size the heap appropriately for the live working set, choose a collector that fits your latency goal (G1 is the default; ZGC or Shenandoah target very short pauses), and tune pause targets such as -XX:MaxGCPauseMillis.",
          "code": "# Example G1 pause-time goal\njava -Xms2g -Xmx2g -XX:+UseG1GC \\\n  -XX:MaxGCPauseMillis=200 -jar app.jar\n\n# Ultra-low-pause collectors\njava -XX:+UseZGC -jar app.jar\njava -XX:+UseShenandoahGC -jar app.jar",
          "type": "GC"
        },
        {
          "title": "8. Remember: GC can be a symptom",
          "notes": "High GC activity or long pauses are often symptoms of an application-level problem rather than a GC misconfiguration—for example, loading a huge database query result or file entirely into memory at once. Fix the root cause (pagination, streaming, bounded batches) before tuning collector flags.",
          "code": "Symptom: frequent Full GCs / high pause times\nRoot cause example: SELECT * loaded into a single List\nFix: paginate, stream rows, or bound batch sizes",
          "type": "GC"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html",
        "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html",
        "https://docs.oracle.com/en/java/javase/21/jfapi/index.html",
        "https://docs.oracle.com/en/java/javase/21/gctuning/available-collectors.html"
      ]
    }
  ]
};

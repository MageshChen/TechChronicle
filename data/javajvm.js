window.DATA = window.DATA || {};
DATA.javajvm = {
  "name": "Java JVM Internals",
  "kind": "guide",
  "sectionTitle": "JVM internals guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Runtime structure",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "JVM overview",
          "notes": "Java source is compiled to class files. The JVM loads classes and executes bytecode using implementation-specific execution mechanisms.",
          "code": "Java source → javac → class file → JVM\n                                   → execution",
          "type": "topic"
        },
        {
          "title": "Heap and stack",
          "notes": "The heap stores objects and arrays. Each thread has a JVM stack containing frames for method invocations. A frame contains local variables and an operand stack.",
          "code": "Thread A stack: frame → frame\n                    ↘\n                     Heap: objects\n                    ↗\nThread B stack: frame",
          "type": "topic"
        },
        {
          "title": "Metaspace",
          "notes": "HotSpot uses native memory for class metadata. The JVM specification defines a method area, whose implementation varies by JVM.",
          "code": "Process memory\n  ├─ Java heap\n  ├─ Thread stacks\n  └─ Native memory, including HotSpot metaspace",
          "type": "topic"
        },
        {
          "title": "Class loading",
          "notes": "Loading creates a class from its binary representation. Linking includes verification and preparation, with resolution potentially deferred. Initialization runs class initialization logic.",
          "code": "Load → Link → Initialize\n       ├─ Verify\n       ├─ Prepare\n       └─ Resolve (may be deferred)",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html",
        "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-5.html",
        "https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html"
      ]
    },
    {
      "version": "Execution",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Bytecode",
          "notes": "The JVM executes instructions in class files. The javap tool can display bytecode for a compiled class.",
          "code": "// Example.java\nclass Example {\n    static int sum(int a, int b) { return a + b; }\n}\n// Terminal\n// javac Example.java\n// javap -c Example",
          "type": "topic"
        },
        {
          "title": "JIT compilation",
          "notes": "HotSpot can interpret code and compile frequently executed methods to native code. Profiling helps guide optimization decisions.",
          "code": "Bytecode → interpreted execution\n         → profiling → compiled machine code",
          "type": "topic"
        },
        {
          "title": "Memory visibility",
          "notes": "The Java memory model describes permitted observations by threads. Synchronization and volatile accesses establish ordering relationships.",
          "code": "class Message {\n    private int value;\n    private volatile boolean ready;\n    void publish() { value = 42; ready = true; }\n    int read() { return ready ? value : -1; }\n}",
          "type": "topic"
        },
        {
          "title": "Garbage collection interaction",
          "notes": "The JVM reclaims unreachable heap objects automatically. Collectors differ in pause behavior, throughput and resource use. See the Garbage Collection section for details.",
          "code": "Reachable objects → retained\nUnreachable objects → eligible for collection",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html",
        "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-5.html",
        "https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html"
      ]
    },
    {
      "version": "Observation",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Heap sizing",
          "notes": "HotSpot supports initial and maximum heap settings. Total process memory can exceed the Java heap because of stacks and native allocations.",
          "code": "java -Xms256m -Xmx1g -jar app.jar",
          "type": "topic"
        },
        {
          "title": "Runtime diagnostics",
          "notes": "The jcmd tool can request diagnostic information from a local JVM. Use the matching JDK and account for diagnostic overhead.",
          "code": "jcmd\njcmd <pid> VM.version\njcmd <pid> GC.heap_info",
          "type": "topic"
        },
        {
          "title": "Performance measurement",
          "notes": "Measure representative workloads after warmup. Compare latency, throughput, CPU and memory before changing JVM settings.",
          "code": "Baseline → measure → change one setting\n         → measure again → compare",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html",
        "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-5.html",
        "https://docs.oracle.com/en/java/javase/21/vm/java-hotspot-virtual-machine-performance-enhancements.html"
      ]
    }
  ]
};

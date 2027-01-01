window.DATA = window.DATA || {};
DATA.javacollections = {
  "name": "Java Collections",
  "kind": "guide",
  "sectionTitle": "Collections guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Interfaces",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Collection, List, Set and Map",
          "notes": "List preserves positional order and permits duplicates. Set models unique elements. Map associates keys with values and has its own interface hierarchy.",
          "code": "Collection → List → ArrayList\n           → Set  → HashSet\nMap → HashMap",
          "type": "topic"
        },
        {
          "title": "Sequenced collections",
          "notes": "Java 21 introduced a common interface for collections with a defined encounter order. Lists support first, last and reversed operations. Some implementations restrict insertion.",
          "code": "var names = new java.util.ArrayList<>(\n    java.util.List.of(\"Mia\", \"Ada\"));\nnames.addFirst(\"Grace\");\nSystem.out.println(names.reversed()); // [Ada, Mia, Grace]",
          "type": "topic"
        },
        {
          "title": "Queue and Deque",
          "notes": "A queue commonly processes elements in FIFO order. A deque supports operations at both ends and can also serve as a stack.",
          "code": "var tasks = new java.util.ArrayDeque<String>();\ntasks.addLast(\"A\");\ntasks.addLast(\"B\");\nSystem.out.println(tasks.pollFirst()); // A",
          "type": "topic"
        },
        {
          "title": "Mutability and views",
          "notes": "List.of returns an unmodifiable list and rejects null elements. A copy into ArrayList is mutable. Views can reflect changes to their backing collection.",
          "code": "var fixed = java.util.List.of(\"A\", \"B\");\nvar editable = new java.util.ArrayList<>(fixed);\neditable.add(\"C\");",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/doc-files/coll-reference.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SequencedCollection.html"
      ]
    },
    {
      "version": "Implementations",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "ArrayList vs LinkedList",
          "notes": "ArrayList offers constant-time indexed access and efficient appends. LinkedList has linear indexed access and supports deque operations. Choose based on measured usage.",
          "code": "var array = new java.util.ArrayList<Integer>();\nvar linked = new java.util.LinkedList<Integer>();\narray.add(10);\nlinked.addFirst(10);",
          "type": "topic"
        },
        {
          "title": "HashMap vs TreeMap",
          "notes": "HashMap provides expected constant-time lookup with suitable hashes. TreeMap maintains sorted keys with logarithmic basic operations.",
          "code": "var scores = new java.util.HashMap<String, Integer>();\nscores.put(\"Ada\", 42);\nvar sorted = new java.util.TreeMap<>(scores);\nSystem.out.println(sorted.firstKey());",
          "type": "topic"
        },
        {
          "title": "HashSet vs LinkedHashSet vs TreeSet",
          "notes": "HashSet has no guaranteed encounter order. LinkedHashSet preserves insertion order. TreeSet maintains sorted order.",
          "code": "var unique = new java.util.LinkedHashSet<>(\n    java.util.List.of(\"B\", \"A\", \"B\"));\nSystem.out.println(unique); // [B, A]",
          "type": "topic"
        },
        {
          "title": "Concurrent collections",
          "notes": "ConcurrentHashMap supports concurrent access and atomic operations such as compute. CopyOnWriteArrayList suits frequent reads with rare writes.",
          "code": "var counts = new java.util.concurrent.ConcurrentHashMap<String, Integer>();\ncounts.merge(\"apple\", 1, Integer::sum);",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/doc-files/coll-reference.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SequencedCollection.html"
      ]
    },
    {
      "version": "Operations",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2 topics",
      "changes": [
        {
          "title": "Equality and hashing",
          "notes": "Hash-based collections rely on consistent equals and hashCode. Avoid changing fields used for equality while an object is a key.",
          "code": "record ProductId(int value) {}\nvar ids = new java.util.HashSet<ProductId>();\nids.add(new ProductId(7));\nSystem.out.println(ids.contains(new ProductId(7))); // true",
          "type": "topic"
        },
        {
          "title": "Iteration and sorting",
          "notes": "Use an iterator for supported removal during traversal. Sort a list with a comparator to define an order.",
          "code": "var names = new java.util.ArrayList<>(java.util.List.of(\"Mia\", \"Ada\"));\nnames.sort(java.util.Comparator.naturalOrder());\nSystem.out.println(names); // [Ada, Mia]",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/doc-files/coll-reference.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SequencedCollection.html"
      ]
    }
  ]
};

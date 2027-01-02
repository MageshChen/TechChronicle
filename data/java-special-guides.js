window.DATA = window.DATA || {};
DATA.javaBigO = {
  "name": "Java Big O Notation",
  "kind": "guide",
  "sectionTitle": "Big O notation guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Growth rates",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Why Big O matters",
          "notes": "Big O describes how an algorithm's running time or memory grows as the input size n grows. It ignores machine speed and small constants so you can compare algorithms on the same problem. In interviews, state the variable you mean (for example n = array length) and say whether you are giving worst-case, average-case, or amortized cost.",
          "code": "int sum(int[] values) {          // O(n) time, O(1) space\n    int total = 0;\n    for (int value : values) total += value;\n    return total;\n}",
          "type": "topic"
        },
        {
          "title": "Rules of simplification",
          "notes": "Drop constant factors and lower-order terms: 3n + 5 becomes O(n), and n^2 + n log n becomes O(n^2). Sequential blocks add, while nested steps multiply. Keep different inputs as separate variables: O(n + m) is not O(n). Big O is an upper bound; Big Theta is a tight bound and Big Omega is a lower bound.",
          "code": "// 2n + 10                  -> O(n)\n// n * (n + 1) / 2          -> O(n^2)\n// sort(a) then scan(b)     -> O(n log n + m)\n// two independent arrays   -> O(n + m), not O(n)",
          "type": "topic"
        },
        {
          "title": "Common growth classes",
          "notes": "Know the ladder from fastest to slowest growth: O(1), O(log n), O(n), O(n log n), O(n^2), O(n^3), O(2^n), O(n!). Typical interview constraints: n around 10^5 usually needs O(n log n) or O(n), while n around 20 may allow exponential subset search. Use constraints to reject an approach before coding.",
          "code": "O(1)        map lookup, array index\nO(log n)    binary search, balanced tree lookup\nO(n)        linear scan, two pointers\nO(n log n)  comparison sort, heap sort\nO(n^2)      nested loops over pairs, bubble sort\nO(2^n)      enumerate subsets, naive Fibonacci recursion\nO(n!)       enumerate permutations",
          "type": "topic"
        },
        {
          "title": "Amortized and worst case",
          "notes": "Amortized complexity spreads the cost of an occasional expensive operation across many cheap ones. ArrayList add at the end is amortized O(1), but one resize is O(n). HashMap operations are average O(1) with good hashes; worst case can degrade to O(n), or O(log n) for treeified bins when keys are comparable. Separate average-case from worst-case guarantees in your answer.",
          "code": "var list = new java.util.ArrayList<Integer>();\nfor (int i = 0; i < 1_000_000; i++) list.add(i); // amortized O(1) per add\n// One resize copies the current backing array: O(n) for that single call.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html"
      ]
    },
    {
      "version": "Counting code",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "Sequential and nested loops",
          "notes": "For nested loops, multiply the work when the bounds are independent. When the inner bound depends on the outer index, sum the terms. A loop whose inner loop runs from 0 to i executes n(n+1)/2 times, which is still O(n^2) even though it is about half of a full square.",
          "code": "for (int i = 0; i < n; i++) {       // n iterations\n    for (int j = 0; j < i; j++) {   // i iterations\n        work();\n    }\n}\n// n(n - 1) / 2 -> O(n^2)",
          "type": "topic"
        },
        {
          "title": "Halving and two pointers",
          "notes": "A loop that doubles or halves its index takes O(log n) iterations. Two pointers moving inward over an array do O(n) total work even though there are two index variables. Binary search on a sorted array is O(log n) time and O(1) auxiliary space when written iteratively.",
          "code": "for (int i = 1; i < n; i *= 2) { /* O(log n) */ }\n\nint lo = 0, hi = a.length - 1;\nwhile (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] == target) return mid;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n}",
          "type": "topic"
        },
        {
          "title": "Multiple inputs",
          "notes": "Name each input separately. Scanning an array and a linked list is O(n + m), not O(n). A grid traversal is O(rows * cols). A loop that scans a whole string at each step is O(n * m) where m is the substring or pattern length; calls such as contains or substring inside a loop can hide that cost.",
          "code": "boolean containsAny(int[] a, int[] b) {\n    for (int x : a)      // n iterations\n        for (int y : b)  // m iterations\n            if (x == y) return true;\n    return false;\n}\n// O(n * m) time, O(1) extra space",
          "type": "topic"
        },
        {
          "title": "Space complexity",
          "notes": "State whether you count auxiliary space or total space. Auxiliary space excludes the input and required output. Arrays and collections use O(n); recursion costs O(depth) stack frames; in-place quicksort uses O(log n) stack space on average. New strings and boxed collections allocate memory too.",
          "code": "void reverse(int[] a) {                 // O(1) auxiliary space\n    for (int i = 0, j = a.length - 1; i < j; i++, j--) {\n        int tmp = a[i];\n        a[i] = a[j];\n        a[j] = tmp;\n    }\n}",
          "type": "topic"
        },
        {
          "title": "Best, worst, and average cases",
          "notes": "Say which case you mean. Linear search is O(1) best, O(n) worst, and O(n) average. Quicksort is O(n log n) average but O(n^2) worst with bad pivots. In Java, Arrays.sort(Object[]) is a stable TimSort with O(n log n) worst case, while primitive overloads use dual-pivot quicksort and do not guarantee O(n log n) worst case.",
          "code": "int indexOf(int[] a, int target) {\n    for (int i = 0; i < a.length; i++) {\n        if (a[i] == target) return i;\n    }\n    return -1;\n}\n// best O(1), worst O(n), average O(n)",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html"
      ]
    },
    {
      "version": "Java collections cost model",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "List costs",
          "notes": "ArrayList gives O(1) random access and amortized O(1) append, but inserting or removing in the middle is O(n) because elements shift. LinkedList is O(1) at the ends or at a known node, but get(index) walks from the nearer end and is O(n); contains is O(n) for both. Use ArrayDeque for queue and stack operations.",
          "code": "List<Integer> a = new ArrayList<>();\na.add(10);                 // amortized O(1)\nint x = a.get(0);          // O(1)\na.add(0, 5);               // O(n) shift\n\nDeque<Integer> q = new ArrayDeque<>();\nq.addLast(1);\nq.removeFirst();           // O(1)",
          "type": "topic"
        },
        {
          "title": "Map and set costs",
          "notes": "HashMap and HashSet offer average O(1) get, put, remove and contains. Worst case is O(n) when many keys collide, though since Java 8 a heavily collided bucket can treeify to O(log n) when keys are comparable. Iterating a HashMap costs O(capacity + size), so a large capacity with few entries is expensive. TreeMap and TreeSet keep sorted order with O(log n) operations.",
          "code": "Map<String, Integer> counts = new HashMap<>();\nfor (String word : words) {\n    counts.merge(word, 1, Integer::sum); // average O(1) per word\n}\n// Iteration is O(capacity + size), not strictly O(size).",
          "type": "topic"
        },
        {
          "title": "Heap, sort, and strings",
          "notes": "PriorityQueue peek is O(1), offer and poll are O(log n), and remove or contains are O(n). Sorting is O(n log n) for comparison sorts. StringBuilder append is amortized O(1) and toString is O(n); repeated String concatenation in a loop creates new strings and can become O(n^2).",
          "code": "PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());\nmaxHeap.offer(3);\nmaxHeap.offer(9);          // O(log n)\nint top = maxHeap.poll();  // 9, O(log n)\n\nStringBuilder sb = new StringBuilder();\nfor (String part : parts) sb.append(part); // amortized O(total length)\nString joined = sb.toString();             // O(total length)",
          "type": "topic"
        },
        {
          "title": "Choosing the right structure",
          "notes": "Start from the operations you need. Fast membership or counting: HashSet or HashMap. Order by key: TreeMap or TreeSet. Preserve insertion order: LinkedHashMap or LinkedHashSet. Fast index access: ArrayList. End-only queue or stack: ArrayDeque. Top-k or scheduling: PriorityQueue. Sorting first adds O(n log n) but can remove the need for extra space.",
          "code": "// Two-sum style lookup:\nMap<Integer, Integer> seen = new HashMap<>();\nfor (int i = 0; i < nums.length; i++) {\n    int need = target - nums[i];\n    if (seen.containsKey(need)) return new int[]{seen.get(need), i};\n    seen.put(nums[i], i);\n}\n// expected O(n) time, O(n) space",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html"
      ]
    },
    {
      "version": "Recursion and sorting",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Recurrences",
          "notes": "Write the recurrence T(n) before solving it. T(n) = T(n/2) + O(1) is O(log n) for binary search. T(n) = 2T(n/2) + O(n) is O(n log n) for merge sort. The Master Theorem handles many divide-and-conquer recurrences; a recursion tree or substitution is usually enough in an interview.",
          "code": "T(n) = 2 * T(n / 2) + n    // merge sort\nlevels: log2(n) + 1\nwork per level: n\ntotal: n * (log2(n) + 1)   -> O(n log n)",
          "type": "topic"
        },
        {
          "title": "Divide-and-conquer algorithms",
          "notes": "Merge sort is stable O(n log n) time and O(n) extra space. Quicksort sorts in place with O(n log n) average time, O(n^2) worst case, and O(log n) expected stack space. Binary search requires sorted input and is O(log n). Search, insert and delete in a balanced search tree are O(log n).",
          "code": "void mergeSort(int[] a, int lo, int hi) { // O(n log n), O(n) extra\n    if (hi - lo < 2) return;\n    int mid = lo + (hi - lo) / 2;\n    mergeSort(a, lo, mid);\n    mergeSort(a, mid, hi);\n    // merge sorted a[lo..mid) and a[mid..hi) into a temp array, then copy back\n}",
          "type": "topic"
        },
        {
          "title": "Memoization and backtracking",
          "notes": "Recursion can redo the same work exponentially often. Naive Fibonacci is O(2^n); memoizing or using bottom-up dynamic programming makes it O(n) time and O(n) space. Enumerating all subsets is O(2^n * n) if each subset is copied, while generating one output per leaf takes O(2^n). Graph DFS and BFS are O(V + E).",
          "code": "int fib(int n, int[] memo) {\n    if (n <= 1) return n;\n    if (memo[n] != 0) return memo[n];\n    return memo[n] = fib(n - 1, memo) + fib(n - 2, memo);\n}\n// Top-down: O(n) time, O(n) memo table + O(n) call stack",
          "type": "topic"
        },
        {
          "title": "Complexity patterns to recognize",
          "notes": "Sorting turns many classification problems into O(n log n). Hash maps trade O(n) space for expected O(n) time. Two pointers, sliding window and prefix sums are O(n); nested loops over a shrinking window can still be O(n^2). For top-k, a heap of size k takes O(n log k) time and O(k) space, better than sorting when k is small.",
          "code": "// Top k with a min-heap of size k\nPriorityQueue<Integer> heap = new PriorityQueue<>();\nfor (int value : values) {\n    heap.offer(value);\n    if (heap.size() > k) heap.poll();\n}\n// O(n log k) time, O(k) space",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html"
      ]
    },
    {
      "version": "Interview practice",
      "versionOrder": 5,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Worked example: pair sum",
          "notes": "Brute force checks all pairs in O(n^2) time and O(1) space. A HashSet of earlier values solves the existence question in expected O(n) time and O(n) space. If the array is sorted and you may modify it, two pointers are O(n) time and O(1) space; sorting first costs O(n log n).",
          "code": "boolean hasPairSum(int[] a, int target) {\n    Set<Integer> seen = new HashSet<>();\n    for (int value : a) {\n        if (seen.contains(target - value)) return true;\n        seen.add(value);\n    }\n    return false;\n}\n// expected O(n) time, O(n) space",
          "type": "topic"
        },
        {
          "title": "Worked example: deduplicate",
          "notes": "Sorting first makes duplicates adjacent: O(n log n) time and O(log n) to O(n) space depending on the sort. A HashSet takes expected O(n) time and O(n) space. If you must preserve first-seen order, use LinkedHashSet rather than HashSet.",
          "code": "List<Integer> uniquePreservingOrder(List<Integer> input) {\n    return new ArrayList<>(new LinkedHashSet<>(input));\n}\n// expected O(n) time, O(n) space",
          "type": "topic"
        },
        {
          "title": "Java pitfalls that hide complexity",
          "notes": "Repeated list.remove(0) in a loop is O(n^2) for ArrayList; use an index or ArrayDeque. Calling get(i) on a LinkedList in a loop is also O(n^2). Building a String with += in a loop is O(n^2); use StringBuilder. Autoboxing and creating streams inside loops add real constant factors. A stream's intermediate operations are lazy; sorted() costs O(n log n) and limit() can stop early.",
          "code": "// Instead of: while (!list.isEmpty()) list.remove(0); // O(n^2)\nint write = 0;\nfor (int read = 0; read < list.size(); read++) {\n    if (keep(list.get(read))) {\n        list.set(write++, list.get(read));\n    }\n}\nwhile (list.size() > write) {\n    list.remove(list.size() - 1);\n}",
          "type": "topic"
        },
        {
          "title": "How to answer complexity questions",
          "notes": "Clarify input size variables and constraints, state the approach in one sentence, then give time and auxiliary space for each step. Name the worst case and any average-case assumption. If you use a hash structure, say expected O(1) and mention the worst-case tradeoff. Finish with edge cases such as empty input, duplicates, overflow and recursion depth.",
          "code": "Interview answer template:\n1. Let n = ..., m = ...\n2. Approach: sort then use two pointers.\n3. Time: sorting O(n log n) + scan O(n) = O(n log n).\n4. Space: O(log n) stack for the sort; O(1) extra variables.\n5. Worst case: ... Edge cases: empty, one element, duplicates.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collection.html",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html"
      ]
    }
  ]
};

DATA.javaResilience4j = {
  "name": "Java Resilience4j",
  "kind": "guide",
  "sectionTitle": "Resilience4j guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Fundamentals",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "What Resilience4j solves",
          "notes": "Resilience4j is a lightweight fault-tolerance library built around higher-order functions. It wraps a Supplier, Callable, CompletionStage or other functional interface with decorators for CircuitBreaker, Retry, RateLimiter, TimeLimiter, Bulkhead and Cache. It is designed for Java 8+ functional style, and Resilience4j 2.x requires Java 17 or newer.",
          "code": "Supplier<String> call = () -> client.fetch(\"/inventory\");\nSupplier<String> protectedCall = Decorators.ofSupplier(call)\n    .withCircuitBreaker(circuitBreaker)\n    .withRetry(retry)\n    .decorate();\nString result = protectedCall.get();",
          "type": "topic"
        },
        {
          "title": "Modules and Spring Boot setup",
          "notes": "Use resilience4j-all for all core modules, or add only the modules you need. The Spring Boot starter auto-configures annotations, aspects and metrics, but expects spring-boot-starter-aop and actuator; WebFlux also needs resilience4j-reactor. Spring Boot 2 projects use resilience4j-spring-boot2, while Spring Boot 3 projects use resilience4j-spring-boot3.",
          "code": "// Gradle, Spring Boot 3\nimplementation \"io.github.resilience4j:resilience4j-spring-boot3:2.4.0\"\nimplementation \"org.springframework.boot:spring-boot-starter-aop\"\nimplementation \"org.springframework.boot:spring-boot-starter-actuator\"\n\n// For WebFlux add:\n// implementation \"io.github.resilience4j:resilience4j-reactor:2.4.0\"",
          "type": "topic"
        },
        {
          "title": "Registries and configuration",
          "notes": "A Registry creates and stores named instances. Put shared defaults in a config and override per instance in application.yml under resilience4j.<module>.instances.<name>. You can also build configs programmatically with builders or Spring customizers. Annotations refer to an instance by name.",
          "code": "resilience4j:\n  circuitbreaker:\n    instances:\n      inventory:\n        slidingWindowSize: 20\n        failureRateThreshold: 50\n        waitDurationInOpenState: 10s\n\n// Java customizer for the same instance:\n@Bean\nCircuitBreakerConfigCustomizer inventoryBreaker() {\n    return CircuitBreakerConfigCustomizer.of(\"inventory\",\n        builder -> builder.slidingWindowSize(20).failureRateThreshold(50));\n}",
          "type": "topic"
        },
        {
          "title": "Decorator order and Spring AOP rules",
          "notes": "In Spring the default aspect order is Retry > CircuitBreaker > RateLimiter > TimeLimiter > Bulkhead, with Retry outermost. Order changes behavior: retrying outside a circuit breaker sends each attempt to the breaker, while retrying inside records only the final outcome. Change orders with resilience4j.*.aspectOrder properties or compose manually with Decorators. Spring aspects apply only to public method calls through a proxy: self-invocation, private methods and final classes or methods bypass them.",
          "code": "@CircuitBreaker(name = \"inventory\", fallbackMethod = \"fallback\")\n@Retry(name = \"inventory\")\npublic String fetch(String sku) {\n    return client.get(\"/inventory/\" + sku);\n}\n\n// Call fetch from another Spring bean, not via this.fetch(...) in the same class.",
          "type": "topic"
        },
        {
          "title": "Fallback method rules",
          "notes": "A fallback method must be in the same class, return a compatible type, and take the same parameters plus one extra Throwable or a more specific exception. Resilience4j picks the closest matching overload. A fallback executes after the failure is recorded and independently of the circuit state, so keep it simple, log or meter its use, and never let it silently mask every failure.",
          "code": "private String fallback(String sku, CallNotPermittedException ex) {\n    return cache.get(sku, \"unavailable\");\n}\n\nprivate String fallback(String sku, Exception ex) {\n    return cache.get(sku, \"error\");\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://resilience4j.readme.io/docs/getting-started",
        "https://resilience4j.readme.io/docs/getting-started-3",
        "https://github.com/resilience4j/resilience4j/releases/tag/v2.4.0"
      ]
    },
    {
      "version": "CircuitBreaker",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "State machine",
          "notes": "CLOSED lets calls through and records outcomes. When the failure rate or slow-call rate reaches its threshold and enough calls have been recorded, the breaker moves to OPEN and rejects calls with CallNotPermittedException. After waitDurationInOpenState it moves to HALF_OPEN and permits a limited number of trial calls. If they succeed the breaker closes; if they fail it opens again. Special states METRICS_ONLY, DISABLED and FORCED_OPEN exist for operations and testing.",
          "code": "CLOSED --(failure/slow-call rate threshold)--> OPEN\nOPEN --(waitDurationInOpenState)--> HALF_OPEN\nHALF_OPEN --(trial calls succeed)--> CLOSED\nHALF_OPEN --(trial call fails)--> OPEN",
          "type": "topic"
        },
        {
          "title": "Sliding windows and thresholds",
          "notes": "A COUNT_BASED window aggregates the last N calls; a TIME_BASED window aggregates calls from the last N seconds. minimumNumberOfCalls prevents a tiny sample from opening the breaker. failureRateThreshold and slowCallRateThreshold are percentages; slowCallDurationThreshold defines a slow call. In HALF_OPEN, permittedNumberOfCallsInHalfOpenState controls how many calls probe the dependency.",
          "code": "resilience4j:\n  circuitbreaker:\n    instances:\n      inventory:\n        slidingWindowType: COUNT_BASED\n        slidingWindowSize: 20\n        minimumNumberOfCalls: 10\n        failureRateThreshold: 50\n        slowCallDurationThreshold: 2s\n        slowCallRateThreshold: 80\n        waitDurationInOpenState: 15s\n        permittedNumberOfCallsInHalfOpenState: 3",
          "type": "topic"
        },
        {
          "title": "Recording and ignoring exceptions",
          "notes": "By default every exception counts as a failure. Configure recordExceptions for specific failures, ignoreExceptions for business exceptions that should neither count as failure nor success, and recordException or a predicate for custom rules. For HTTP clients, record 5xx and network errors but ignore expected 4xx validation responses.",
          "code": "CircuitBreakerConfig config = CircuitBreakerConfig.custom()\n    .failureRateThreshold(50)\n    .waitDurationInOpenState(Duration.ofSeconds(10))\n    .slidingWindowSize(20)\n    .minimumNumberOfCalls(10)\n    .recordExceptions(IOException.class, TimeoutException.class)\n    .ignoreExceptions(ValidationException.class, NotFoundException.class)\n    .build();",
          "type": "topic"
        },
        {
          "title": "Fallback when the breaker is open",
          "notes": "A common pattern is a cached or degraded response. Handle CallNotPermittedException inside the fallback; when the breaker is open it rejects immediately instead of waiting for the slow dependency. Do not call the same failing dependency inside the fallback. Log or meter fallback use so you know when users are seeing degraded data.",
          "code": "@CircuitBreaker(name = \"inventory\", fallbackMethod = \"inventoryFallback\")\npublic Inventory getInventory(String sku) {\n    return inventoryClient.get(sku);\n}\n\nprivate Inventory inventoryFallback(String sku, CallNotPermittedException ex) {\n    return cache.get(sku)\n        .map(Inventory::cached)\n        .orElseGet(Inventory::unavailable);\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://resilience4j.readme.io/docs/circuitbreaker",
        "https://resilience4j.readme.io/docs/getting-started-3"
      ]
    },
    {
      "version": "Retry",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Retry configuration",
          "notes": "RetryConfig controls maxAttempts, waitDuration, intervalFunction, retryExceptions, ignoreExceptions and predicates. maxAttempts includes the initial call, so maxAttempts: 3 means one initial call plus two retries. The default wait is 500ms. Use a named RetryRegistry in programmatic code, or application.yml with the Spring starter.",
          "code": "RetryConfig retryConfig = RetryConfig.custom()\n    .maxAttempts(3)\n    .waitDuration(Duration.ofMillis(200))\n    .retryExceptions(IOException.class, TimeoutException.class)\n    .ignoreExceptions(ValidationException.class)\n    .build();\nRetryRegistry registry = RetryRegistry.of(retryConfig);\nRetry retry = registry.retry(\"inventory\");",
          "type": "topic"
        },
        {
          "title": "Exponential backoff and jitter",
          "notes": "Fixed delays synchronize retries from many clients. Exponential backoff grows the delay, and randomized jitter spreads retry waves out. Resilience4j exposes IntervalFunction helpers such as ofExponentialBackoff and ofExponentialRandomBackoff. In Spring Boot YAML, enableExponentialBackoff and exponentialBackoffMultiplier configure exponential delays.",
          "code": "RetryConfig config = RetryConfig.custom()\n    .maxAttempts(4)\n    .intervalFunction(IntervalFunction.ofExponentialRandomBackoff(\n        Duration.ofMillis(200), 2.0, 0.5, Duration.ofSeconds(5)))\n    .retryExceptions(IOException.class)\n    .build();",
          "type": "topic"
        },
        {
          "title": "Choose retryable failures",
          "notes": "Retry only transient failures, and only operations safe to repeat or protected by an idempotency key. Network timeouts and 503 responses are common candidates; validation errors and most 4xx responses are not. Use ignoreExceptions so business exceptions stay visible and do not consume attempts. failAfterMaxAttempts throws MaxRetriesExceededException when a retryOnResult predicate keeps failing; otherwise the last result or exception is returned.",
          "code": "@Retry(name = \"inventory\")\npublic String reserve(String sku, String requestId) {\n    // Sends Idempotency-Key: requestId so retries cannot double-reserve stock.\n    return inventoryClient.reserve(sku, requestId);\n}",
          "type": "topic"
        },
        {
          "title": "Retry with CircuitBreaker",
          "notes": "With the default Spring aspect order, Retry wraps CircuitBreaker, RateLimiter, TimeLimiter and Bulkhead. Once the breaker opens, retries quickly receive CallNotPermittedException instead of reaching the dependency, which bounds the retry storm. If you need different semantics, change aspect order properties or build the decorator chain manually with Decorators.",
          "code": "Supplier<String> call = Decorators.ofSupplier(() -> client.fetch(sku))\n    .withBulkhead(bulkhead)\n    .withCircuitBreaker(circuitBreaker)\n    .withRetry(retry)\n    .decorate();",
          "type": "topic"
        }
      ],
      "sources": [
        "https://resilience4j.readme.io/docs/retry",
        "https://resilience4j.readme.io/docs/getting-started-3"
      ]
    },
    {
      "version": "TimeLimiter, Bulkhead, RateLimiter",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "TimeLimiter and timeouts",
          "notes": "TimeLimiter caps how long an asynchronous call may run and can cancel the running future. It works with Future or CompletionStage; on a synchronous blocking method it cannot reliably stop the thread. Cancelling a CompletableFuture may not interrupt underlying blocking I/O, so configure HTTP connect and read timeouts as well. Use @TimeLimiter on a method returning CompletionStage or CompletableFuture, or Mono/Flux with the reactor module.",
          "code": "@TimeLimiter(name = \"inventory\")\npublic CompletableFuture<Inventory> fetchAsync(String sku) {\n    return CompletableFuture.supplyAsync(\n        () -> inventoryClient.get(sku), executor);\n}",
          "type": "topic"
        },
        {
          "title": "Bulkhead isolation",
          "notes": "A Bulkhead limits concurrent calls so one slow dependency cannot exhaust every thread. The semaphore Bulkhead blocks or rejects when maxConcurrentCalls is reached; maxWaitDuration controls how long a caller waits. ThreadPoolBulkhead uses a bounded queue and fixed thread pool and returns a CompletionStage; maxThreadPoolSize, coreThreadPoolSize and queueCapacity are key. Size the pool from downstream capacity and timeout budget.",
          "code": "@Bulkhead(name = \"inventory\", type = Bulkhead.Type.THREADPOOL)\npublic CompletableFuture<Inventory> fetchAsync(String sku) {\n    return CompletableFuture.supplyAsync(\n        () -> inventoryClient.get(sku));\n}\n\nresilience4j:\n  thread-pool-bulkhead:\n    instances:\n      inventory:\n        maxThreadPoolSize: 8\n        coreThreadPoolSize: 8\n        queueCapacity: 20",
          "type": "topic"
        },
        {
          "title": "RateLimiter",
          "notes": "RateLimiter grants a fixed number of permissions per refresh period. limitForPeriod and limitRefreshPeriod define the rate; timeoutDuration controls how long a caller blocks waiting for a permit, with zero rejecting immediately. It is per application instance, not distributed: a cluster needs a shared limiter at the gateway or a Redis-backed solution. Catch RequestNotPermitted to return 429 or a friendly response.",
          "code": "resilience4j:\n  ratelimiter:\n    instances:\n      inventory:\n        limitForPeriod: 20\n        limitRefreshPeriod: 1s\n        timeoutDuration: 0",
          "type": "topic"
        },
        {
          "title": "Combining modules for one call",
          "notes": "A typical dependency call combines a TimeLimiter, a Bulkhead sized to the dependency, a CircuitBreaker to stop calls after failures, and a Retry with backoff for transient faults. Place RateLimiter where you need to protect an upstream or honor a quota. Keep the graph small and test each failure mode, including open breaker, rejected bulkhead and timeout.",
          "code": "@RateLimiter(name = \"inventory\")\n@Retry(name = \"inventory\")\n@CircuitBreaker(name = \"inventory\", fallbackMethod = \"fallback\")\n@TimeLimiter(name = \"inventory\")\n@Bulkhead(name = \"inventory\")\npublic CompletableFuture<Inventory> fetch(String sku) {\n    return CompletableFuture.supplyAsync(\n        () -> inventoryClient.get(sku), executor);\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://resilience4j.readme.io/docs/timeout",
        "https://resilience4j.readme.io/docs/bulkhead",
        "https://resilience4j.readme.io/docs/ratelimiter"
      ]
    },
    {
      "version": "Spring Boot and observability",
      "versionOrder": 5,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Common Spring pitfalls",
          "notes": "The most common bug is self-invocation: calling an annotated method from another method in the same bean bypasses the proxy. Annotated methods should be public on a Spring bean; private, final and static methods are not intercepted. A fallback must be in the same class with matching parameters plus an exception, and must return the same or a compatible type. Check that the instance name exists in application.yml.",
          "code": "@Service\nclass InventoryService {\n    private final InventoryClient client;\n\n    public Inventory get(String sku) {   // no annotation here\n        return load(sku);                 // self-call: @CircuitBreaker on load is ignored\n    }\n\n    @CircuitBreaker(name = \"inventory\", fallbackMethod = \"fallback\")\n    public Inventory load(String sku) { return client.get(sku); }\n}",
          "type": "topic"
        },
        {
          "title": "Metrics and health indicators",
          "notes": "The Spring Boot starter publishes Resilience4j metrics to Micrometer and exposes them through Actuator. Metrics include calls by kind (successful, failed, not_permitted), buffered calls, failure rate and state for each instance. CircuitBreaker and RateLimiter health indicators are disabled by default because OPEN maps to DOWN; enable them only if that matches your health policy. Add micrometer-registry-prometheus for /actuator/prometheus.",
          "code": "management:\n  health:\n    circuitbreakers:\n      enabled: true\n  endpoints:\n    web:\n      exposure:\n        include: health,metrics,prometheus\n\nresilience4j:\n  circuitbreaker:\n    instances:\n      inventory:\n        registerHealthIndicator: true",
          "type": "topic"
        },
        {
          "title": "What to say in an interview",
          "notes": "Explain the problem each pattern solves: timeouts bound waiting, bulkheads bound concurrency, circuit breakers stop repeated calls to a failing dependency, retries recover from transient faults with backoff, and rate limiters protect quotas. Mention fallback behavior and observability, and call out failure modes such as retry storms, non-idempotent retries and thread pool exhaustion. A good answer names tradeoffs, not just annotations.",
          "code": "Resilient dependency checklist:\n- What is the dependency's timeout and capacity?\n- Which errors are transient? Which must not be retried?\n- What is the degraded response when the breaker is open?\n- Which metric tells us the breaker is open or fallback is active?\n- Is the operation idempotent or protected by an idempotency key?",
          "type": "topic"
        },
        {
          "title": "Example: production-style configuration",
          "notes": "A practical starting point is a short timeout, a sliding window with minimumNumberOfCalls above noise, two or three retries with exponential backoff and jitter, and a bulkhead sized to the client's connection pool. Tune waitDurationInOpenState and half-open probes so the dependency can recover while traffic still fails fast. Change values from measurements and incident reviews rather than copying large numbers blindly.",
          "code": "resilience4j:\n  circuitbreaker:\n    instances:\n      inventory:\n        slidingWindowSize: 20\n        minimumNumberOfCalls: 10\n        failureRateThreshold: 50\n        waitDurationInOpenState: 10s\n        permittedNumberOfCallsInHalfOpenState: 3\n  retry:\n    instances:\n      inventory:\n        maxAttempts: 3\n        waitDuration: 200ms\n        enableExponentialBackoff: true\n        exponentialBackoffMultiplier: 2\n        retryExceptions:\n          - java.io.IOException\n          - java.util.concurrent.TimeoutException\n        ignoreExceptions:\n          - com.example.ValidationException\n  bulkhead:\n    instances:\n      inventory:\n        maxConcurrentCalls: 20\n        maxWaitDuration: 50ms\n  timelimiter:\n    instances:\n      inventory:\n        timeoutDuration: 2s\n        cancelRunningFuture: true",
          "type": "topic"
        }
      ],
      "sources": [
        "https://resilience4j.readme.io/docs/getting-started-3",
        "https://resilience4j.readme.io/docs/micrometer"
      ]
    }
  ]
};

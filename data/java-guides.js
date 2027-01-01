// Java learning guides. Each fragment illustrates the topic in context.
window.DATA = window.DATA || {};
DATA.javaGuide1 = {
  "name": "Java Core & OOP",
  "kind": "guide",
  "sectionTitle": "Core Java and OOP",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Object-oriented foundations",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "Classes and objects",
          "notes": "A class defines state and behavior. Each new expression creates an instance with its own fields.",
          "code": "class Counter {\n    private int value;\n    void increment() { value++; }\n    int value() { return value; }\n}\nvar counter = new Counter();\ncounter.increment();",
          "type": "topic"
        },
        {
          "title": "Encapsulation",
          "notes": "Keep state private and expose operations that preserve invariants. Validate inputs at the boundary.",
          "code": "class Temperature {\n    private double celsius;\n    void setCelsius(double value) {\n        if (value < -273.15) throw new IllegalArgumentException();\n        celsius = value;\n    }\n    double celsius() { return celsius; }\n}",
          "type": "topic"
        },
        {
          "title": "Inheritance and polymorphism",
          "notes": "A subtype can override an inherited method. Dispatch selects the implementation for the runtime object.",
          "code": "abstract class Shape { abstract double area(); }\nclass Square extends Shape {\n    final double side;\n    Square(double side) { this.side = side; }\n    double area() { return side * side; }\n}\nShape shape = new Square(3);\nSystem.out.println(shape.area()); // 9.0",
          "type": "topic"
        },
        {
          "title": "Interfaces and abstract classes",
          "notes": "Interfaces define capabilities and can have default methods. Abstract classes can also hold instance state and constructors.",
          "code": "interface Named { String name(); }\nabstract class Item {\n    final int id;\n    Item(int id) { this.id = id; }\n}\nclass Book extends Item implements Named {\n    Book(int id) { super(id); }\n    public String name() { return \"Book \" + id; }\n}",
          "type": "topic"
        },
        {
          "title": "Composition",
          "notes": "A class can delegate work to another object it owns. Composition makes behavior replaceable without subclassing.",
          "code": "interface Formatter { String format(int n); }\nclass Report {\n    private final Formatter formatter;\n    Report(Formatter formatter) { this.formatter = formatter; }\n    String render(int n) { return formatter.format(n); }\n}\nvar report = new Report(n -> \"Total: \" + n);",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html"
      ]
    },
    {
      "version": "Object contracts",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Equality and hash codes",
          "notes": "Equal objects must have equal hash codes. Records generate value-based implementations for their components.",
          "code": "record Point(int x, int y) {}\nvar a = new Point(1, 2);\nvar b = new Point(1, 2);\nSystem.out.println(a.equals(b)); // true",
          "type": "topic"
        },
        {
          "title": "Immutability",
          "notes": "An immutable object cannot change its observable state. Copy mutable inputs and outputs where needed.",
          "code": "record Team(java.util.List<String> members) {\n    Team { members = java.util.List.copyOf(members); }\n}",
          "type": "topic"
        },
        {
          "title": "Pass by value",
          "notes": "Java passes arguments by value. For objects, the copied value is a reference, so mutation can be visible to the caller.",
          "code": "static void rename(java.util.List<String> names) {\n    names.add(\"Ada\");\n    names = new java.util.ArrayList<>(); // Local reassignment\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html"
      ]
    }
  ]
};

DATA.javaGuide2 = {
  "name": "Java Generics",
  "kind": "guide",
  "sectionTitle": "Generics guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Type parameters",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Generic classes",
          "notes": "A type parameter lets the compiler check how a container is used.",
          "code": "class Box<T> {\n    private T value;\n    void set(T value) { this.value = value; }\n    T get() { return value; }\n}\nvar box = new Box<String>();\nbox.set(\"hello\");",
          "type": "topic"
        },
        {
          "title": "Generic methods",
          "notes": "Declare a method type parameter before the return type. Type inference often supplies it.",
          "code": "static <T> T first(java.util.List<T> items) {\n    return items.get(0);\n}\nString name = first(java.util.List.of(\"Ada\", \"Mia\"));",
          "type": "topic"
        },
        {
          "title": "Bounds",
          "notes": "An upper bound restricts T to a type and its subtypes. Multiple bounds may combine a class with interfaces.",
          "code": "static <T extends Number> double twice(T n) {\n    return n.doubleValue() * 2;\n}\ndouble result = twice(21);",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/tutorial/java/generics/"
      ]
    },
    {
      "version": "Wildcards and runtime",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Upper and lower wildcards",
          "notes": "Use ? extends T to read values as T and ? super T to add T values. A wildcard does not identify the exact element type.",
          "code": "static void copy(java.util.List<? extends Number> src,\n                 java.util.List<? super Number> dst) {\n    dst.addAll(src);\n}",
          "type": "topic"
        },
        {
          "title": "PECS",
          "notes": "Producer extends, consumer super is a useful rule for APIs that transfer values. Use a named type parameter when relationships between arguments matter.",
          "code": "static <T> void append(java.util.List<? extends T> src,\n                       java.util.List<? super T> dst) {\n    for (T item : src) dst.add(item);\n}",
          "type": "topic"
        },
        {
          "title": "Type erasure",
          "notes": "Most generic type arguments are erased from runtime object types. You cannot test instanceof List<String>.",
          "code": "Object value = java.util.List.of(\"Ada\");\nif (value instanceof java.util.List<?> list) {\n    System.out.println(list.size());\n}",
          "type": "topic"
        },
        {
          "title": "Raw types",
          "notes": "Raw types bypass generic checks and can cause heap pollution. Prefer parameterized types or unbounded wildcards.",
          "code": "java.util.List<String> names = new java.util.ArrayList<>();\nnames.add(\"Ada\");\n// java.util.List<?> unknown = names; // Safe read as Object",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/tutorial/java/generics/"
      ]
    }
  ]
};

DATA.javaGuide3 = {
  "name": "Java Streams & Functional Programming",
  "kind": "guide",
  "sectionTitle": "Streams and functional programming",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Functional interfaces",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Lambdas",
          "notes": "A lambda supplies the implementation of a functional interface's single abstract method.",
          "code": "java.util.function.Predicate<Integer> even = n -> n % 2 == 0;\nSystem.out.println(even.test(4)); // true",
          "type": "topic"
        },
        {
          "title": "Method references",
          "notes": "A method reference can replace a lambda that delegates to an existing method.",
          "code": "var names = java.util.List.of(\"Ada\", \"Mia\");\nnames.forEach(System.out::println);",
          "type": "topic"
        },
        {
          "title": "Function types",
          "notes": "Function transforms a value, Predicate tests it, Consumer accepts it, and Supplier provides a value.",
          "code": "java.util.function.Function<String, Integer> length = String::length;\njava.util.function.Supplier<String> greeting = () -> \"Hello\";\nSystem.out.println(length.apply(greeting.get())); // 5",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html"
      ]
    },
    {
      "version": "Stream pipelines",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "Filter and map",
          "notes": "Intermediate operations are lazy. A terminal operation triggers traversal.",
          "code": "var lengths = java.util.List.of(\"Ada\", \"Mia\", \"Grace\").stream()\n    .filter(s -> s.length() > 3)\n    .map(String::length)\n    .toList(); // [5]",
          "type": "topic"
        },
        {
          "title": "Reduction",
          "notes": "Reduce combines elements using an associative operation. An identity value handles an empty stream.",
          "code": "int sum = java.util.List.of(1, 2, 3).stream()\n    .reduce(0, Integer::sum); // 6",
          "type": "topic"
        },
        {
          "title": "Collectors",
          "notes": "Collectors accumulate results into structures such as maps or groups.",
          "code": "var groups = java.util.List.of(\"Ada\", \"Mia\", \"Grace\").stream()\n    .collect(java.util.stream.Collectors.groupingBy(String::length));",
          "type": "topic"
        },
        {
          "title": "Optional",
          "notes": "Optional represents a possibly absent result. Use map, orElseGet or orElseThrow to handle absence.",
          "code": "var first = java.util.List.of(\"Ada\", \"Mia\").stream()\n    .filter(s -> s.startsWith(\"M\"))\n    .findFirst();\nString name = first.orElse(\"Unknown\");",
          "type": "topic"
        },
        {
          "title": "Parallel streams",
          "notes": "Parallel streams may help sufficiently large, independent CPU-bound tasks. Avoid shared mutable state and measure overhead.",
          "code": "long count = java.util.stream.IntStream.range(0, 1000)\n    .parallel().filter(n -> n % 2 == 0).count();",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html"
      ]
    }
  ]
};

DATA.javaGuide4 = {
  "name": "Java SOLID Principles",
  "kind": "guide",
  "sectionTitle": "SOLID principles",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Five principles",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "5 topics",
      "changes": [
        {
          "title": "Single responsibility",
          "notes": "Keep a module focused on one reason to change. Separate formatting from storage when they evolve independently.",
          "code": "class InvoiceFormatter {\n    String format(int total) { return \"Total: \" + total; }\n}\nclass InvoiceStore {\n    void save(String text) { /* persist text */ }\n}",
          "type": "topic"
        },
        {
          "title": "Open/closed",
          "notes": "Extend behavior through stable abstractions when variations are expected. New strategies can avoid edits to the caller.",
          "code": "interface Pricing { int price(int base); }\nclass SalePricing implements Pricing {\n    public int price(int base) { return base * 9 / 10; }\n}\nclass Checkout {\n    int total(int base, Pricing pricing) { return pricing.price(base); }\n}",
          "type": "topic"
        },
        {
          "title": "Liskov substitution",
          "notes": "Subtypes should honor the behavioral contract of their base type. A caller should not need special cases for a subtype.",
          "code": "interface ReadableSize { int size(); }\nrecord FixedSize(int size) implements ReadableSize {}\nReadableSize item = new FixedSize(3);\nSystem.out.println(item.size());",
          "type": "topic"
        },
        {
          "title": "Interface segregation",
          "notes": "Prefer small client-focused interfaces so implementations need only support relevant operations.",
          "code": "interface Reader { String read(); }\ninterface Writer { void write(String text); }\nclass GreetingReader implements Reader {\n    public String read() { return \"Hello\"; }\n}",
          "type": "topic"
        },
        {
          "title": "Dependency inversion",
          "notes": "High-level policy depends on abstractions supplied by the caller. Inject implementations at the composition boundary.",
          "code": "interface Clock { long now(); }\nclass Timer {\n    private final Clock clock;\n    Timer(Clock clock) { this.clock = clock; }\n    long elapsedSince(long start) { return clock.now() - start; }\n}\nvar timer = new Timer(System::currentTimeMillis);",
          "type": "topic"
        }
      ],
      "sources": [
        "https://en.wikipedia.org/wiki/SOLID"
      ]
    },
    {
      "version": "Applying SOLID",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "1 topics",
      "changes": [
        {
          "title": "Reviewing a design",
          "notes": "Look for changes that ripple across unrelated modules. Introduce an abstraction when it isolates a real variation and compare the simpler design first.",
          "code": "// Before: one class formats and stores invoices.\n// After: InvoiceFormatter → String → InvoiceStore\n// Test formatting and storage independently.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://en.wikipedia.org/wiki/SOLID"
      ]
    }
  ]
};

DATA.javaGuide5 = {
  "name": "Java Exception Handling",
  "kind": "guide",
  "sectionTitle": "Exception handling guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Handling failures",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Checked and unchecked exceptions",
          "notes": "Checked exceptions must be caught or declared. RuntimeException and Error subclasses are unchecked.",
          "code": "static int parse(String text) {\n    return Integer.parseInt(text); // May throw NumberFormatException\n}\ntry {\n    System.out.println(parse(\"42\"));\n} catch (NumberFormatException e) {\n    System.out.println(\"Invalid number\");\n}",
          "type": "topic"
        },
        {
          "title": "Throw and throws",
          "notes": "Use throw to signal a failure. A throws clause declares possible checked exceptions to callers.",
          "code": "static String read(java.nio.file.Path path)\n        throws java.io.IOException {\n    return java.nio.file.Files.readString(path);\n}",
          "type": "topic"
        },
        {
          "title": "Catch and finally",
          "notes": "Catch specific failures where you can respond meaningfully. A finally block runs on normal and exceptional exits, subject to JVM termination.",
          "code": "try {\n    System.out.println(\"Start\");\n} finally {\n    System.out.println(\"Finished\");\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html"
      ]
    },
    {
      "version": "Resources and design",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Try-with-resources",
          "notes": "Resources implementing AutoCloseable are closed in reverse declaration order. Close failures can be suppressed behind the primary exception.",
          "code": "try (var reader = java.nio.file.Files.newBufferedReader(path)) {\n    System.out.println(reader.readLine());\n} catch (java.io.IOException e) {\n    System.out.println(e.getMessage());\n}",
          "type": "topic"
        },
        {
          "title": "Exception chaining",
          "notes": "Preserve the original cause when translating a lower-level failure into a domain exception.",
          "code": "class ReportException extends RuntimeException {\n    ReportException(String message, Throwable cause) {\n        super(message, cause);\n    }\n}",
          "type": "topic"
        },
        {
          "title": "Custom exceptions",
          "notes": "Choose checked exceptions when callers can reasonably recover and the API should require handling. Use unchecked exceptions for violated preconditions.",
          "code": "static void requirePositive(int value) {\n    if (value <= 0) throw new IllegalArgumentException(\"Expected positive value\");\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html"
      ]
    }
  ]
};

DATA.javaGuide6 = {
  "name": "Java Modern Features",
  "kind": "guide",
  "sectionTitle": "Modern Java guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Data and types",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Records",
          "notes": "Records declare a concise data carrier with generated accessors and value-based methods. Components can reference mutable objects.",
          "code": "record Point(int x, int y) {}\nvar point = new Point(2, 3);\nSystem.out.println(point.x()); // 2",
          "type": "topic"
        },
        {
          "title": "Sealed classes",
          "notes": "A sealed type restricts its direct permitted subtypes. Each subtype must be final, sealed or non-sealed where required.",
          "code": "sealed interface Shape permits Circle, Square {}\nrecord Circle(double radius) implements Shape {}\nrecord Square(double side) implements Shape {}",
          "type": "topic"
        },
        {
          "title": "Text blocks",
          "notes": "Text blocks make multiline strings easier to read. Incidental indentation is processed by the compiler.",
          "code": "String text = \"\"\"\n    first line\n    second line\n    \"\"\";",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/language/java-language-changes-release.html"
      ]
    },
    {
      "version": "Patterns and expressions",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Pattern matching for instanceof",
          "notes": "A type pattern combines a type test with a variable binding.",
          "code": "Object value = \"Ada\";\nif (value instanceof String name) {\n    System.out.println(name.length()); // 3\n}",
          "type": "topic"
        },
        {
          "title": "Pattern switch",
          "notes": "Java 21 supports patterns in switch. Exhaustive cases can cover a sealed hierarchy.",
          "code": "static double area(Shape shape) {\n    return switch (shape) {\n        case Circle c -> Math.PI * c.radius() * c.radius();\n        case Square s -> s.side() * s.side();\n    };\n}",
          "type": "topic"
        },
        {
          "title": "Record patterns",
          "notes": "Java 21 record patterns deconstruct record components in supported matching contexts.",
          "code": "record Point(int x, int y) {}\nObject value = new Point(2, 3);\nif (value instanceof Point(int x, int y)) {\n    System.out.println(x + y); // 5\n}",
          "type": "topic"
        },
        {
          "title": "Switch expressions",
          "notes": "Arrow cases can produce a value. A block uses yield to return a case result.",
          "code": "int days = switch (month) {\n    case 4, 6, 9, 11 -> 30;\n    case 2 -> 28;\n    default -> 31;\n}; // Simplified non-leap-year example",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/language/java-language-changes-release.html"
      ]
    }
  ]
};

DATA.javaGuide7 = {
  "name": "Java I/O & NIO",
  "kind": "guide",
  "sectionTitle": "Java I/O and NIO guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Files and streams",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Paths and Files",
          "notes": "Path represents a filesystem path. Files offers operations for reading, writing and traversing files.",
          "code": "var path = java.nio.file.Path.of(\"notes.txt\");\njava.nio.file.Files.writeString(path, \"Hello\");\nString text = java.nio.file.Files.readString(path);",
          "type": "topic"
        },
        {
          "title": "Byte and character streams",
          "notes": "InputStream and OutputStream handle bytes. Reader and Writer handle characters using a charset when bridging to bytes.",
          "code": "try (var reader = java.nio.file.Files.newBufferedReader(\n        java.nio.file.Path.of(\"notes.txt\"),\n        java.nio.charset.StandardCharsets.UTF_8)) {\n    System.out.println(reader.readLine());\n}",
          "type": "topic"
        },
        {
          "title": "Buffered I/O",
          "notes": "Buffers reduce calls to the underlying resource. Close streams with try-with-resources.",
          "code": "try (var out = new java.io.BufferedWriter(\n        new java.io.FileWriter(\"notes.txt\",\n            java.nio.charset.StandardCharsets.UTF_8))) {\n    out.write(\"Hello\");\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/core/java-nio.html"
      ]
    },
    {
      "version": "Channels and buffers",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "ByteBuffer",
          "notes": "A buffer tracks position and limit. Flip switches from writing to reading the data just written.",
          "code": "var buffer = java.nio.ByteBuffer.allocate(8);\nbuffer.putInt(42);\nbuffer.flip();\nSystem.out.println(buffer.getInt()); // 42",
          "type": "topic"
        },
        {
          "title": "File channels",
          "notes": "FileChannel supports operations including reading at positions. A read may return fewer bytes than requested.",
          "code": "try (var channel = java.nio.channels.FileChannel.open(\n        java.nio.file.Path.of(\"notes.txt\"))) {\n    var buffer = java.nio.ByteBuffer.allocate(64);\n    int bytesRead = channel.read(buffer);\n    buffer.flip();\n}",
          "type": "topic"
        },
        {
          "title": "Directory traversal",
          "notes": "Files.walk returns a stream that holds open directory resources. Close it after use.",
          "code": "try (var paths = java.nio.file.Files.walk(java.nio.file.Path.of(\".\"), 2)) {\n    paths.filter(java.nio.file.Files::isRegularFile)\n        .forEach(System.out::println);\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/21/core/java-nio.html"
      ]
    }
  ]
};

DATA.javaGuide8 = {
  "name": "Java Testing",
  "kind": "guide",
  "sectionTitle": "Java testing guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Unit tests",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "JUnit assertions",
          "notes": "A unit test exercises a small behavior and asserts its outcome. Examples use JUnit Jupiter imports.",
          "code": "import org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.assertEquals;\n\nclass MathTest {\n    @Test void addsNumbers() {\n        assertEquals(5, 2 + 3);\n    }\n}",
          "type": "topic"
        },
        {
          "title": "Parameterized tests",
          "notes": "Run the same test with multiple inputs using a source of arguments.",
          "code": "import org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.ValueSource;\nimport static org.junit.jupiter.api.Assertions.assertTrue;\n\nclass NumberTest {\n    @ParameterizedTest\n    @ValueSource(ints = {2, 4, 6})\n    void even(int n) { assertTrue(n % 2 == 0); }\n}",
          "type": "topic"
        },
        {
          "title": "Testing exceptions",
          "notes": "Assert the expected exception type and inspect details when they are part of the contract.",
          "code": "import static org.junit.jupiter.api.Assertions.assertThrows;\n\nvar error = assertThrows(NumberFormatException.class,\n    () -> Integer.parseInt(\"abc\"));",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.junit.org/5.14.3/writing-tests/parameterized-classes-and-tests.html",
        "https://junit.org/junit5/docs/current/user-guide/",
        "https://site.mockito.org/javadoc/current/org/mockito/Mockito.html"
      ]
    },
    {
      "version": "Test doubles and integration",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Mockito stubbing",
          "notes": "A mock supplies controlled behavior for a collaborator. Stub only interactions relevant to the test.",
          "code": "import static org.mockito.Mockito.*;\n\ninterface Prices { int price(String item); }\nPrices prices = mock(Prices.class);\nwhen(prices.price(\"book\")).thenReturn(12);\nint total = prices.price(\"book\"); // 12",
          "type": "topic"
        },
        {
          "title": "Verifying interactions",
          "notes": "Verify an interaction when the call itself is part of the observable behavior.",
          "code": "import static org.mockito.Mockito.*;\n\ninterface Recorder { void record(String value); }\nRecorder recorder = mock(Recorder.class);\nrecorder.record(\"done\");\nverify(recorder).record(\"done\");",
          "type": "topic"
        },
        {
          "title": "Integration tests",
          "notes": "Integration tests exercise components together. Use isolated test resources and clean them up.",
          "code": "import org.junit.jupiter.api.Test;\nimport org.junit.jupiter.api.io.TempDir;\nimport java.nio.file.*;\nimport static org.junit.jupiter.api.Assertions.assertEquals;\n\nclass FileTest {\n    @TempDir Path dir;\n    @Test void roundTrip() throws Exception {\n        Path file = dir.resolve(\"note.txt\");\n        Files.writeString(file, \"hello\");\n        assertEquals(\"hello\", Files.readString(file));\n    }\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.junit.org/5.14.3/writing-tests/parameterized-classes-and-tests.html",
        "https://junit.org/junit5/docs/current/user-guide/",
        "https://site.mockito.org/javadoc/current/org/mockito/Mockito.html"
      ]
    }
  ]
};

DATA.javaGuide9 = {
  "name": "Java Spring Framework",
  "kind": "guide",
  "sectionTitle": "Spring Framework guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Container and wiring",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "IoC and dependency injection",
          "notes": "The container creates and wires beans. Constructor injection makes required dependencies explicit.",
          "code": "interface Greeting { String text(); }\n@org.springframework.stereotype.Service\nclass HelloGreeting implements Greeting {\n    public String text() { return \"Hello\"; }\n}\n@org.springframework.stereotype.Service\nclass Welcome {\n    private final Greeting greeting;\n    Welcome(Greeting greeting) { this.greeting = greeting; }\n}",
          "type": "topic"
        },
        {
          "title": "Bean configuration",
          "notes": "A configuration class can declare objects with @Bean. Method parameters can receive other beans.",
          "code": "@org.springframework.context.annotation.Configuration\nclass AppConfig {\n    @org.springframework.context.annotation.Bean\n    java.time.Clock clock() { return java.time.Clock.systemUTC(); }\n}",
          "type": "topic"
        },
        {
          "title": "Bean lifecycle",
          "notes": "The container instantiates and configures a bean, runs initialization callbacks, and may invoke destruction callbacks when its scope ends.",
          "code": "class ReportCache {\n    @jakarta.annotation.PostConstruct\n    void initialize() { System.out.println(\"Initialize cache\"); }\n    @jakarta.annotation.PreDestroy\n    void close() { System.out.println(\"Release resources\"); }\n}",
          "type": "topic"
        },
        {
          "title": "Scopes",
          "notes": "Singleton is one bean instance per container and bean definition by default. Prototype creates a new instance when requested.",
          "code": "@org.springframework.context.annotation.Bean\n@org.springframework.context.annotation.Scope(\"prototype\")\nTask task() { return new Task(); }\nclass Task {}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/core/beans.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html",
        "https://docs.spring.io/spring-framework/reference/core/aop.html"
      ]
    },
    {
      "version": "Application services",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "AOP",
          "notes": "Spring AOP applies cross-cutting behavior through proxies around eligible method calls.",
          "code": "@org.aspectj.lang.annotation.Aspect\n@org.springframework.stereotype.Component\nclass Timing {\n    @org.aspectj.lang.annotation.Before(\"execution(* example.service..*(..))\")\n    public void before() { System.out.println(\"Service call\"); }\n}\n// Requires Spring AOP configuration and a matching package.",
          "type": "topic"
        },
        {
          "title": "Transactions",
          "notes": "A transactional boundary groups database work. In default proxy mode, calls must pass through the proxy for advice to apply.",
          "code": "@org.springframework.stereotype.Service\nclass TransferService {\n    @org.springframework.transaction.annotation.Transactional\n    public void transfer() {\n        // Update both balances through a repository.\n    }\n}\n// Requires a configured transaction manager.",
          "type": "topic"
        },
        {
          "title": "Spring Boot and Spring Framework",
          "notes": "Boot supplies conventions and auto-configuration on top of Spring Framework. A Boot application starts a Spring context.",
          "code": "@org.springframework.boot.autoconfigure.SpringBootApplication\npublic class Application {\n    public static void main(String[] args) {\n        org.springframework.boot.SpringApplication.run(Application.class, args);\n    }\n}\n// Requires Spring Boot dependencies.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/core/beans.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html",
        "https://docs.spring.io/spring-framework/reference/core/aop.html"
      ]
    }
  ]
};

DATA.javaGuide10 = {
  "name": "Java JPA & Hibernate",
  "kind": "guide",
  "sectionTitle": "JPA and Hibernate guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Mapping and lifecycle",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Entities and identifiers",
          "notes": "An entity has persistent identity. Jakarta Persistence defines the API; Hibernate ORM is an implementation.",
          "code": "import jakarta.persistence.*;\n\n@Entity\nclass Author {\n    @Id @GeneratedValue\n    private Long id;\n    private String name;\n    protected Author() {}\n    Author(String name) { this.name = name; }\n}",
          "type": "topic"
        },
        {
          "title": "Entity lifecycle",
          "notes": "A new entity can become managed through persist. A managed entity is tracked by the persistence context; detached entities are outside it.",
          "code": "// Inside an active transaction with an EntityManager em\nAuthor author = new Author(\"Ada\");\nem.persist(author);\nem.flush();\nem.detach(author);",
          "type": "topic"
        },
        {
          "title": "Relationships",
          "notes": "Map associations with cardinality annotations. In a bidirectional one-to-many relationship, mappedBy identifies the owning side's field.",
          "code": "@Entity\nclass Book {\n    protected Book() {}\n    @Id @GeneratedValue Long id;\n    @ManyToOne(fetch = FetchType.LAZY) Author author;\n}\n@Entity\nclass Author {\n    protected Author() {}\n    @Id @GeneratedValue Long id;\n    @OneToMany(mappedBy = \"author\")\n    java.util.List<Book> books = new java.util.ArrayList<>();\n}\n// Illustrative mapping; place public entities in their own files.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
        "https://docs.hibernate.org/orm/7.1/userguide/html_single/"
      ]
    },
    {
      "version": "Queries and performance",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "JPQL",
          "notes": "JPQL queries entity names and fields. Bind parameters with setParameter.",
          "code": "var authors = em.createQuery(\n    \"select a from Author a where a.name = :name\", Author.class)\n    .setParameter(\"name\", \"Ada\")\n    .getResultList();",
          "type": "topic"
        },
        {
          "title": "Fetching and N+1",
          "notes": "Accessing associations for many entities can cause additional queries. A fetch join can load a needed association with the query.",
          "code": "var books = em.createQuery(\n    \"select b from Book b join fetch b.author\", Book.class)\n    .getResultList();",
          "type": "topic"
        },
        {
          "title": "Transactions and versioning",
          "notes": "A version field supports optimistic locking when concurrent updates conflict.",
          "code": "@Entity\nclass Product {\n    @Id @GeneratedValue Long id;\n    @Version long version;\n    String name;\n}",
          "type": "topic"
        },
        {
          "title": "Caching",
          "notes": "The persistence context maintains managed instances. An optional second-level cache can share cached state across contexts, subject to provider configuration.",
          "code": "// Within the same persistence context\nAuthor first = em.find(Author.class, id);\nAuthor again = em.find(Author.class, id);\nSystem.out.println(first == again); // true for the managed identity",
          "type": "topic"
        }
      ],
      "sources": [
        "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
        "https://docs.hibernate.org/orm/7.1/userguide/html_single/"
      ]
    }
  ]
};

DATA.javaGuide11 = {
  "name": "Java Architecture Patterns",
  "kind": "guide",
  "sectionTitle": "Architecture patterns guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Application structure",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Layered architecture",
          "notes": "Separate presentation, application logic and persistence responsibilities. Define dependencies deliberately between layers.",
          "code": "Controller → Service → Repository\n              ↓\n           Domain model",
          "type": "topic"
        },
        {
          "title": "MVC",
          "notes": "Model, view and controller separate domain state, presentation and request handling.",
          "code": "Request → Controller → Model\n             ↓\n            View → Response",
          "type": "topic"
        },
        {
          "title": "Repository",
          "notes": "A repository presents a collection-like interface to domain objects and hides persistence details.",
          "code": "interface BookRepository {\n    java.util.Optional<Book> findById(long id);\n    void save(Book book);\n}\nrecord Book(long id, String title) {}",
          "type": "topic"
        },
        {
          "title": "Dependency injection",
          "notes": "Supply collaborators from outside a class. Constructor injection makes dependencies visible.",
          "code": "class Catalog {\n    private final BookRepository books;\n    Catalog(BookRepository books) { this.books = books; }\n    java.util.Optional<Book> find(long id) { return books.findById(id); }\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://martinfowler.com/eaaCatalog/",
        "https://martinfowler.com/eaaCatalog/repository.html"
      ]
    },
    {
      "version": "Boundaries",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Ports and adapters",
          "notes": "A domain-facing port expresses an operation. An adapter connects it to a particular external mechanism.",
          "code": "interface PriceSource { int price(String sku); }\nclass FixedPriceSource implements PriceSource {\n    public int price(String sku) { return 100; }\n}",
          "type": "topic"
        },
        {
          "title": "Domain events",
          "notes": "An event represents a fact that occurred. Decide how delivery, ordering and failures are handled when crossing process boundaries.",
          "code": "record OrderPlaced(long orderId, java.time.Instant at) {}\ninterface EventPublisher { void publish(OrderPlaced event); }",
          "type": "topic"
        },
        {
          "title": "Choosing boundaries",
          "notes": "Begin with cohesive modules and introduce boundaries around independently changing responsibilities. Extra layers increase coordination cost.",
          "code": "// Example module dependencies\ncatalog → pricing\ncatalog → inventory\n// Keep domain rules close to their owning module.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://martinfowler.com/eaaCatalog/",
        "https://martinfowler.com/eaaCatalog/repository.html"
      ]
    }
  ]
};

DATA.javaGuide12 = {
  "name": "Java Advanced",
  "kind": "guide",
  "sectionTitle": "Advanced Java guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Runtime metadata",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Annotations",
          "notes": "Annotations attach metadata to program elements. Retention controls whether the annotation is available at runtime.",
          "code": "@java.lang.annotation.Retention(\n    java.lang.annotation.RetentionPolicy.RUNTIME)\n@interface Label { String value(); }\n@Label(\"Report\")\nclass Report {}",
          "type": "topic"
        },
        {
          "title": "Reflection",
          "notes": "Reflection can inspect runtime class metadata. Use ordinary typed calls when the type is already known.",
          "code": "class Report { public String title() { return \"Report\"; } }\nvar method = Report.class.getMethod(\"title\");\nObject result = method.invoke(new Report());\n// Handle ReflectiveOperationException.",
          "type": "topic"
        },
        {
          "title": "Method handles",
          "notes": "Method handles represent typed operations and can be composed. They are useful in runtimes and framework infrastructure.",
          "code": "var constant = java.lang.invoke.MethodHandles.constant(String.class, \"hello\");\nString text = (String) constant.invokeExact();\n// invokeExact requires handling Throwable.",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/21/docs/api/java.base/java/lang/reflect/package-summary.html",
        "https://docs.oracle.com/javase/21/docs/api/java.base/java/lang/invoke/package-summary.html",
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html"
      ]
    },
    {
      "version": "Language infrastructure",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Modules",
          "notes": "A module declares dependencies and exported packages. Put module-info.java at the module source root.",
          "code": "// module-info.java\nmodule example.catalog {\n    requires java.base;\n    exports example.catalog;\n}",
          "type": "topic"
        },
        {
          "title": "ServiceLoader",
          "notes": "ServiceLoader discovers implementations of a service interface through configured providers.",
          "code": "interface Formatter { String format(String value); }\nvar providers = java.util.ServiceLoader.load(Formatter.class);\nfor (Formatter provider : providers) {\n    System.out.println(provider.format(\"hello\"));\n}\n// Register a provider through a module or META-INF/services.",
          "type": "topic"
        },
        {
          "title": "Annotation processing",
          "notes": "An annotation processor can generate source files during compilation. Processors run in the compiler environment.",
          "code": "@javax.annotation.processing.SupportedAnnotationTypes(\"*\")\n@javax.annotation.processing.SupportedSourceVersion(\n    javax.lang.model.SourceVersion.RELEASE_21)\npublic class ExampleProcessor extends javax.annotation.processing.AbstractProcessor {\n    public boolean process(\n        java.util.Set<? extends javax.lang.model.element.TypeElement> annotations,\n        javax.annotation.processing.RoundEnvironment round) {\n        return false;\n    }\n}",
          "type": "topic"
        }
      ],
      "sources": [
        "https://docs.oracle.com/javase/21/docs/api/java.base/java/lang/reflect/package-summary.html",
        "https://docs.oracle.com/javase/21/docs/api/java.base/java/lang/invoke/package-summary.html",
        "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html"
      ]
    }
  ]
};

// Curated Java feature updates from official OpenJDK JEP and release pages.
window.DATA = window.DATA || {};
window.DATA.javaNews = {
  "name": "Java News & Previews",
  "kind": "guide",
  "sectionFor": "Java",
  "sectionTitle": "Java News & Previews",
  "itemLabel": "features",
  "releases": [
    {
      "version": "JEP 542 · PEM Encodings of Cryptographic Objects",
      "versionOrder": 1,
      "date": "2026-09-09",
      "releaseMonth": "JDK 28 · targeted standard API · updated 2026-09-09",
      "changes": [
        {
          "title": "Encode a public key as PEM",
          "type": "targeted",
          "notes": "JEP 542 adds standard PEM encoding and decoding for keys, certificates, and certificate revocation lists. It is marked completed for JDK 28; JDK 28 is not generally available yet, so verify against the JDK 28 build you use. The release schedule currently lists GA for 2027-03-09. This is a curated selection, not the complete JDK 28 feature list.",
          "code": "import java.security.KeyPairGenerator;\nimport java.security.PEMEncoder;\n\nclass PemDemo {\n    public static void main(String[] args) throws Exception {\n        var generator = KeyPairGenerator.getInstance(\"EC\");\n        generator.initialize(256);\n        var keyPair = generator.generateKeyPair();\n        String pem = PEMEncoder.of().encodeToString(keyPair.getPublic());\n        System.out.println(pem);\n    }\n}\n// JDK 28 EA:\n// javac PemDemo.java\n// java PemDemo"
        }
      ],
      "sources": [
        "https://openjdk.org/jeps/542",
        "https://openjdk.org/projects/jdk/28/"
      ]
    },
    {
      "version": "JEP 543 · Structured Concurrency",
      "versionOrder": 2,
      "date": "2026-10-17",
      "releaseMonth": "JDK 28 · targeted for finalization · updated 2026-10-17",
      "changes": [
        {
          "title": "Run related tasks as one scoped operation",
          "type": "targeted",
          "notes": "JEP 543 targets finalizing the API in JDK 28 after several preview rounds. A task scope joins related subtasks together and coordinates their lifetimes and failures. JDK 28 is not generally available yet; its current schedule lists GA for 2027-03-09.",
          "code": "import java.util.concurrent.StructuredTaskScope;\n\nclass ScopeDemo {\n    static int sum() throws Exception {\n        try (var scope = StructuredTaskScope.open()) {\n            var first = scope.fork(() -> 20);\n            var second = scope.fork(() -> 22);\n            scope.join();\n            return first.get() + second.get();\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(sum()); // 42\n    }\n}\n// JDK 28 EA:\n// javac ScopeDemo.java\n// java ScopeDemo"
        }
      ],
      "sources": [
        "https://openjdk.org/jeps/543",
        "https://openjdk.org/projects/jdk/28/"
      ]
    },
    {
      "version": "JEP 540 · Simple JSON API",
      "versionOrder": 3,
      "date": "2026-11-12",
      "releaseMonth": "JDK 28 · incubator · updated 2026-11-12",
      "changes": [
        {
          "title": "Parse and navigate JSON",
          "type": "incubator",
          "notes": "JEP 540 introduces a small standard API for parsing and generating JSON. It is an incubating JDK API, not a replacement for established JSON libraries or a finalized Java SE API. Add the incubator module when compiling and running.",
          "code": "import jdk.incubator.json.Json;\nimport jdk.incubator.json.JsonValue;\n\nclass JsonDemo {\n    public static void main(String[] args) {\n        JsonValue root = Json.parse(\"{\\\"service\\\":{\\\"ready\\\":true}}\");\n        System.out.println(root.get(\"service\").get(\"ready\").asBoolean());\n    }\n}\n// JDK 28 EA: javac --add-modules jdk.incubator.json JsonDemo.java\n//            java --add-modules jdk.incubator.json JsonDemo"
        }
      ],
      "sources": [
        "https://openjdk.org/jeps/540",
        "https://openjdk.org/projects/jdk/28/"
      ]
    },
    {
      "version": "JEP 547 · Lazy Constants",
      "versionOrder": 4,
      "date": "2026-11-30",
      "releaseMonth": "JDK 28 · fourth preview · updated 2026-11-30",
      "changes": [
        {
          "title": "Initialize immutable values on first use",
          "type": "preview",
          "notes": "The fourth preview of LazyConstant lets a value be computed on demand, then safely reused as an immutable constant. Preview APIs may change and are disabled unless preview is enabled; use a matching JDK 28 build.",
          "code": "import java.lang.LazyConstant;\n\nclass LazyDemo {\n    private static final LazyConstant<String> LABEL =\n        LazyConstant.of(() -> \"Ready\");\n\n    public static void main(String[] args) {\n        System.out.println(LABEL.get()); // Ready; computed once\n    }\n}\n// JDK 28 EA: javac --enable-preview --release 28 LazyDemo.java\n//            java --enable-preview LazyDemo"
        }
      ],
      "sources": [
        "https://openjdk.org/jeps/547",
        "https://openjdk.org/projects/jdk/28/"
      ]
    },
    {
      "version": "JEP 548 · Vector API",
      "versionOrder": 5,
      "date": "2026-12-03",
      "releaseMonth": "JDK 28 · thirteenth incubator · updated 2026-12-03",
      "changes": [
        {
          "title": "Multiply values with portable SIMD vectors",
          "type": "incubator",
          "notes": "The thirteenth incubation adds Float16 vector support. The API expresses operations that may map to CPU vector instructions; performance depends on the runtime and hardware. It remains incubating, so enable its module.",
          "code": "import java.util.Arrays;\nimport jdk.incubator.vector.IntVector;\nimport jdk.incubator.vector.VectorSpecies;\n\nclass VectorDemo {\n    private static final VectorSpecies<Integer> SPECIES =\n        IntVector.SPECIES_PREFERRED;\n\n    public static void main(String[] args) {\n        int[] values = new int[SPECIES.length()];\n        Arrays.fill(values, 3);\n        var doubled = IntVector.fromArray(SPECIES, values, 0).mul(2);\n        System.out.println(Arrays.toString(doubled.toArray()));\n    }\n}\n// JDK 28 EA: javac --add-modules jdk.incubator.vector VectorDemo.java\n//            java --add-modules jdk.incubator.vector VectorDemo"
        }
      ],
      "sources": [
        "https://openjdk.org/jeps/548",
        "https://openjdk.org/projects/jdk/28/"
      ]
    },
    {
      "version": "JEP 401 · Value Objects",
      "versionOrder": 6,
      "date": "2026-12-22",
      "releaseMonth": "JDK 28 · preview · updated 2026-12-22",
      "changes": [
        {
          "title": "Try a value record",
          "type": "preview",
          "notes": "JEP 401 previews immutable, identity-free objects and value classes. Preview syntax and behavior are subject to change; compile and run with preview enabled on JDK 28.",
          "code": "value record Point(int x, int y) {}\n\nclass PointDemo {\n    public static void main(String[] args) {\n        var a = new Point(2, 3);\n        var b = new Point(2, 3);\n        System.out.println(a == b); // true for value objects\n    }\n}\n// JDK 28 EA: javac --enable-preview --release 28 PointDemo.java\n//            java --enable-preview PointDemo"
        }
      ],
      "sources": [
        "https://openjdk.org/jeps/401",
        "https://openjdk.org/projects/jdk/28/"
      ]
    }
  ]
};

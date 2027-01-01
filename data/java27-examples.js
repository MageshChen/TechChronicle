// Example fragments for the Java 27 release timeline.
(() => {
  const release = window.DATA?.java?.releases.find(r => r.version === "27");
  if (!release) throw new Error("Java 27 release not loaded");
  const examples = {
  "Compact object headers by default": "// JDK 27 HotSpot: inspect the default VM flag\n// Run in a terminal:\n// java -XX:+PrintFlagsFinal -version\n// Look for UseCompactObjectHeaders = true.",
  "Lazy constants, third preview": "// JDK 27 preview. Compile and run with --enable-preview.\npublic class LazyDemo {\n    private static final LazyConstant<String> LABEL =\n        LazyConstant.of(() -> {\n            System.out.println(\"Computing label\");\n            return \"Ready\";\n        });\n\n    public static void main(String[] args) {\n        System.out.println(LABEL.get());\n        System.out.println(LABEL.get()); // Reuses the value\n    }\n}",
  "Vector API, twelfth incubator": "// Compile and run with --add-modules jdk.incubator.vector\nimport jdk.incubator.vector.IntVector;\nimport jdk.incubator.vector.VectorSpecies;\nimport java.util.Arrays;\n\npublic class VectorDemo {\n    public static void main(String[] args) {\n        VectorSpecies<Integer> species = IntVector.SPECIES_PREFERRED;\n        int[] input = new int[species.length()];\n        Arrays.fill(input, 3);\n        var result = IntVector.fromArray(species, input, 0).mul(2);\n        System.out.println(Arrays.toString(result.toArray()));\n    }\n}"
};
  for (const change of release.changes) {
    if (Object.hasOwn(examples, change.title)) change.code = examples[change.title];
  }
})();

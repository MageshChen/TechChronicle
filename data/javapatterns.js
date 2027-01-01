window.DATA = window.DATA || {};
DATA.javaPatterns = {
  "name": "Java Design Patterns",
  "kind": "patterns",
  "releases": [
    {
      "version": "Creational",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 patterns",
      "changes": [
        {
          "title": "Singleton",
          "type": "creational",
          "notes": "Provide one shared instance. Use for a stateless shared service. Trade-off: global access can complicate testing.",
          "code": "enum AppSettings {\n    INSTANCE;\n    String theme() { return \"light\"; }\n}\n// Usage\nString theme = AppSettings.INSTANCE.theme();"
        },
        {
          "title": "Factory Method",
          "type": "creational",
          "notes": "Let a subclass choose the product to create. Use when creation varies by implementation. Trade-off: adds classes.",
          "code": "interface Greeting { String text(); }\nclass EnglishGreeting implements Greeting {\n    public String text() { return \"Hello\"; }\n}\nabstract class GreetingCreator {\n    abstract Greeting create();\n    String greet() { return create().text(); }\n}\nclass EnglishCreator extends GreetingCreator {\n    Greeting create() { return new EnglishGreeting(); }\n}"
        },
        {
          "title": "Builder",
          "type": "creational",
          "notes": "Construct a value step by step. Use for objects with many optional fields. Trade-off: extra boilerplate.",
          "code": "record Profile(String name, String city) {\n    static class Builder {\n        private String name;\n        private String city = \"Unknown\";\n        Builder name(String v) { name = v; return this; }\n        Builder city(String v) { city = v; return this; }\n        Profile build() { return new Profile(name, city); }\n    }\n}\n// Usage\nProfile p = new Profile.Builder().name(\"Ada\").city(\"London\").build();"
        },
        {
          "title": "Prototype",
          "type": "creational",
          "notes": "Create new objects by copying an existing object. Use when a template has many fields. Trade-off: mutable fields may need deep copies.",
          "code": "class Document {\n    String title;\n    Document(String title) { this.title = title; }\n    Document(Document other) { this.title = other.title; }\n}\nDocument original = new Document(\"Draft\");\nDocument copy = new Document(original);"
        }
      ]
    },
    {
      "version": "Structural",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 patterns",
      "changes": [
        {
          "title": "Adapter",
          "type": "structural",
          "notes": "Wrap an existing interface in one the caller expects. Use to integrate incompatible APIs. Trade-off: another layer to maintain.",
          "code": "interface Speaker { void speak(String text); }\nclass LegacyPrinter {\n    void printLine(String s) { System.out.println(s); }\n}\nclass PrinterAdapter implements Speaker {\n    private final LegacyPrinter printer;\n    PrinterAdapter(LegacyPrinter p) { printer = p; }\n    public void speak(String text) { printer.printLine(text); }\n}"
        },
        {
          "title": "Decorator",
          "type": "structural",
          "notes": "Wrap an object to add behavior while keeping its interface. Use for optional enhancements. Trade-off: deeply nested wrappers can be hard to trace.",
          "code": "interface Text { String render(); }\nclass PlainText implements Text {\n    public String render() { return \"Hello\"; }\n}\nclass Brackets implements Text {\n    private final Text inner;\n    Brackets(Text inner) { this.inner = inner; }\n    public String render() { return \"[\" + inner.render() + \"]\"; }\n}\nText text = new Brackets(new PlainText());\nSystem.out.println(text.render()); // [Hello]"
        },
        {
          "title": "Facade",
          "type": "structural",
          "notes": "Offer a simple entry point to a group of components. Use to simplify common workflows. Trade-off: the facade can grow too broad.",
          "code": "class Grinder { void grind() { System.out.println(\"Grinding\"); } }\nclass Brewer { void brew() { System.out.println(\"Brewing\"); } }\nclass CoffeeMaker {\n    private final Grinder grinder = new Grinder();\n    private final Brewer brewer = new Brewer();\n    void makeCoffee() { grinder.grind(); brewer.brew(); }\n}"
        },
        {
          "title": "Proxy",
          "type": "structural",
          "notes": "Provide a stand-in that controls access to an object. Use for deferred creation or caching. Trade-off: indirection can obscure cost.",
          "code": "interface Report { String read(); }\nclass DetailedReport implements Report {\n    public String read() { return \"Monthly totals\"; }\n}\nclass LazyReport implements Report {\n    private Report real;\n    public String read() {\n        if (real == null) real = new DetailedReport();\n        return real.read();\n    }\n}"
        }
      ]
    },
    {
      "version": "Behavioral",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 patterns",
      "changes": [
        {
          "title": "Strategy",
          "type": "behavioral",
          "notes": "Encapsulate interchangeable algorithms. Use when behavior varies by context. Trade-off: callers must select a strategy.",
          "code": "interface Discount { double apply(double price); }\nclass Checkout {\n    private final Discount discount;\n    Checkout(Discount discount) { this.discount = discount; }\n    double total(double price) { return discount.apply(price); }\n}\nCheckout checkout = new Checkout(price -> price * 0.9);\nSystem.out.println(checkout.total(100)); // 90.0"
        },
        {
          "title": "Observer",
          "type": "behavioral",
          "notes": "Notify subscribers when a subject changes. Use for event-driven updates. Trade-off: subscriptions need lifecycle management.",
          "code": "class Counter {\n    private final java.util.List<java.util.function.IntConsumer> listeners =\n        new java.util.ArrayList<>();\n    private int value;\n    void subscribe(java.util.function.IntConsumer listener) {\n        listeners.add(listener);\n    }\n    void increment() {\n        value++;\n        listeners.forEach(listener -> listener.accept(value));\n    }\n}\nCounter counter = new Counter();\ncounter.subscribe(System.out::println);\ncounter.increment(); // 1"
        },
        {
          "title": "Command",
          "type": "behavioral",
          "notes": "Represent a request as an object. Use for queued actions or undoable operations. Trade-off: creates more objects and types.",
          "code": "interface Command { void execute(); }\nclass SetTitle implements Command {\n    private final StringBuilder target;\n    private final String title;\n    SetTitle(StringBuilder target, String title) {\n        this.target = target; this.title = title;\n    }\n    public void execute() { target.setLength(0); target.append(title); }\n}\nStringBuilder title = new StringBuilder();\nCommand command = new SetTitle(title, \"Notes\");\ncommand.execute();"
        },
        {
          "title": "Template Method",
          "type": "behavioral",
          "notes": "Define an algorithm skeleton and let subclasses customize steps. Use for workflows with fixed order. Trade-off: inheritance tightly couples variants.",
          "code": "abstract class Recipe {\n    final void prepare() {\n        boilWater();\n        brew();\n        System.out.println(\"Serve\");\n    }\n    void boilWater() { System.out.println(\"Boil water\"); }\n    abstract void brew();\n}\nclass Tea extends Recipe {\n    void brew() { System.out.println(\"Steep tea\"); }\n}\nnew Tea().prepare();"
        }
      ]
    }
  ]
};

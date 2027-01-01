window.DATA = window.DATA || {};
DATA.javaPatterns = {
  "name": "Java Design Patterns",
  "kind": "patterns",
  "releases": [
    {
      "version": "Creational",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "5 patterns",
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
        },
        {
          "title": "Abstract Factory",
          "notes": "Create families of related products through a common factory interface. Use when products must be compatible. Trade-off: adding a product type changes every factory.",
          "code": "interface Button { String draw(); }\ninterface Menu { String draw(); }\ninterface WidgetFactory {\n    Button button();\n    Menu menu();\n}\nclass LightWidgets implements WidgetFactory {\n    public Button button() { return () -> \"Light button\"; }\n    public Menu menu() { return () -> \"Light menu\"; }\n}\nWidgetFactory factory = new LightWidgets();\nSystem.out.println(factory.button().draw());",
          "type": "creational"
        }
      ]
    },
    {
      "version": "Structural",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "7 patterns",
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
        },
        {
          "title": "Bridge",
          "notes": "Separate an abstraction from its implementation so each can vary independently. Use for multiple dimensions of variation. Trade-off: more interfaces and wiring.",
          "code": "interface Renderer { String drawCircle(double radius); }\nclass TextRenderer implements Renderer {\n    public String drawCircle(double r) { return \"Circle \" + r; }\n}\nclass Circle {\n    private final Renderer renderer;\n    Circle(Renderer renderer) { this.renderer = renderer; }\n    String draw(double r) { return renderer.drawCircle(r); }\n}",
          "type": "structural"
        },
        {
          "title": "Composite",
          "notes": "Treat individual objects and groups uniformly through a shared interface. Use for tree structures. Trade-off: constraints on child types can be harder to express.",
          "code": "interface Part { int price(); }\nrecord Item(int price) implements Part {}\nclass Bundle implements Part {\n    private final java.util.List<Part> parts = new java.util.ArrayList<>();\n    void add(Part part) { parts.add(part); }\n    public int price() { return parts.stream().mapToInt(Part::price).sum(); }\n}\nvar bundle = new Bundle();\nbundle.add(new Item(10));\nbundle.add(new Item(20));\nSystem.out.println(bundle.price()); // 30",
          "type": "structural"
        },
        {
          "title": "Flyweight",
          "notes": "Share immutable intrinsic state among many objects and supply varying state externally. Use when repeated state dominates memory. Trade-off: sharing complicates ownership.",
          "code": "record TileStyle(String color) {}\nclass Styles {\n    private final java.util.Map<String, TileStyle> cache = new java.util.HashMap<>();\n    TileStyle forColor(String color) {\n        return cache.computeIfAbsent(color, TileStyle::new);\n    }\n}\nrecord Tile(int x, int y, TileStyle style) {}\nvar styles = new Styles();\nvar a = new Tile(1, 2, styles.forColor(\"blue\"));\nvar b = new Tile(3, 4, styles.forColor(\"blue\"));",
          "type": "structural"
        }
      ]
    },
    {
      "version": "Behavioral",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "11 patterns",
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
        },
        {
          "title": "Chain of Responsibility",
          "notes": "Pass a request through a sequence of handlers until one handles it. Use for configurable processing chains. Trade-off: a request may go unhandled.",
          "code": "interface Handler { String handle(int amount); }\nclass SmallOrder implements Handler {\n    private final Handler next;\n    SmallOrder(Handler next) { this.next = next; }\n    public String handle(int amount) {\n        return amount < 100 ? \"Small\" : next.handle(amount);\n    }\n}\nHandler chain = new SmallOrder(amount -> \"Large\");\nSystem.out.println(chain.handle(40)); // Small",
          "type": "behavioral"
        },
        {
          "title": "Interpreter",
          "notes": "Represent grammar rules as objects that evaluate expressions. Use for small languages. Trade-off: complex grammars can require many classes.",
          "code": "interface Expr { int eval(); }\nrecord NumberExpr(int value) implements Expr {\n    public int eval() { return value; }\n}\nrecord Add(Expr left, Expr right) implements Expr {\n    public int eval() { return left.eval() + right.eval(); }\n}\nExpr expression = new Add(new NumberExpr(2), new NumberExpr(3));\nSystem.out.println(expression.eval()); // 5",
          "type": "behavioral"
        },
        {
          "title": "Iterator",
          "notes": "Expose traversal independently of a collection's representation. Use to hide traversal details. Trade-off: mutation during iteration needs a defined policy.",
          "code": "class Countdown implements Iterable<Integer> {\n    public java.util.Iterator<Integer> iterator() {\n        return new java.util.Iterator<>() {\n            int next = 3;\n            public boolean hasNext() { return next > 0; }\n            public Integer next() {\n                if (!hasNext()) throw new java.util.NoSuchElementException();\n                return next--;\n            }\n        };\n    }\n}\nfor (int n : new Countdown()) System.out.println(n);",
          "type": "behavioral"
        },
        {
          "title": "Mediator",
          "notes": "Centralize interactions among collaborating objects. Use when peers would otherwise be tightly coupled. Trade-off: the mediator can become complex.",
          "code": "class MeetingRoom {\n    void announce(String speaker, String message) {\n        System.out.println(speaker + \": \" + message);\n    }\n}\nrecord Participant(String name, MeetingRoom room) {\n    void say(String message) { room.announce(name, message); }\n}\nnew Participant(\"Ada\", new MeetingRoom()).say(\"Hello\");",
          "type": "behavioral"
        },
        {
          "title": "Memento",
          "notes": "Capture a snapshot that can restore an object's state. Use for undo or checkpoints. Trade-off: snapshots consume memory.",
          "code": "class Counter {\n    private int value;\n    record Snapshot(int value) {}\n    void increment() { value++; }\n    Snapshot save() { return new Snapshot(value); }\n    void restore(Snapshot snapshot) { value = snapshot.value(); }\n}\nvar counter = new Counter();\nvar saved = counter.save();\ncounter.increment();\ncounter.restore(saved);",
          "type": "behavioral"
        },
        {
          "title": "State",
          "notes": "Delegate behavior to an object representing the current state. Use when transitions change behavior. Trade-off: simple state machines may need fewer abstractions.",
          "code": "interface State { void next(Player player); }\nclass Playing implements State {\n    public void next(Player p) { p.state = new Paused(); }\n}\nclass Paused implements State {\n    public void next(Player p) { p.state = new Playing(); }\n}\nclass Player {\n    State state = new Paused();\n    void toggle() { state.next(this); }\n}",
          "type": "behavioral"
        },
        {
          "title": "Visitor",
          "notes": "Move an operation into a visitor that handles each element type. Use when operations change more often than element types. Trade-off: adding an element type changes visitors.",
          "code": "interface Element { void accept(Visitor visitor); }\ninterface Visitor {\n    void visit(Book book);\n    void visit(Pen pen);\n}\nrecord Book() implements Element {\n    public void accept(Visitor visitor) { visitor.visit(this); }\n}\nrecord Pen() implements Element {\n    public void accept(Visitor visitor) { visitor.visit(this); }\n}\nclass Printer implements Visitor {\n    public void visit(Book b) { System.out.println(\"Book\"); }\n    public void visit(Pen p) { System.out.println(\"Pen\"); }\n}",
          "type": "behavioral"
        }
      ]
    }
  ]
};

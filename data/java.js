window.DATA = window.DATA || {};
DATA.java = {
  "name": "Java",
  "releases": [
    {
      "version": "1.0 / 1.0.2",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "1996-01 (1.0); 1996-05 (1.0.2)",
      "lts": false,
      "changes": [
        {
          "title": "Portable bytecode",
          "type": "added",
          "notes": "The compiler produces class files for a Java virtual machine. A compatible VM can execute the same class files on different host systems.",
          "code": "class Hello { public static void main(String[] args) { System.out.println(\"Hello\"); } }"
        },
        {
          "title": "Thread and synchronization",
          "type": "added",
          "notes": "The original platform supplied Thread and Runnable for concurrent execution. start() schedules a new thread, while join() waits for it to finish. synchronized protects a monitor while a block runs.",
          "code": "Thread worker = new Thread(new Runnable() {\n  public void run() { System.out.println(\"Working\"); }\n});\nworker.start();\nworker.join(); // inside a method that handles InterruptedException",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Core classes",
          "type": "added",
          "notes": "Object, String and the basic I/O classes provided building blocks for objects, text and input/output. A String value can be shared without modifying its contents.",
          "code": "String greeting = \"Hello\";\nSystem.out.println(greeting.length());"
        },
        {
          "title": "Monitor coordination",
          "type": "added",
          "notes": "Object.wait releases the object's monitor while waiting and reacquires it before returning. A waiting thread must recheck its condition after waking. notifyAll wakes threads waiting on that monitor.",
          "code": "synchronized (lock) {\n  while (!ready) lock.wait();\n}\n// Another thread sets ready and calls lock.notifyAll()\n// while holding the same monitor.",
          "topics": [
            "thread",
            "concurrency"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://www.oracle.com/technetwork/java/chapter1-159190.pdf",
        "https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/lang/Thread.html",
        "https://docs.oracle.com/en/java/javase/27/docs/specs/jls/jls-17.html",
        "https://docs.oracle.com/technetwork/java/chapter1-159190.pdf",
        "https://docs.oracle.com/javase/specs/jls/se8/html/jls-17.html"
      ]
    },
    {
      "version": "1.1",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "1997-02",
      "lts": false,
      "changes": [
        {
          "title": "Nested types",
          "type": "added",
          "notes": "A class can declare another class or interface. A non-static inner class has an enclosing instance, which lets it refer to members of that instance.",
          "code": "class Outer {\n  int value = 7;\n  class Inner { int read() { return value; } }\n}"
        },
        {
          "title": "JavaBeans",
          "type": "added",
          "notes": "JavaBeans established conventions for reusable components, including property accessors and events. Tools can discover properties from standard getter and setter names.",
          "code": "class Person {\n  private String name;\n  public String getName() { return name; }\n  public void setName(String n) { name = n; }\n}"
        },
        {
          "title": "Character streams",
          "type": "added",
          "notes": "Reader and Writer represent text as characters. Bridge classes convert between character data and bytes using a character encoding.",
          "code": "Reader reader = new InputStreamReader(System.in);"
        },
        {
          "title": "JDBC database access",
          "notes": "JDK 1.1 standardized JDBC as a Java API for connecting to relational databases and executing SQL. Driver implementations provide the database-specific protocol.",
          "code": "Connection c = DriverManager.getConnection(url, user, password);\nStatement s = c.createStatement();\nResultSet rows = s.executeQuery(\"select name from people\");",
          "type": "added",
          "topics": [
            "JDBC",
            "database",
            "SQL"
          ]
        },
        {
          "title": "Remote Method Invocation and serialization",
          "notes": "RMI let Java objects call methods on objects in another JVM. Object serialization supplied a standard mechanism for encoding object graphs for transport and persistence.",
          "code": "// Remote interfaces extend Remote and declare RemoteException.\npublic interface Greeting extends java.rmi.Remote {\n  String hello() throws java.rmi.RemoteException;\n}",
          "type": "added",
          "topics": [
            "RMI",
            "serialization",
            "distributed objects"
          ]
        },
        {
          "title": "Reflection and internationalization",
          "notes": "Reflection exposed runtime inspection of classes and members. JDK 1.1 also added locale-aware formatting and resource bundles to support internationalized applications.",
          "code": "ResourceBundle messages = ResourceBundle.getBundle(\"Messages\", locale);\nString greeting = messages.getString(\"greeting\");",
          "type": "added",
          "topics": [
            "reflection",
            "internationalization",
            "ResourceBundle"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/javase/specs/jvms/se6/html/Concepts.doc.html",
        "https://docs.oracle.com/javase/tutorial/information/history.html",
        "https://docs.oracle.com/javase/1.5.0/docs/guide/io/",
        "https://docs.oracle.com/javase/1.1/docs/guide/jdbc/",
        "https://docs.oracle.com/javase/1.1/docs/guide/rmi/",
        "https://docs.oracle.com/javase/1.1/docs/guide/reflection/"
      ]
    },
    {
      "version": "1.2",
      "versionOrder": 3,
      "date": "1998-12-04",
      "releaseMonth": "1998-12",
      "lts": false,
      "changes": [
        {
          "title": "Collections framework",
          "type": "added",
          "notes": "List, Set and Map supplied common abstractions for groups of objects. Implementations such as ArrayList could be swapped behind interface types. These early collections did not yet have generics.",
          "code": "List names = new ArrayList();\nnames.add(\"Ada\");"
        },
        {
          "title": "Swing",
          "type": "added",
          "notes": "Swing expanded the desktop UI toolkit with components such as JFrame and JButton. Applications could assemble interfaces using a common set of components.",
          "code": "JButton button = new JButton(\"Run\");"
        },
        {
          "title": "Thread-local values",
          "type": "added",
          "notes": "ThreadLocal gives each thread its own associated value. A value set by one thread is separate from values set by other threads.",
          "code": "ThreadLocal local = new ThreadLocal();\nlocal.set(\"worker context\");\nObject value = local.get();",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Java 2D graphics",
          "notes": "Java 2D added a richer graphics model for shapes, text, images, transforms, compositing, and device-independent rendering.",
          "code": "Graphics2D g2 = (Graphics2D) g;\ng2.rotate(Math.PI / 8);\ng2.draw(new RoundRectangle2D.Double(10, 10, 120, 60, 12, 12));",
          "type": "added",
          "topics": [
            "Java 2D",
            "graphics",
            "rendering"
          ]
        },
        {
          "title": "Policy-based permissions",
          "notes": "Java 2 introduced a more flexible security architecture based on policy, permissions, and protection domains, replacing the earlier all-or-nothing applet trust model.",
          "code": "// Example policy grant (policy file):\n grant codeBase \"file:/opt/app/-\" {\n   permission java.io.FilePermission \"-\", \"read\";\n };",
          "type": "added",
          "topics": [
            "security",
            "permissions",
            "policy",
            "protection domains"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/18/docs/api/java.base/java/util/doc-files/coll-overview.html",
        "https://docs.oracle.com/javase/tutorial/information/history.html",
        "https://www.oracle.com/technetwork/java/chapter1-159190.pdf",
        "https://docs.oracle.com/en/java/javase/8/docs/api/java/lang/ThreadLocal.html",
        "https://ops.java/releases/?lang=en",
        "https://docs.oracle.com/javase/1.5.0/docs/guide/2d/spec/j2d-intro.html",
        "https://docs.oracle.com/en/java/javase/19/security/security-developer-guide.pdf"
      ]
    },
    {
      "version": "1.3",
      "versionOrder": 4,
      "date": "2000-05-08",
      "releaseMonth": "2000-05",
      "lts": false,
      "changes": [
        {
          "title": "HotSpot runtime",
          "type": "changed",
          "notes": "The 1.3 SDK included HotSpot client and server virtual machines and tuned runtime libraries. These runtime improvements do not require a new language construct.",
          "code": ""
        },
        {
          "title": "Long strings in serialization",
          "type": "changed",
          "notes": "The serialization protocol gained support for strings longer than 64 KB in their encoded representation. This removed an earlier size restriction for serialized strings.",
          "code": ""
        },
        {
          "title": "Java Sound API",
          "notes": "J2SE 1.3 added a standard API for audio playback, capture, mixing, and MIDI, so applications could use common sound abstractions instead of vendor-specific interfaces.",
          "code": "Clip clip = AudioSystem.getClip();\nclip.open(AudioSystem.getAudioInputStream(file));\nclip.start();",
          "type": "added",
          "topics": [
            "Java Sound",
            "audio",
            "MIDI"
          ]
        },
        {
          "title": "JNDI and RMI over IIOP",
          "notes": "J2SE 1.3 added JNDI and RMI/IIOP support to improve naming and interoperability with CORBA-based systems.",
          "code": "Context ctx = new InitialContext();\nObject service = ctx.lookup(\"java:comp/env/service\");",
          "type": "added",
          "topics": [
            "JNDI",
            "RMI-IIOP",
            "CORBA",
            "interoperability"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/cd/E19455-01/806-7503/6jgceuig7/index.html",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/serialization/relnotes.html",
        "https://ops.java/releases/?lang=en"
      ]
    },
    {
      "version": "1.4",
      "versionOrder": 5,
      "date": "2002-02-13",
      "releaseMonth": "2002-02",
      "lts": false,
      "changes": [
        {
          "title": "Assertions",
          "type": "added",
          "notes": "The assert statement checks assumptions during execution. Assertions are disabled by default and can be enabled with -ea. Use explicit validation for inputs that must always be checked.",
          "code": "int count = 2;\nassert count >= 0 : \"negative count\";"
        },
        {
          "title": "NIO buffers and channels",
          "type": "added",
          "notes": "New I/O introduced buffers, channels and character-set support. A ByteBuffer tracks its position and limit, making it useful for processing blocks of bytes.",
          "code": "ByteBuffer b = ByteBuffer.allocate(8);\nb.put((byte) 42);\nb.flip();\nbyte value = b.get();"
        },
        {
          "title": "Regular expressions",
          "type": "added",
          "notes": "The regex package introduced Pattern and Matcher for reusable text patterns. Compile a pattern once when it will be matched repeatedly.",
          "code": "Pattern p = Pattern.compile(\"[0-9]+\");\nboolean digits = p.matcher(\"123\").matches();"
        },
        {
          "title": "Logging and preferences",
          "type": "added",
          "notes": "The logging API added named loggers and configurable handlers. The preferences API provided a hierarchical store for small application settings.",
          "code": "Logger log = Logger.getLogger(\"example\");\nlog.info(\"Started\");"
        },
        {
          "title": "XML and Image I/O APIs",
          "notes": "J2SE 1.4 bundled standardized XML processing APIs and Image I/O for reading and writing common image formats through provider-based interfaces.",
          "code": "DocumentBuilder db = DocumentBuilderFactory.newInstance().newDocumentBuilder();\nDocument doc = db.parse(inputStream);\nBufferedImage image = ImageIO.read(file);",
          "type": "added",
          "topics": [
            "XML",
            "JAXP",
            "ImageIO"
          ]
        },
        {
          "title": "Security APIs integrated into the platform",
          "notes": "JCE, JSSE, and JAAS moved into the standard platform, alongside certificate-path and Kerberos-related capabilities, making cryptography, TLS, and authentication APIs available without separate optional packages.",
          "code": "SSLContext tls = SSLContext.getInstance(\"TLS\");\ntls.init(keyManagers, trustManagers, new SecureRandom());",
          "type": "added",
          "topics": [
            "JCE",
            "JSSE",
            "JAAS",
            "security",
            "TLS"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/javase/6/docs/technotes/guides/language/enhancements.html",
        "https://docs.oracle.com/javase/1.5.0/docs/guide/nio/",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/lang/enhancements.html",
        "https://ops.java/releases/?lang=en",
        "https://docs.oracle.com/cd/E19683-01/806-7930/features/index.html"
      ]
    },
    {
      "version": "5",
      "versionOrder": 6,
      "date": "2004-09-30",
      "releaseMonth": "2004-09",
      "lts": false,
      "changes": [
        {
          "title": "Generics",
          "type": "added",
          "notes": "Type parameters let the compiler check the element type of a collection. A List of strings returns strings without a cast, and adding an integer is rejected.",
          "code": "List<String> names = new ArrayList<String>();\nnames.add(\"Ada\");\nString name = names.get(0);"
        },
        {
          "title": "Enhanced for loop",
          "type": "added",
          "notes": "The enhanced for loop visits elements of arrays or iterable collections without manually advancing an iterator or index.",
          "code": "for (String name : names) {\n  System.out.println(name);\n}"
        },
        {
          "title": "Boxing and unboxing",
          "type": "added",
          "notes": "The compiler can convert between primitive values and wrapper objects. Unboxing a null wrapper throws NullPointerException, so nullable values still need care.",
          "code": "Integer boxed = 42;\nint number = boxed;"
        },
        {
          "title": "Enums",
          "type": "added",
          "notes": "An enum defines a fixed set of named instances and can carry fields and methods. This makes a finite set of choices a type the compiler can check.",
          "code": "enum Size { SMALL, MEDIUM, LARGE }\nSize size = Size.SMALL;"
        },
        {
          "title": "Varargs",
          "type": "added",
          "notes": "A method can accept a variable number of arguments with a final parameter declared using three dots. Inside the method the arguments are available as an array.",
          "code": "static int sum(int... values) {\n  int total = 0;\n  for (int v : values) total += v;\n  return total;\n}"
        },
        {
          "title": "Annotations",
          "type": "added",
          "notes": "Annotations attach structured metadata to declarations. Built-in annotations such as Override let tools check intent, and custom annotations can be read by processing tools.",
          "code": "@Override\npublic String toString() { return \"item\"; }"
        },
        {
          "title": "Concurrency utilities and thread pools",
          "type": "added",
          "notes": "java.util.concurrent introduced higher-level task execution, futures, locks and concurrent collections. An ExecutorService separates task submission from thread management. Shut down the executor when finished.",
          "code": "ExecutorService pool = Executors.newFixedThreadPool(2);\ntry {\n  Future<Integer> f = pool.submit(new Callable<Integer>() {\n    public Integer call() { return 42; }\n  });\n  System.out.println(f.get());\n} finally { pool.shutdown(); }",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "JDBC 3.0 and subprocess support",
          "notes": "Java 5 included JDBC 3.0 improvements and ProcessBuilder for launching native processes with explicit arguments, environment, and working directory.",
          "code": "Process process = new ProcessBuilder(\"git\", \"status\")\n    .directory(projectDir).start();",
          "type": "added",
          "topics": [
            "JDBC",
            "ProcessBuilder",
            "process"
          ]
        },
        {
          "title": "JVM startup, class sharing and garbage-collection ergonomics",
          "notes": "Java 5 added class data sharing to reduce startup cost and memory use across JVM processes, plus server-class detection and adaptive parallel-GC ergonomics. These runtime changes let the VM choose more suitable defaults based on the machine and workload.",
          "code": "java -Xshare:on -jar application.jar",
          "type": "added",
          "topics": [
            "JVM",
            "class data sharing",
            "garbage collection",
            "performance"
          ]
        },
        {
          "title": "High-resolution elapsed-time measurement",
          "notes": "System.nanoTime() supplied a high-resolution source intended for measuring elapsed time. Its values are not wall-clock timestamps, and actual precision depends on the platform.",
          "code": "long start = System.nanoTime();\nrunOperation();\nlong elapsedNanos = System.nanoTime() - start;",
          "type": "added",
          "topics": [
            "System.nanoTime",
            "timing",
            "performance"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/language/enhancements.html",
        "https://docs.oracle.com/en/java/javase/23/core/concurrency.html",
        "https://docs.oracle.com/javase/6/docs/technotes/guides/collections/",
        "https://ops.java/releases/?lang=en",
        "https://docs.oracle.com/javase/1.5.0/docs/relnotes/features.html"
      ]
    },
    {
      "version": "6",
      "versionOrder": 7,
      "date": "2006-12-11",
      "releaseMonth": "2006-12",
      "lts": false,
      "changes": [
        {
          "title": "Scripting API",
          "type": "changed",
          "notes": "javax.script standardized access to scripting engines from Java. An engine must be available for the requested language; the engines bundled with particular JDKs have changed over time.",
          "code": "ScriptEngineManager manager = new ScriptEngineManager();\nScriptEngine engine = manager.getEngineByName(\"javascript\");"
        },
        {
          "title": "Management improvements",
          "type": "changed",
          "notes": "The management APIs expanded their view of thread locks and synchronizers. JConsole became a supported tool for observing a running VM.",
          "code": ""
        },
        {
          "title": "Concurrent sorted collections",
          "type": "added",
          "notes": "ConcurrentSkipListMap and ConcurrentSkipListSet provide sorted concurrent collections. They support concurrent access and ordered operations such as finding a key at or above a given value.",
          "code": "ConcurrentNavigableMap<Integer,String> map = new ConcurrentSkipListMap<Integer,String>();\nmap.put(2, \"two\");\nInteger next = map.ceilingKey(1);",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Thread monitoring",
          "type": "changed",
          "notes": "The management API gained richer information about held monitors and ownable synchronizers. ThreadMXBean can report thread state and detect certain deadlocks.",
          "code": "java.lang.management.ThreadMXBean bean =\n    java.lang.management.ManagementFactory.getThreadMXBean();\nlong[] ids = bean.findDeadlockedThreads();",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "JDBC 4.0",
          "notes": "Java SE 6 added JDBC 4.0 support, including automatic driver discovery and improved SQL exception handling, reducing application setup boilerplate.",
          "code": "try (Connection c = DriverManager.getConnection(url)) {\n  // JDBC 4 drivers can be discovered automatically.\n}",
          "type": "added",
          "topics": [
            "JDBC 4",
            "database",
            "SQL"
          ]
        },
        {
          "title": "Compiler API and annotation processing",
          "notes": "Java SE 6 exposed compiler functionality through javax.tools and standardized pluggable annotation processing, enabling IDEs and build tools to compile and generate source without shelling out to javac.",
          "code": "JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();\nint result = compiler.run(null, null, null, \"Example.java\");",
          "type": "added",
          "topics": [
            "JavaCompiler",
            "annotation processing",
            "tools"
          ]
        },
        {
          "title": "Bundled Java DB",
          "notes": "Java SE 6 included Java DB, based on Apache Derby, giving developers an embedded relational database for development and small applications.",
          "code": "Connection c = DriverManager.getConnection(\"jdbc:derby:sample;create=true\");",
          "type": "added",
          "topics": [
            "Java DB",
            "Derby",
            "embedded database"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/javase/6/docs/technotes/guides/scripting/index.html",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/management/enhancements.html",
        "https://docs.oracle.com/en/java/javase/6/docs/technotes/guides/collections/",
        "https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/ConcurrentSkipListMap.html",
        "https://ops.java/releases/?lang=en",
        "https://www.oracle.com/java/technologies/javase/webnotes.html"
      ]
    },
    {
      "version": "7",
      "versionOrder": 8,
      "date": "2011-07-28",
      "releaseMonth": "2011-07",
      "lts": false,
      "changes": [
        {
          "title": "Diamond operator",
          "type": "added",
          "notes": "The diamond syntax lets the compiler infer constructor type arguments from the target type. It reduces repetition when declaring generic collections.",
          "code": "List<String> names = new ArrayList<>();"
        },
        {
          "title": "Strings in switch",
          "type": "added",
          "notes": "A switch statement can select a branch using a String value. Case labels are string constants and traditional colon cases can fall through.",
          "code": "switch (mode) {\n  case \"on\": System.out.println(\"Enabled\"); break;\n  default: System.out.println(\"Disabled\");\n}"
        },
        {
          "title": "Try with resources",
          "type": "added",
          "notes": "A resource declared in the try header is closed automatically when the block exits. This helps manage streams and other AutoCloseable resources even when an exception occurs.",
          "code": "try (BufferedReader r = new BufferedReader(new FileReader(\"input.txt\"))) {\n  System.out.println(r.readLine());\n}"
        },
        {
          "title": "Multi-catch",
          "type": "added",
          "notes": "One catch clause can handle several unrelated exception types using a vertical bar. The compiler checks the alternatives and the catch parameter cannot be reassigned.",
          "code": "try {\n  int delay = Integer.parseInt(text);\n  Thread.sleep(delay);\n} catch (NumberFormatException | InterruptedException ex) {\n  System.out.println(ex.getMessage());\n}"
        },
        {
          "title": "Numeric literals",
          "type": "added",
          "notes": "Binary literals use a 0b prefix, and underscores can separate digits in numeric literals. Both forms can make constants easier to read.",
          "code": "int flags = 0b1010;\nint million = 1_000_000;"
        },
        {
          "title": "NIO.2 file API",
          "type": "added",
          "notes": "Path and Files provided a richer file-system API, including traversal and file attributes. Paths represent locations and Files supplies operations on them.",
          "code": "Path p = Paths.get(\"notes.txt\");\nboolean exists = Files.exists(p);"
        },
        {
          "title": "Fork/join framework",
          "type": "added",
          "notes": "ForkJoinPool runs tasks that can split into smaller tasks and combine their results. Work stealing helps distribute recursive CPU work across worker threads.",
          "code": "class Part extends java.util.concurrent.RecursiveTask<Integer> {\n  private final int value;\n  Part(int value) { this.value = value; }\n  protected Integer compute() { return value; }\n}\nclass Sum extends java.util.concurrent.RecursiveTask<Integer> {\n  protected Integer compute() {\n    Part left = new Part(1);\n    left.fork();\n    return left.join() + 2;\n  }\n}\njava.util.concurrent.ForkJoinPool pool = new java.util.concurrent.ForkJoinPool();\ntry { int total = pool.invoke(new Sum()); } finally { pool.shutdown(); }",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Thread-local random",
          "type": "added",
          "notes": "ThreadLocalRandom provides a random generator associated with the current thread. It is useful for concurrent non-cryptographic simulations where a shared generator could contend.",
          "code": "int n = java.util.concurrent.ThreadLocalRandom.current().nextInt(10);",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Garbage-First collector and HotSpot optimizations",
          "notes": "Java 7 made the G1 collector available as an alternative aimed at large heaps and more controlled pause times. The release also added HotSpot optimizations including tiered compilation, compressed object pointers, and escape analysis. G1 was not the default collector in Java 7.",
          "code": "java -XX:+UseG1GC -jar application.jar",
          "type": "added",
          "topics": [
            "G1",
            "garbage collection",
            "HotSpot",
            "tiered compilation",
            "compressed oops"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/language/enhancements.html",
        "https://docs.oracle.com/javase/7/docs/technotes/guides/io/index.html",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/concurrency/changes7.html",
        "https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/ThreadLocalRandom.html",
        "https://www.oracle.com/jp/a/tech/docs/technical-resources/20110519-java-a-1-greg.pdf",
        "https://docs.oracle.com/javase/7/docs/webnotes/adoptionGuide/"
      ]
    },
    {
      "version": "8",
      "versionOrder": 9,
      "date": "2014-03-18",
      "releaseMonth": "2014-03",
      "lts": true,
      "changes": [
        {
          "title": "Lambda expressions",
          "type": "added",
          "notes": "A lambda supplies the behavior of a functional interface in a compact form. It is useful when passing a small action or function to another method.",
          "code": "Runnable task = () -> System.out.println(\"Hello\");\ntask.run();"
        },
        {
          "title": "Method references",
          "type": "added",
          "notes": "A method reference can pass an existing method where a compatible functional interface is expected. The target type determines which signature is needed.",
          "code": "names.forEach(System.out::println);"
        },
        {
          "title": "Default and static interface methods",
          "type": "added",
          "notes": "An interface can provide a default implementation or declare a static method. Default methods allow an interface to evolve while existing implementations can inherit behavior.",
          "code": "interface Greeter {\n  default String greet() { return \"Hello\"; }\n}"
        },
        {
          "title": "Streams",
          "type": "added",
          "notes": "A stream pipeline transforms or filters a sequence and produces a result at a terminal operation. Intermediate operations are lazy, so processing begins when a terminal operation runs.",
          "code": "long count = names.stream()\n  .filter(n -> n.length() > 3)\n  .count();"
        },
        {
          "title": "Date and time API",
          "type": "added",
          "notes": "java.time introduced immutable types for dates, times, instants and zones. LocalDate represents a calendar date without a time zone.",
          "code": "LocalDate today = LocalDate.now();\nLocalDate nextWeek = today.plusWeeks(1);"
        },
        {
          "title": "Type and repeating annotations",
          "type": "added",
          "notes": "Annotations can be placed on type uses, and repeatable annotations can be applied multiple times to the same declaration when configured for repetition.",
          "code": ""
        },
        {
          "title": "CompletableFuture and parallel streams",
          "type": "added",
          "notes": "CompletableFuture supports composing asynchronous stages. Parallel streams can split work across threads, but their benefit depends on the workload and coordination costs.",
          "code": "CompletableFuture<Integer> result = CompletableFuture\n  .supplyAsync(() -> 21)\n  .thenApply(n -> n * 2);\nSystem.out.println(result.join());",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "StampedLock",
          "type": "added",
          "notes": "StampedLock supports read and write locking plus an optimistic read mode. An optimistic read must be validated and retried under a read lock if a writer intervened.",
          "code": "long stamp = lock.tryOptimisticRead();\nint snapshot = value;\nif (!lock.validate(stamp)) {\n  stamp = lock.readLock();\n  try { snapshot = value; } finally { lock.unlockRead(stamp); }\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Optional",
          "type": "added",
          "notes": "Optional represents a value that may be absent. Use map or orElse to handle the empty case explicitly.",
          "code": "String name = java.util.Optional.ofNullable(input).orElse(\"guest\");",
          "topics": [
            "null",
            "optional"
          ]
        },
        {
          "title": "Nashorn JavaScript engine",
          "type": "added",
          "notes": "JDK 8 bundled Nashorn, an ECMAScript 5.1 engine accessible through the scripting API. It was removed in JDK 15.",
          "code": "// JDK 8–14, with Nashorn installed\njavax.script.ScriptEngine engine = new javax.script.ScriptEngineManager().getEngineByName(\"nashorn\");\nObject result = engine.eval(\"2 + 3\");",
          "topics": []
        },
        {
          "title": "Permanent generation replaced",
          "type": "changed",
          "notes": "HotSpot removed the permanent generation. Class metadata moved to native memory in Metaspace; heap sizing alone no longer describes all class metadata memory.",
          "code": "",
          "topics": []
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/language/enhancements.html",
        "https://docs.oracle.com/javase/tutorial/extra/certification/javase-8-upgrade.html",
        "https://docs.oracle.com/en/java/javase/8/docs/api/java/util/concurrent/CompletableFuture.html",
        "https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/locks/StampedLock.html",
        "https://www.oracle.com/java/technologies/java8-optional.html",
        "https://docs.oracle.com/javase/8/docs/technotes/guides/scripting/enhancements.html",
        "https://openjdk.org/jeps/372",
        "https://openjdk.org/jeps/122",
        "https://ops.java/releases/?lang=en"
      ]
    },
    {
      "version": "9",
      "versionOrder": 10,
      "date": "2017-09-21",
      "releaseMonth": "2017-09",
      "lts": false,
      "changes": [
        {
          "title": "Module system",
          "type": "added",
          "notes": "A module groups packages and declares dependencies and exports in module-info.java. The module graph determines which named modules can read one another.",
          "code": "module example.app {\n  requires java.sql;\n  exports example.api;\n}"
        },
        {
          "title": "Private interface methods",
          "type": "added",
          "notes": "Private methods let default and static interface methods share implementation details without exposing them to callers.",
          "code": "interface Label {\n  default String label() { return format(\"item\"); }\n  private String format(String s) { return \"[\" + s + \"]\"; }\n}"
        },
        {
          "title": "Resource and diamond refinements",
          "type": "added",
          "notes": "An effectively final resource variable can be used directly in try-with-resources. Diamond inference also works for many anonymous classes when the inferred types can be represented.",
          "code": "try (java.io.BufferedReader reader = java.nio.file.Files.newBufferedReader(path)) {\n  System.out.println(reader.readLine());\n}"
        },
        {
          "title": "Underscore identifier",
          "type": "removed",
          "notes": "A single underscore stopped being a legal identifier in Java 9. The first line is rejected by a Java 9+ compiler; rename the variable to a meaningful identifier as in the second line.",
          "code": "// Java 8: legal, but no longer legal in Java 9+\nint _ = 3;\n\n// Java 9+: rename it\nint count = 3;"
        },
        {
          "title": "Spin-wait hint",
          "type": "added",
          "notes": "Thread.onSpinWait() tells the runtime that a thread is busy-waiting. It is a performance hint, not a substitute for a properly published shared flag.",
          "code": "while (!ready.get()) {\n  Thread.onSpinWait();\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "JShell interactive shell",
          "type": "added",
          "notes": "JShell added a read-eval-print loop for evaluating declarations, statements, and expressions interactively. It supports rapid experiments without wrapping each snippet in a class or main method.",
          "code": "jshell> int answer = 6 * 7\nanswer ==> 42",
          "topics": [
            "JShell",
            "REPL",
            "Tools"
          ]
        },
        {
          "title": "Convenience factories for small collections",
          "type": "added",
          "notes": "List.of, Set.of, and Map.of create compact, unmodifiable collections and maps without the usual mutable construction and wrapper steps.",
          "code": "var languages = java.util.List.of(\"Java\", \"Kotlin\");\nvar ports = java.util.Map.of(\"http\", 80, \"https\", 443);",
          "topics": [
            "Collections",
            "List.of",
            "Set.of",
            "Map.of"
          ]
        },
        {
          "title": "G1 became the default server garbage collector",
          "type": "changed",
          "notes": "G1 became the default garbage collector on 32-bit and 64-bit server configurations, shifting the default toward predictable pause times while keeping throughput competitive.",
          "code": "java -XX:+UseG1GC -jar app.jar",
          "topics": [
            "JVM",
            "Garbage collection",
            "G1"
          ]
        },
        {
          "title": "HTTP Client API, first incubator",
          "notes": "JDK 9 introduced the HTTP Client API as an incubator, with asynchronous requests and HTTP/2 support. It was a preview of the API direction; the standard API arrived in JDK 11.",
          "code": "HttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder(uri).build();\nclient.sendAsync(request, BodyHandlers.ofString());",
          "type": "added",
          "topics": [
            "HTTP Client",
            "HTTP/2",
            "incubator"
          ]
        },
        {
          "title": "Multi-release JARs",
          "notes": "A multi-release JAR can contain version-specific class files under META-INF/versions. The runtime selects the best compatible version while older runtimes continue to use the base entries.",
          "code": "jar --create --file app.jar --release 9 -C classes9 .",
          "type": "added",
          "topics": [
            "multi-release JAR",
            "packaging",
            "compatibility"
          ]
        },
        {
          "title": "StackWalker API",
          "notes": "StackWalker provides controlled, lazy access to the current thread stack, allowing frameworks to inspect frames without eagerly materializing a full stack trace.",
          "code": "StackWalker.getInstance().forEach(frame ->\n    System.out.println(frame.getClassName()));",
          "type": "added",
          "topics": [
            "StackWalker",
            "stack trace",
            "diagnostics"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/261",
        "https://openjdk.org/jeps/213",
        "https://docs.oracle.com/en/java/javase/9/docs/api/java/lang/Thread.html",
        "https://openjdk.org/jeps/285",
        "https://openjdk.org/jeps/222",
        "https://openjdk.org/jeps/269",
        "https://openjdk.org/jeps/248",
        "https://docs.oracle.com/javase/9/whatsnew/JSNEW.pdf",
        "https://ops.java/releases/?lang=en",
        "https://openjdk.org/jeps/110",
        "https://openjdk.org/jeps/238",
        "https://openjdk.org/jeps/259"
      ]
    },
    {
      "version": "10",
      "versionOrder": 11,
      "date": "2018-03-20",
      "releaseMonth": "2018-03",
      "lts": false,
      "changes": [
        {
          "title": "Local variable inference",
          "type": "added",
          "notes": "var lets the compiler infer a local variable's static type from its initializer. It does not change Java into a dynamically typed language.",
          "code": "var names = new java.util.ArrayList<String>();"
        },
        {
          "title": "Immutable collection copies",
          "type": "added",
          "notes": "List.copyOf produces an unmodifiable list from a collection. The result rejects null elements and does not reflect later structural changes to the source.",
          "code": "var copy = java.util.List.copyOf(names);"
        },
        {
          "title": "Thread-local handshakes",
          "type": "changed",
          "notes": "HotSpot gained a mechanism to perform certain operations on individual threads without stopping all Java threads at a global safepoint. This is a VM implementation improvement with no application API to call.",
          "code": "",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Parallel full GC for G1",
          "notes": "JDK 10 parallelized G1 full garbage collection, addressing long pauses during fallback full collections. This improves throughput during those collections but does not eliminate full-GC pauses.",
          "code": "java -XX:+UseG1GC -Xlog:gc -jar app.jar",
          "type": "added",
          "topics": [
            "G1",
            "garbage collection",
            "JVM"
          ]
        },
        {
          "title": "Root certificates in the JDK",
          "notes": "JDK 10 included a default set of root CA certificates in the OpenJDK build, improving out-of-the-box TLS trust configuration for that distribution.",
          "code": "KeyStore roots = KeyStore.getInstance(\"JKS\");\ntry (InputStream in = Files.newInputStream(cacertsPath)) { roots.load(in, password); }",
          "type": "added",
          "topics": [
            "root certificates",
            "TLS",
            "security"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/286",
        "https://docs.oracle.com/en/java/javase/10/docs/api/java/util/List.html",
        "https://openjdk.org/jeps/312",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/307",
        "https://openjdk.org/jeps/319"
      ]
    },
    {
      "version": "11",
      "versionOrder": 12,
      "date": "2018-09-25",
      "releaseMonth": "2018-09",
      "lts": true,
      "changes": [
        {
          "title": "Var in lambda parameters",
          "type": "added",
          "notes": "Lambda parameters may use var consistently. This allows annotations on inferred parameters while keeping the parameter types inferred.",
          "code": "java.util.function.BiFunction<Integer,Integer,Integer> add =\n  (var a, var b) -> a + b;"
        },
        {
          "title": "String utilities",
          "type": "added",
          "notes": "String gained isBlank, strip, lines and repeat. strip uses Unicode whitespace rules, while lines returns a stream of lines.",
          "code": "boolean blank = \"  \".isBlank();\nString repeated = \"ha\".repeat(3);"
        },
        {
          "title": "HTTP Client became standard",
          "type": "added",
          "notes": "The incubating HTTP Client API became the standard java.net.http module. It supports HTTP/1.1 and HTTP/2, synchronous and asynchronous requests, and WebSocket connections.",
          "code": "var client = java.net.http.HttpClient.newHttpClient();\nvar request = java.net.http.HttpRequest.newBuilder(\n    java.net.URI.create(\"https://example.com\")).build();\nvar response = client.send(request,\n    java.net.http.HttpResponse.BodyHandlers.ofString());",
          "topics": [
            "HTTP Client",
            "HTTP/2",
            "WebSocket"
          ]
        },
        {
          "title": "Java EE and CORBA modules removed",
          "type": "removed",
          "notes": "JDK 11 removed the bundled Java EE and CORBA modules and tools, including JAXB, JAX-WS, Activation, CORBA, and related commands. Applications that use these APIs must add standalone dependencies or migrate to alternatives.",
          "code": "// Add required APIs such as JAXB or JAX-WS as explicit dependencies.",
          "topics": [
            "Removed APIs",
            "Java EE",
            "CORBA",
            "JAXB",
            "JAX-WS"
          ]
        },
        {
          "title": "TLS 1.3",
          "notes": "JDK 11 implemented TLS 1.3 in the JSSE provider, bringing the protocol’s handshake and cipher-suite changes to standard Java TLS connections.",
          "code": "SSLContext context = SSLContext.getInstance(\"TLSv1.3\");\ncontext.init(null, trustManagers, null);",
          "type": "added",
          "topics": [
            "TLS 1.3",
            "JSSE",
            "security"
          ]
        },
        {
          "title": "Flight Recorder",
          "notes": "JDK Flight Recorder became available in the OpenJDK build, providing low-overhead event recording for diagnostics and performance analysis.",
          "code": "jcmd <pid> JFR.start name=profile settings=profile duration=60s filename=profile.jfr",
          "type": "added",
          "topics": [
            "JFR",
            "profiling",
            "diagnostics"
          ]
        },
        {
          "title": "HTTP Client API standardized",
          "notes": "Java 11 finalized the incubating HTTP Client as the java.net.http API, supporting HTTP/1.1, HTTP/2, and WebSocket, including synchronous and asynchronous requests.",
          "code": "HttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder(uri).build();\nHttpResponse<String> response = client.send(request, BodyHandlers.ofString());",
          "type": "added",
          "topics": [
            "HTTP Client",
            "HTTP/2",
            "WebSocket"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/323",
        "https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/lang/String.html",
        "https://openjdk.org/jeps/321",
        "https://openjdk.org/jeps/320",
        "https://docs.oracle.com/en/java/javase/21/migrate/removed-tools-and-components.html",
        "https://docs.oracle.com/en/java/javase/11/docs/api/java.net.http/module-summary.html",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/332",
        "https://openjdk.org/jeps/328"
      ]
    },
    {
      "version": "12",
      "versionOrder": 13,
      "date": "2019-03-19",
      "releaseMonth": "2019-03",
      "lts": false,
      "changes": [
        {
          "title": "Switch expressions, first preview",
          "type": "preview",
          "notes": "The first preview allowed switch to produce a value using arrow labels. Preview features require matching compiler and runtime options for that release.",
          "code": "// Java 12 preview syntax\nint days = switch (month) {\n  case 4, 6, 9, 11 -> 30;\n  default -> 31;\n};"
        },
        {
          "title": "Shenandoah low-pause garbage collector",
          "notes": "Shenandoah became an experimental OpenJDK collector in JDK 12. It performs more GC work concurrently to target shorter pauses; availability depends on the JDK vendor/build.",
          "code": "java -XX:+UnlockExperimentalVMOptions -XX:+UseShenandoahGC -jar app.jar",
          "type": "added",
          "topics": [
            "Shenandoah",
            "garbage collection",
            "low pause"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/325",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/189"
      ]
    },
    {
      "version": "13",
      "versionOrder": 14,
      "date": "2019-09-17",
      "releaseMonth": "2019-09",
      "lts": false,
      "changes": [
        {
          "title": "Switch expressions, second preview",
          "type": "preview",
          "notes": "The second preview introduced yield for returning a value from a block in a switch expression.",
          "code": "// Java 13 preview syntax\nint value = switch (n) {\n  default -> { yield n + 1; }\n};"
        },
        {
          "title": "Text blocks, first preview",
          "type": "preview",
          "notes": "Text blocks represent multiline strings using triple quotes. The compiler processes incidental indentation so formatted text can follow the surrounding code.",
          "code": "// Java 13 preview syntax\nString text = \"\"\"\n    first line\n    second line\n    \"\"\";"
        },
        {
          "title": "Dynamic CDS archives",
          "notes": "JDK 13 allowed an application class-data-sharing archive to be created at exit, letting later launches reuse application classes and potentially improve startup and memory sharing.",
          "code": "java -XX:ArchiveClassesAtExit=app.jsa -cp app.jar Main",
          "type": "added",
          "topics": [
            "CDS",
            "startup",
            "class data sharing"
          ]
        },
        {
          "title": "ZGC returns unused heap memory",
          "notes": "ZGC gained the ability to return unused committed heap memory to the operating system, helping reduce footprint for applications whose heap demand falls after a peak.",
          "code": "java -XX:+UseZGC -Xmx4g -XX:SoftMaxHeapSize=2g -jar app.jar",
          "type": "added",
          "topics": [
            "ZGC",
            "memory",
            "garbage collection"
          ]
        },
        {
          "title": "Socket API reimplemented on NIO",
          "notes": "The legacy Socket and ServerSocket APIs were reimplemented on a simpler, more maintainable NIO-based implementation. The public socket API stayed compatible; this was a runtime implementation change.",
          "code": "try (Socket socket = new Socket(host, port)) {\n  socket.getOutputStream().write(message);\n}",
          "type": "added",
          "topics": [
            "Socket",
            "NIO",
            "networking",
            "JVM"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/354",
        "https://openjdk.org/jeps/355",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/350",
        "https://openjdk.org/jeps/351",
        "https://openjdk.org/jeps/353"
      ]
    },
    {
      "version": "14",
      "versionOrder": 15,
      "date": "2020-03-17",
      "releaseMonth": "2020-03",
      "lts": false,
      "changes": [
        {
          "title": "Switch expressions",
          "type": "added",
          "notes": "Switch expressions became permanent. Arrow rules do not fall through, and a block can yield a value. An expression must cover all possible cases.",
          "code": "int size = switch (n) {\n  case 1 -> 10;\n  default -> { yield n * 2; }\n};"
        },
        {
          "title": "Records, first preview",
          "type": "preview",
          "notes": "A record declares a data carrier with a canonical constructor, accessors and value-based methods generated from its components. Components are final references.",
          "code": "// Java 14 preview syntax\nrecord Point(int x, int y) {}"
        },
        {
          "title": "Instanceof patterns, first preview",
          "type": "preview",
          "notes": "A type test can bind a variable of the tested type. The binding is available where the compiler can establish that the pattern matched.",
          "code": "// Java 14 preview syntax\nif (value instanceof String text) {\n  System.out.println(text.length());\n}"
        },
        {
          "title": "Text blocks, second preview",
          "type": "preview",
          "notes": "The second text-block preview refined escape handling, including a space escape and line continuation.",
          "code": "// Java 14 preview syntax\nString text = \"\"\"\n    first\\\n    second\n    \"\"\";"
        },
        {
          "title": "Helpful NullPointerException messages",
          "type": "changed",
          "notes": "The JVM could describe which variable or expression was null in a NullPointerException message, making many failures easier to diagnose without changing application code.",
          "code": "Person person = null;\nSystem.out.println(person.name);\n// The message identifies that person is null.",
          "topics": [
            "JVM",
            "Diagnostics",
            "NullPointerException"
          ]
        },
        {
          "title": "G1 NUMA-aware allocation",
          "notes": "G1 gained NUMA-aware memory allocation on supported multi-socket Linux systems, aiming to keep memory closer to the processor that uses it.",
          "code": "java -XX:+UseG1GC -XX:+UseNUMA -jar app.jar",
          "type": "added",
          "topics": [
            "G1",
            "NUMA",
            "JVM"
          ]
        },
        {
          "title": "ZGC on macOS and Windows",
          "notes": "JDK 14 added experimental ZGC ports for macOS and Windows, extending the low-latency collector beyond its original Linux platform.",
          "code": "java -XX:+UseZGC -jar app.jar",
          "type": "added",
          "topics": [
            "ZGC",
            "macOS",
            "Windows"
          ]
        },
        {
          "title": "JFR event streaming",
          "notes": "JDK 14 added an API for continuously consuming Java Flight Recorder events while a recording is running, so monitoring tools can react without waiting for a finished recording file.",
          "code": "try (var stream = new RecordingStream()) {\n  stream.onEvent(\"jdk.CPULoad\", event -> System.out.println(event));\n  stream.start();\n}",
          "type": "added",
          "topics": [
            "JFR",
            "event streaming",
            "monitoring"
          ]
        },
        {
          "title": "Foreign Memory Access API, first incubator",
          "notes": "The first Foreign-Memory Access API incubator provided safer, explicit access to memory outside the Java heap, with bounds and lifetime checks. The API was incubating and its shape changed in later releases.",
          "code": "try (ResourceScope scope = ResourceScope.newConfinedScope()) {\n  MemorySegment segment = MemorySegment.allocateNative(100, scope);\n}",
          "type": "added",
          "topics": [
            "foreign memory",
            "native memory",
            "incubator"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/361",
        "https://openjdk.org/jeps/359",
        "https://openjdk.org/jeps/305",
        "https://openjdk.org/jeps/368",
        "https://openjdk.org/jeps/358",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/345",
        "https://openjdk.org/jeps/364",
        "https://openjdk.org/jeps/349",
        "https://openjdk.org/jeps/365",
        "https://openjdk.org/jeps/370"
      ]
    },
    {
      "version": "15",
      "versionOrder": 16,
      "date": "2020-09-15",
      "releaseMonth": "2020-09",
      "lts": false,
      "changes": [
        {
          "title": "Text blocks",
          "type": "added",
          "notes": "Text blocks became permanent. They simplify multiline literals such as formatted messages or embedded markup.",
          "code": "String message = \"\"\"\n    Hello\n    world\n    \"\"\";"
        },
        {
          "title": "Records and instanceof, second previews",
          "type": "preview",
          "notes": "Records and type patterns were previewed again. Records gained support for local declarations. The instanceof pattern binds a variable when the type test succeeds.",
          "code": "// Java 15 preview syntax\nrecord Point(int x, int y) {}\nif (value instanceof String s) System.out.println(s);"
        },
        {
          "title": "Sealed classes, first preview",
          "type": "preview",
          "notes": "A sealed type limits its direct subclasses or implementors to a specified set. Permitted subclasses must declare how they extend the hierarchy.",
          "code": "// Java 15 preview syntax\nsealed interface Shape permits Circle {}\nfinal class Circle implements Shape {}"
        },
        {
          "title": "ZGC became production-ready",
          "type": "changed",
          "notes": "ZGC was no longer an experimental feature. It became a supported low-latency collector after improvements to platform coverage, performance, and stability.",
          "code": "java -XX:+UseZGC -Xlog:gc -jar app.jar",
          "topics": [
            "JVM",
            "Garbage collection",
            "ZGC"
          ]
        },
        {
          "title": "Nashorn JavaScript engine removed",
          "type": "removed",
          "notes": "The Nashorn JavaScript engine and jjs tool were removed after deprecation in JDK 11. Applications that embedded Nashorn need another JavaScript runtime or an external process.",
          "code": "// Replace Nashorn-specific ScriptEngine usage with a maintained runtime.",
          "topics": [
            "Removed APIs",
            "Nashorn",
            "JavaScript"
          ]
        },
        {
          "title": "Hidden classes",
          "notes": "Hidden classes are intended for frameworks that generate classes at runtime. They are not discoverable by ordinary application linkage and can be unloaded independently, supporting dynamic language and proxy implementations.",
          "code": "Lookup hidden = MethodHandles.lookup().defineHiddenClass(bytes, true);",
          "type": "added",
          "topics": [
            "hidden classes",
            "frameworks",
            "runtime"
          ]
        },
        {
          "title": "EdDSA signatures",
          "notes": "JDK 15 added the EdDSA signature algorithm, including Ed25519, to the standard security API.",
          "code": "Signature signature = Signature.getInstance(\"Ed25519\");\nsignature.initSign(privateKey);",
          "type": "added",
          "topics": [
            "EdDSA",
            "Ed25519",
            "cryptography"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/378",
        "https://openjdk.org/jeps/384",
        "https://openjdk.org/jeps/375",
        "https://openjdk.org/jeps/360",
        "https://openjdk.org/jeps/377",
        "https://openjdk.org/jeps/372",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/371",
        "https://openjdk.org/jeps/339"
      ]
    },
    {
      "version": "16",
      "versionOrder": 17,
      "date": "2021-03-16",
      "releaseMonth": "2021-03",
      "lts": false,
      "changes": [
        {
          "title": "Records",
          "type": "added",
          "notes": "Records became permanent. The compiler supplies accessors, a canonical constructor, equals, hashCode and toString based on the declared components.",
          "code": "record Point(int x, int y) {}\nPoint p = new Point(2, 3);\nSystem.out.println(p.x());"
        },
        {
          "title": "Instanceof patterns",
          "type": "added",
          "notes": "Pattern matching for instanceof became permanent. A successful test introduces a typed variable, avoiding a separate cast.",
          "code": "if (value instanceof String text) {\n  System.out.println(text.length());\n}"
        },
        {
          "title": "Sealed classes, second preview",
          "type": "preview",
          "notes": "The second preview refined checks for sealed hierarchies and narrowing conversions. A permitted subtype can be final, sealed or non-sealed.",
          "code": "// Java 16 preview syntax\nsealed interface Shape permits Circle {}\nfinal class Circle implements Shape {}"
        },
        {
          "title": "jpackage application packaging tool",
          "type": "added",
          "notes": "The jpackage tool became a standard JDK tool for producing self-contained application bundles and native packages for supported platforms.",
          "code": "jpackage --type app-image --name MyApp --input target --main-jar app.jar",
          "topics": [
            "jpackage",
            "Packaging",
            "Deployment"
          ]
        },
        {
          "title": "Unix-domain socket channels",
          "notes": "The NIO channel APIs gained Unix-domain socket support, allowing local processes to communicate through filesystem socket paths without using a network port.",
          "code": "SocketChannel channel = SocketChannel.open(StandardProtocolFamily.UNIX);\nchannel.connect(UnixDomainSocketAddress.of(path));",
          "type": "added",
          "topics": [
            "Unix domain sockets",
            "NIO",
            "IPC"
          ]
        },
        {
          "title": "ZGC concurrent thread-stack processing",
          "notes": "ZGC moved thread-stack processing into concurrent phases, reducing application-thread pauses for applications with many threads.",
          "code": "java -XX:+UseZGC -Xlog:gc -jar app.jar",
          "type": "added",
          "topics": [
            "ZGC",
            "thread stacks",
            "pause times"
          ]
        },
        {
          "title": "Vector API, first incubator",
          "notes": "The Vector API incubated a portable way to express SIMD operations. The JIT can map vector operations to hardware instructions when supported; the API remains incubating in this release.",
          "code": "var species = IntVector.SPECIES_PREFERRED;\nIntVector sum = IntVector.fromArray(species, left, 0)\n    .add(IntVector.fromArray(species, right, 0));",
          "type": "added",
          "topics": [
            "Vector API",
            "SIMD",
            "incubator"
          ]
        },
        {
          "title": "Foreign Memory Access API, second incubator",
          "notes": "JDK 16 revised the incubating foreign-memory API with a more consistent model for segments, resource scopes, and safe access to native memory.",
          "code": "try (ResourceScope scope = ResourceScope.newConfinedScope()) {\n  MemorySegment memory = MemorySegment.allocateNative(100, scope);\n}",
          "type": "added",
          "topics": [
            "foreign memory",
            "native memory",
            "incubator"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/395",
        "https://openjdk.org/jeps/394",
        "https://openjdk.org/jeps/397",
        "https://openjdk.org/jeps/343",
        "https://docs.oracle.com/en/java/javase/16/jpackage/packaging-overview.html",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/380",
        "https://openjdk.org/jeps/376",
        "https://openjdk.org/jeps/338",
        "https://openjdk.org/jeps/393"
      ]
    },
    {
      "version": "17",
      "versionOrder": 18,
      "date": "2021-09-14",
      "releaseMonth": "2021-09",
      "lts": true,
      "changes": [
        {
          "title": "Sealed classes",
          "type": "added",
          "notes": "Sealed classes and interfaces became permanent. The permitted direct subtypes define a controlled hierarchy that can support exhaustive reasoning.",
          "code": "sealed interface Shape permits Circle {}\nfinal class Circle implements Shape {}"
        },
        {
          "title": "Pattern switch, first preview",
          "type": "preview",
          "notes": "The preview extended switch to match types and bind variables. A case can handle null explicitly when needed.",
          "code": "// Java 17 preview syntax\nString label = switch (value) {\n  case String s -> s;\n  default -> \"other\";\n};"
        },
        {
          "title": "Strong encapsulation of JDK internals",
          "type": "changed",
          "notes": "JDK 17 strongly encapsulates most internal elements by default. The broad relaxation available in earlier releases no longer works; specific packages can still be opened when necessary. Prefer supported APIs.",
          "code": "",
          "topics": []
        },
        {
          "title": "RMI Activation removed",
          "type": "removed",
          "notes": "The RMI Activation mechanism was removed. Other RMI facilities remain available. Applications using activation need to replace that mechanism before upgrading.",
          "code": "",
          "topics": []
        },
        {
          "title": "macOS Metal rendering pipeline",
          "type": "changed",
          "notes": "Java 2D gained a Metal-based rendering pipeline for macOS as an alternative to the OpenGL pipeline.",
          "code": "",
          "topics": []
        },
        {
          "title": "Foreign Function and Memory API, second incubator",
          "type": "preview",
          "notes": "The incubating API continued to develop support for calling native functions and working with memory outside the Java heap. Incubator APIs can change between releases.",
          "code": "",
          "topics": []
        },
        {
          "title": "Random generator interfaces",
          "type": "added",
          "notes": "The RandomGenerator interfaces provide a common vocabulary for several pseudorandom generators, including splittable and jumpable variants.",
          "code": "var rng = java.util.random.RandomGenerator.getDefault();\nint value = rng.nextInt(10);",
          "topics": []
        },
        {
          "title": "Enhanced pseudo-random generators",
          "notes": "The random-generator API introduced a family of algorithms and common interfaces, including splittable and jumpable generators for parallel workloads.",
          "code": "RandomGenerator rng = RandomGenerator.getDefault();\nint value = rng.nextInt(100);",
          "type": "added",
          "topics": [
            "RandomGenerator",
            "random",
            "parallel"
          ]
        },
        {
          "title": "Security Manager deprecated for removal",
          "notes": "JDK 17 deprecated the Security Manager for removal and began the transition away from relying on it as a general sandbox mechanism. Existing applications can still encounter it, but should plan another isolation boundary.",
          "code": "// Replace in-process sandbox assumptions with OS/container isolation.",
          "type": "added",
          "topics": [
            "Security Manager",
            "deprecation",
            "security"
          ]
        },
        {
          "title": "macOS on Apple silicon",
          "notes": "JDK 17 delivered a macOS/AArch64 port for Apple silicon, allowing Java applications to run natively rather than through x64 translation on supported Macs.",
          "code": "java -version  # verify the runtime architecture reported by the JDK",
          "type": "added",
          "topics": [
            "macOS",
            "AArch64",
            "Apple silicon"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/409",
        "https://openjdk.org/jeps/406",
        "https://openjdk.org/jeps/403",
        "https://www.oracle.com/java/technologies/javase/17-relnote-issues.html",
        "https://openjdk.org/jeps/407",
        "https://openjdk.org/jeps/382",
        "https://openjdk.org/jeps/412",
        "https://openjdk.org/jeps/356",
        "https://openjdk.org/jeps/411",
        "https://openjdk.org/jeps/391"
      ]
    },
    {
      "version": "18",
      "versionOrder": 19,
      "date": "2022-03-22",
      "releaseMonth": "2022-03",
      "lts": false,
      "changes": [
        {
          "title": "Pattern switch, second preview",
          "type": "preview",
          "notes": "The second preview refined dominance and exhaustiveness checks. More specific cases need to appear before cases that already cover them.",
          "code": "// Java 18 preview syntax\nString label = switch (value) {\n  case String s -> s;\n  default -> \"other\";\n};"
        },
        {
          "title": "UTF-8 became the default charset",
          "notes": "Java 18 made UTF-8 the default charset for standard Java APIs on all platforms, except console I/O. Applications that relied on the host locale’s default encoding may need to specify a charset explicitly.",
          "code": "Charset charset = StandardCharsets.UTF_8;\nFiles.newBufferedReader(path, charset);",
          "type": "added",
          "topics": [
            "UTF-8",
            "charset",
            "portability"
          ]
        },
        {
          "title": "Simple Web Server",
          "notes": "The JDK added a minimal static-file HTTP server for development and debugging, available through the jwebserver tool and a small API. It is not intended as a production server.",
          "code": "jwebserver --directory public --port 8000",
          "type": "added",
          "topics": [
            "jwebserver",
            "HTTP",
            "development"
          ]
        },
        {
          "title": "JavaDoc snippet tags",
          "notes": "The standard doclet gained the @snippet tag for including and validating source snippets in API documentation, with support for region selection and linking.",
          "code": "/** {@snippet :\n * int answer = 42;\n *} */",
          "type": "added",
          "topics": [
            "javadoc",
            "snippets",
            "documentation"
          ]
        },
        {
          "title": "Method handles back reflection",
          "notes": "Core reflection was reimplemented on top of method handles, simplifying the implementation and improving performance while preserving the reflection API surface.",
          "code": "Method method = Service.class.getMethod(\"run\");\nmethod.invoke(service);",
          "type": "added",
          "topics": [
            "reflection",
            "method handles",
            "JVM"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/420",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/400",
        "https://openjdk.org/jeps/408",
        "https://openjdk.org/jeps/413",
        "https://openjdk.org/jeps/416"
      ]
    },
    {
      "version": "19",
      "versionOrder": 20,
      "date": "2022-09-20",
      "releaseMonth": "2022-09",
      "lts": false,
      "changes": [
        {
          "title": "Pattern switch and record patterns, previews",
          "type": "preview",
          "notes": "Pattern switch was previewed again with when guards. Record patterns introduced deconstruction of record components, including nested patterns.",
          "code": "// Java 19 preview syntax\nif (value instanceof Point(int x, int y)) {\n  System.out.println(x + y);\n}\n// Java 19 preview: guarded switch pattern\nString label = switch (value) {\n    case String text when text.isEmpty() -> \"empty\";\n    case String text -> text;\n    default -> \"other\";\n};"
        },
        {
          "title": "Virtual threads, first preview",
          "type": "preview",
          "notes": "Virtual threads let the runtime schedule many lightweight threads on a smaller set of platform threads. They are especially useful for tasks that spend time blocked on I/O. This release required preview flags.",
          "code": "// Java 19 preview API\nThread t = Thread.startVirtualThread(() -> System.out.println(\"work\"));\nt.join();",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Foreign Function and Memory API, third incubator",
          "notes": "The FFM API’s third incubator refined the safe model for native memory segments and foreign function calls, providing an alternative to brittle JNI glue. This was still an incubating API.",
          "code": "try (ResourceScope scope = ResourceScope.newConfinedScope()) {\n  MemorySegment segment = MemorySegment.allocateNative(100, scope);\n}",
          "type": "added",
          "topics": [
            "foreign function",
            "native memory",
            "incubator"
          ]
        },
        {
          "title": "RISC-V Linux port",
          "notes": "JDK 19 added a Linux/RISC-V 64-bit port, bringing the OpenJDK runtime to an additional open hardware architecture.",
          "code": "java -version  # run a build for the RISC-V 64-bit port",
          "type": "added",
          "topics": [
            "RISC-V",
            "Linux",
            "architecture"
          ]
        },
        {
          "title": "Vector API, third incubator",
          "notes": "The Vector API continued incubation with additional operations and improvements to express portable SIMD computation in Java. It remained an incubator module.",
          "code": "IntVector a = IntVector.fromArray(SPECIES, left, 0);\nIntVector b = a.mul(2);",
          "type": "added",
          "topics": [
            "Vector API",
            "SIMD",
            "incubator"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/427",
        "https://openjdk.org/jeps/405",
        "https://docs.oracle.com/en/java/javase/19/core/java-core-libraries-developer-guide.pdf",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/424",
        "https://openjdk.org/jeps/422",
        "https://openjdk.org/jeps/426"
      ]
    },
    {
      "version": "20",
      "versionOrder": 21,
      "date": "2023-03-21",
      "releaseMonth": "2023-03",
      "lts": false,
      "changes": [
        {
          "title": "Pattern switch and record patterns, further previews",
          "type": "preview",
          "notes": "Record patterns gained type inference and support in enhanced for loops. Pattern switch continued in preview, with refinements to exhaustive matching.",
          "code": "// Java 20 preview syntax\nfor (Point(int x, int y) : points) {\n  System.out.println(x + y);\n}\n// Java 20 preview: guarded switch pattern\nString label = switch (value) {\n    case String text when text.isEmpty() -> \"empty\";\n    case String text -> text;\n    default -> \"other\";\n};"
        },
        {
          "title": "Virtual threads, second preview",
          "type": "preview",
          "notes": "Virtual threads were previewed again. Thread builders and per-task executors offered ways to create virtual threads. Preview APIs may change before becoming permanent.",
          "code": "// Java 20 preview API\nThread t = Thread.ofVirtual().start(() -> System.out.println(\"work\"));\nt.join();",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Structured concurrency, second incubator",
          "type": "preview",
          "notes": "The incubating API grouped related subtasks within a scope so their lifetimes and failures could be managed together. Incubator APIs require the release-specific module and may change.",
          "code": "// Java 20 incubator: add module jdk.incubator.concurrent\ntry (var scope = new jdk.incubator.concurrent.StructuredTaskScope<Integer>()) {\n    var first = scope.fork(() -> 20);\n    var second = scope.fork(() -> 22);\n    scope.join();\n    System.out.println(first.resultNow() + second.resultNow());\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Foreign Function and Memory API, fourth incubator",
          "notes": "The fourth FFM incubator refined the API’s memory and linker abstractions ahead of finalization. It enabled safer native interoperation without relying on JNI for every use case.",
          "code": "try (Arena arena = Arena.ofConfined()) {\n  MemorySegment bytes = arena.allocate(100);\n}",
          "type": "added",
          "topics": [
            "foreign memory",
            "foreign function",
            "incubator"
          ]
        },
        {
          "title": "Scoped Values, first preview",
          "notes": "Scoped values previewed an immutable way to share data with callees and child tasks for a bounded dynamic scope, as an alternative to mutable thread-local state.",
          "code": "static final ScopedValue<String> USER = ScopedValue.newInstance();\nScopedValue.where(USER, \"Ada\").run(() -> handle(USER.get()));",
          "type": "added",
          "topics": [
            "ScopedValue",
            "concurrency",
            "preview"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/433",
        "https://openjdk.org/jeps/432",
        "https://docs.oracle.com/en/java/javase/20/core/java-core-libraries-developer-guide.pdf",
        "https://docs.oracle.com/en/java/javase/24/migrate/significant-changes-jdk-20.html",
        "https://cr.openjdk.org/~jjg/doc-versions/jdk.html",
        "https://openjdk.org/jeps/434",
        "https://openjdk.org/jeps/429"
      ]
    },
    {
      "version": "21",
      "versionOrder": 22,
      "date": "2023-09-19",
      "releaseMonth": "2023-09",
      "lts": true,
      "changes": [
        {
          "title": "Record patterns",
          "type": "added",
          "notes": "Record patterns became permanent. A pattern can extract component values and nest patterns to inspect a structured value.",
          "code": "record Point(int x, int y) {}\nif (value instanceof Point(int x, int y)) {\n  System.out.println(x + y);\n}"
        },
        {
          "title": "Pattern matching for switch",
          "type": "added",
          "notes": "Pattern switch became permanent. A when clause can refine a type pattern, and the compiler checks exhaustiveness for supported type hierarchies.",
          "code": "String label = switch (value) {\n  case String s when s.isEmpty() -> \"empty\";\n  case String s -> s;\n  default -> \"other\";\n};"
        },
        {
          "title": "String templates, first preview",
          "type": "preview",
          "notes": "String templates combined literal text and embedded expressions through a template processor. This design was previewed again in 22 and withdrawn in 23.",
          "code": "// In the import section:\n// import static java.lang.StringTemplate.STR;\n// Java 21 preview syntax\nString name = \"Ada\";\nString message = STR.\"Hello \\{name}\";"
        },
        {
          "title": "Unnamed patterns and variables, preview",
          "type": "preview",
          "notes": "An underscore could mark a variable or pattern whose value is intentionally unused. The feature became permanent in Java 22.",
          "code": "// Java 21 preview syntax\ntry { Integer.parseInt(text); }\ncatch (NumberFormatException _) { System.out.println(\"Invalid\"); }"
        },
        {
          "title": "Unnamed classes and instance main, preview",
          "type": "preview",
          "notes": "The preview simplified small programs by allowing an instance main method in an unnamed class. Later previews revised the design before compact source files became permanent in 25.",
          "code": "// Java 21 preview source file\nvoid main() { System.out.println(\"Hello\"); }"
        },
        {
          "title": "Virtual threads, permanent",
          "type": "added",
          "notes": "Virtual threads became a permanent API. They share the Thread abstraction with platform threads, but the runtime schedules them on carrier threads. They are useful for blocking workloads and do not make CPU work faster.",
          "code": "Thread t = Thread.startVirtualThread(() -> System.out.println(\"work\"));\nt.join();\n// Or use Executors.newVirtualThreadPerTaskExecutor().",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Structured concurrency, first preview",
          "type": "preview",
          "notes": "JEP 453 previewed StructuredTaskScope for the first time. The ShutdownOnFailure policy cancels sibling tasks after a failure; join waits for the subtasks, then the owner reads their results. Later previews changed the API, so this example uses the Java 21 API.",
          "code": "static int sum() throws InterruptedException, java.util.concurrent.ExecutionException {\n  try (var scope = new java.util.concurrent.StructuredTaskScope.ShutdownOnFailure()) {\n    var first = scope.fork(() -> 20);\n    var second = scope.fork(() -> 22);\n    scope.join();\n    scope.throwIfFailed();\n    return first.get() + second.get();\n  }\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Scoped values, first preview",
          "type": "preview",
          "notes": "Scoped values allow a method to bind immutable context for a bounded call tree. They can be inherited by subtasks in structured concurrency, reducing reliance on mutable thread-local state.",
          "code": "// Java 21 preview API\nstatic final ScopedValue<String> NAME = ScopedValue.newInstance();\n// Within a method:\nScopedValue.where(NAME, \"Ada\").run(() -> System.out.println(NAME.get()));",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Sequenced collections API",
          "type": "added",
          "notes": "SequencedCollection gives collections with a defined encounter order uniform operations for the first and last elements and a reversed view. The related SequencedSet and SequencedMap interfaces extend the model to sets and maps.",
          "code": "var names = new java.util.ArrayList<>(java.util.List.of(\"Mia\", \"Ada\"));\nnames.addFirst(\"Grace\");\nSystem.out.println(names.getFirst());\nSystem.out.println(names.reversed());"
        },
        {
          "title": "Generational ZGC",
          "type": "added",
          "notes": "ZGC gained a generational mode that separates young and old objects. In JDK 21 this mode is opt-in; the feature targets lower allocation stalls and collection overhead.",
          "code": "",
          "topics": []
        },
        {
          "title": "Key encapsulation mechanism API",
          "type": "added",
          "notes": "JEP 452 added a standard KEM API. The sender encapsulates a shared secret for the receiver’s public key and sends the encapsulation message; the receiver decapsulates that message with its private key to recover the same secret.",
          "code": "var keyPair = java.security.KeyPairGenerator.getInstance(\"X25519\").generateKeyPair();\nvar kem = javax.crypto.KEM.getInstance(\"DHKEM\");\nvar encapsulated = kem.newEncapsulator(keyPair.getPublic()).encapsulate();\nvar recovered = kem.newDecapsulator(keyPair.getPrivate())\n    .decapsulate(encapsulated.encapsulation());\nassert java.util.Arrays.equals(\n    recovered.getEncoded(), encapsulated.key().getEncoded());",
          "topics": [
            "security",
            "cryptography",
            "KEM",
            "key encapsulation"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/440",
        "https://openjdk.org/jeps/441",
        "https://openjdk.org/jeps/430",
        "https://openjdk.org/jeps/443",
        "https://openjdk.org/jeps/445",
        "https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html",
        "https://openjdk.org/jeps/444",
        "https://docs.oracle.com/en/java/javase/24/migrate/significant-changes-jdk-21.html",
        "https://openjdk.org/jeps/453",
        "https://openjdk.org/jeps/446",
        "https://docs.oracle.com/en/java/javase/21/migrate/significant-changes-jdk-release.html",
        "https://openjdk.org/jeps/431",
        "https://openjdk.org/jeps/439",
        "https://blogs.oracle.com/java/the-arrival-of-java-21",
        "https://ops.java/releases/?lang=en",
        "https://openjdk.org/jeps/452",
        "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/javax/crypto/KEM.html"
      ]
    },
    {
      "version": "22",
      "versionOrder": 23,
      "date": "2024-03-19",
      "releaseMonth": "2024-03",
      "lts": false,
      "changes": [
        {
          "title": "Unnamed variables and patterns",
          "type": "added",
          "notes": "The underscore became available for intentionally unused variables and patterns in supported contexts. It communicates that the value is not read.",
          "code": "try { Integer.parseInt(text); }\ncatch (NumberFormatException _) { System.out.println(\"Invalid\"); }"
        },
        {
          "title": "Statements before super, preview",
          "type": "preview",
          "notes": "Constructors could include certain statements before an explicit superclass constructor invocation. Restrictions prevented use of the uninitialized instance.",
          "code": "// Java 22 preview syntax\nChild(int n) { int checked = Math.abs(n); super(checked); }"
        },
        {
          "title": "Templates and implicit classes, second previews",
          "type": "preview",
          "notes": "String templates and simplified source files were previewed again. The template design was later withdrawn, while the source-file design continued to evolve.",
          "code": "// In the import section:\n// import static java.lang.StringTemplate.STR;\n// Java 22 preview: string template\nString name = \"Ada\";\nString message = STR.\"Hello \\{name}\";\n\n// Separate compact source file:\n// void main() { System.out.println(\"Hello\"); }"
        },
        {
          "title": "Foreign Function and Memory API finalized",
          "type": "added",
          "notes": "The Foreign Function and Memory API became a permanent API for calling native functions and accessing native memory without JNI. It provides scoped memory, layouts, and downcall handles.",
          "code": "try (var arena = java.lang.foreign.Arena.ofConfined()) {\n    var text = arena.allocateUtf8String(\"hello\");\n    System.out.println(text.getUtf8String(0));\n}",
          "topics": [
            "FFM",
            "Foreign Function",
            "Native memory",
            "JNI"
          ]
        },
        {
          "title": "Class-File API, first preview",
          "notes": "JDK 22 previewed a standard API for parsing, generating, and transforming JVM class files, reducing the need for tools to depend on internal ASM-like APIs.",
          "code": "ClassFile cf = ClassFile.of();\nClassModel model = cf.parse(classBytes);",
          "type": "added",
          "topics": [
            "Class-File API",
            "bytecode",
            "preview"
          ]
        },
        {
          "title": "Launch multi-file source programs",
          "notes": "The java launcher could automatically compile and run a source program spanning multiple Java files, making small applications easier to start without a separate build step.",
          "code": "java Main.java",
          "type": "added",
          "topics": [
            "java launcher",
            "source files",
            "developer tools"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/456",
        "https://openjdk.org/jeps/447",
        "https://openjdk.org/jeps/459",
        "https://openjdk.org/jeps/463",
        "https://openjdk.org/jeps/454",
        "https://docs.oracle.com/en/java/javase/22/core/foreign-function-and-memory-api.html",
        "https://docs.oracle.com/en-us/iaas/releasenotes/changes/7590f590-5ced-430d-b332-1c25c2e7cfcb/",
        "https://openjdk.org/jeps/457",
        "https://openjdk.org/jeps/458"
      ]
    },
    {
      "version": "23",
      "versionOrder": 24,
      "date": "2024-09-17",
      "releaseMonth": "2024-09",
      "lts": false,
      "changes": [
        {
          "title": "Primitive patterns, first preview",
          "type": "preview",
          "notes": "The preview extended patterns, instanceof and switch to primitive types, including exact conversions where applicable. This remained a preview in subsequent releases.",
          "code": "// Java 23 preview syntax\nif (value instanceof int i) System.out.println(i);"
        },
        {
          "title": "Module imports, first preview",
          "type": "preview",
          "notes": "A module import makes public types from exported packages of a module available by simple name. This was previewed before becoming permanent in 25.",
          "code": "// Java 23 preview syntax\nimport module java.base;"
        },
        {
          "title": "Flexible constructors and implicit classes",
          "type": "preview",
          "notes": "Constructor bodies and simplified source files were previewed again. String templates were withdrawn after the earlier previews and are not available in Java 23.",
          "code": "// Java 23 preview: constructor body\nclass Parent { Parent(int n) {} }\nclass Child extends Parent {\n    Child(int n) {\n        if (n < 0) throw new IllegalArgumentException();\n        super(n);\n    }\n}\n\n// Separate compact source file:\n// void main() { System.out.println(\"Hello\"); }"
        },
        {
          "title": "Structured concurrency, preview",
          "type": "preview",
          "notes": "A task scope groups subtasks. Join waits for completion and the failure policy propagates a failed subtask.",
          "code": "// Java 23 preview API\ntry (var scope = new java.util.concurrent.StructuredTaskScope.ShutdownOnFailure()) {\n    var first = scope.fork(() -> 20);\n    var second = scope.fork(() -> 22);\n    scope.join();\n    scope.throwIfFailed();\n    System.out.println(first.get() + second.get());\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Scoped values, preview",
          "type": "preview",
          "notes": "A scoped value binds context for the duration of an operation and its callees. The binding ends when the operation returns.",
          "code": "// Java 23 preview\n// Class field:\nstatic final ScopedValue<String> NAME = ScopedValue.newInstance();\n// In a method:\nScopedValue.where(NAME, \"Ada\").run(() -> System.out.println(NAME.get()));",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Class-File API, second preview",
          "notes": "The Class-File API received a second preview with refinements to class-file parsing and transformation. It remained preview-only in JDK 23.",
          "code": "ClassFile cf = ClassFile.of();\nbyte[] transformed = cf.transformClass(classBytes, transform);",
          "type": "added",
          "topics": [
            "Class-File API",
            "bytecode",
            "preview"
          ]
        },
        {
          "title": "Stream Gatherers, first preview",
          "notes": "Stream Gatherers previewed a way to define custom intermediate stream operations, enabling operations such as windowing and stateful transformations while staying inside a stream pipeline.",
          "code": "var windows = values.stream().gather(Gatherers.windowFixed(3));",
          "type": "added",
          "topics": [
            "Stream Gatherers",
            "streams",
            "preview"
          ]
        },
        {
          "title": "Generational ZGC became the default mode",
          "notes": "JDK 23 made Generational ZGC the default mode when ZGC is selected, using young and old generations to improve collection efficiency for many workloads.",
          "code": "java -XX:+UseZGC -Xlog:gc -jar app.jar",
          "type": "added",
          "topics": [
            "ZGC",
            "generational",
            "garbage collection"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/455",
        "https://openjdk.org/jeps/476",
        "https://openjdk.org/jeps/482",
        "https://openjdk.org/jeps/477",
        "https://docs.oracle.com/en/java/javase/23/docs/api/java.base/java/util/concurrent/StructuredTaskScope.html",
        "https://docs.oracle.com/en/java/javase/23/docs/api/java.base/java/lang/ScopedValue.html",
        "https://docs.oracle.com/en-us/iaas/releasenotes/java-management/jms-jdk23-announcement.htm",
        "https://openjdk.org/jeps/466",
        "https://openjdk.org/jeps/473",
        "https://openjdk.org/jeps/474"
      ]
    },
    {
      "version": "24",
      "versionOrder": 25,
      "date": "2025-03-18",
      "releaseMonth": "2025-03",
      "lts": false,
      "changes": [
        {
          "title": "Primitive patterns, second preview",
          "type": "preview",
          "notes": "Primitive patterns can test a boxed value for an exact conversion to a primitive type.",
          "code": "// Java 24 preview\nObject value = Integer.valueOf(42);\nif (value instanceof int n) System.out.println(n);"
        },
        {
          "title": "Module imports, second preview",
          "type": "preview",
          "notes": "A module import makes exported public types available by simple name.",
          "code": "// Java 24 preview, at the top of a source file\nimport module java.base;"
        },
        {
          "title": "Flexible constructors, third preview",
          "type": "preview",
          "notes": "A constructor may validate arguments before invoking its superclass constructor.",
          "code": "// Java 24 preview\nclass Parent { Parent(int n) {} }\nclass Child extends Parent {\n    Child(int n) {\n        if (n < 0) throw new IllegalArgumentException();\n        super(n);\n    }\n}"
        },
        {
          "title": "Simple source files, fourth preview",
          "type": "preview",
          "notes": "A source file can declare an instance main method without an explicit enclosing class.",
          "code": "// Java 24 preview: separate source file\nvoid main() { System.out.println(\"Hello\"); }"
        },
        {
          "title": "Virtual threads and synchronized blocks",
          "type": "changed",
          "notes": "The JVM improved monitor handling so a virtual thread blocking inside synchronized code can normally release its carrier. Some other situations, including native calls, can still pin a carrier.",
          "code": "// The same synchronized code can run on a virtual thread.\nObject lock = new Object();\nThread.startVirtualThread(() -> {\n  synchronized (lock) { System.out.println(\"done\"); }\n});",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Stream Gatherers became standard",
          "type": "added",
          "notes": "The Stream API gained gather, allowing custom intermediate operations that can transform elements with stateful or windowed behavior. The standard Gatherers utility includes fixed and sliding windows, fold, scan, and mapConcurrent operations.",
          "code": "var windows = java.util.stream.IntStream.range(0, 6).boxed()\n    .gather(java.util.stream.Gatherers.windowFixed(3))\n    .toList();",
          "topics": [
            "Streams",
            "Gatherers",
            "Windowing"
          ]
        },
        {
          "title": "Security Manager permanently disabled",
          "type": "changed",
          "notes": "The Security Manager was permanently disabled. Installing one now fails with UnsupportedOperationException; Java code must use other process or application isolation mechanisms.",
          "code": "// System.setSecurityManager(...) is no longer supported.",
          "topics": [
            "Security Manager",
            "Platform change"
          ]
        },
        {
          "title": "Class-File API finalized",
          "notes": "The Class-File API graduated from preview to a standard API for reading, generating, and transforming Java class files.",
          "code": "ClassFile cf = ClassFile.of();\nClassModel model = cf.parse(classBytes);",
          "type": "added",
          "topics": [
            "Class-File API",
            "bytecode",
            "standard API"
          ]
        },
        {
          "title": "Ahead-of-time class loading and linking",
          "notes": "JDK 24 introduced an ahead-of-time cache for class loading and linking to improve application startup after a training run. The cache is specific to the application and runtime environment.",
          "code": "java -XX:AOTMode=record -XX:AOTConfiguration=app.aotconf -cp app.jar Main",
          "type": "added",
          "topics": [
            "AOT",
            "startup",
            "class loading"
          ]
        },
        {
          "title": "Windows 32-bit x86 port removed",
          "notes": "JDK 24 removed the Windows 32-bit x86 port, ending support for that platform configuration in the JDK. Applications needing it must remain on an earlier compatible JDK or move to a supported architecture.",
          "code": "java -version  # check the supported platform build",
          "type": "added",
          "topics": [
            "Windows",
            "32-bit",
            "port removal"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/488",
        "https://openjdk.org/jeps/494",
        "https://openjdk.org/jeps/492",
        "https://openjdk.org/jeps/495",
        "https://docs.oracle.com/en/java/javase/24/core/virtual-threads.html",
        "https://openjdk.org/jeps/491",
        "https://openjdk.org/jeps/485",
        "https://openjdk.org/jeps/486",
        "https://docs.oracle.com/en/java/javase/24/migrate/significant-changes-jdk-release.html",
        "https://docs.oracle.com/en-us/iaas/releasenotes/java-management/jdk-24-release-march.htm",
        "https://openjdk.org/jeps/484",
        "https://openjdk.org/jeps/483",
        "https://openjdk.org/jeps/479"
      ]
    },
    {
      "version": "25",
      "versionOrder": 26,
      "date": "2025-09-16",
      "releaseMonth": "2025-09",
      "lts": true,
      "changes": [
        {
          "title": "Module imports",
          "type": "added",
          "notes": "Module import declarations became permanent. They make exported public types from a module available without individual import declarations.",
          "code": "import module java.base;\n// In a class or compact source file: List.of(\"Ada\");"
        },
        {
          "title": "Compact source files and instance main",
          "type": "added",
          "notes": "Compact source files became permanent. A small program can declare a main method without an explicit surrounding class. IO.println is available through java.lang.",
          "code": "void main() {\n  IO.println(\"Hello\");\n}"
        },
        {
          "title": "Flexible constructor bodies",
          "type": "added",
          "notes": "Constructors can perform permitted work before invoking a superclass constructor. This supports validation and preparation while preserving rules about the uninitialized instance.",
          "code": "class Parent { Parent(int n) {} }\nclass Child extends Parent {\n  Child(int n) {\n    if (n < 0) throw new IllegalArgumentException();\n    super(n);\n  }\n}"
        },
        {
          "title": "Primitive patterns, third preview",
          "type": "preview",
          "notes": "Primitive type patterns and related switch changes were previewed again. The feature can test conversions that preserve the value exactly.",
          "code": "// Java 25 preview syntax\nif (value instanceof int i) System.out.println(i);"
        },
        {
          "title": "Scoped values, permanent",
          "type": "added",
          "notes": "ScopedValue became permanent. A binding is available during a bounded operation and its callees, making read-only context explicit. It can also be inherited by structured subtasks.",
          "code": "static final ScopedValue<String> NAME = ScopedValue.newInstance();\nScopedValue.where(NAME, \"Ada\").run(() -> System.out.println(NAME.get()));",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Structured concurrency, fifth preview",
          "type": "preview",
          "notes": "The fifth preview revised the task-scope API around opening a scope and choosing a join policy. Subtasks run in a bounded scope; this API still requires preview options.",
          "code": "// Preview API; compile and run with the matching JDK\ntry (var scope = java.util.concurrent.StructuredTaskScope.open()) {\n    var first = scope.fork(() -> 20);\n    var second = scope.fork(() -> 22);\n    scope.join();\n    System.out.println(first.get() + second.get());\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Compact object headers",
          "type": "added",
          "notes": "Compact object headers became available as an opt-in HotSpot layout. They reduce header size on supported 64-bit configurations; the default was unchanged in JDK 25.",
          "code": "",
          "topics": []
        },
        {
          "title": "Ahead-of-time method profiling",
          "type": "changed",
          "notes": "Profiles collected during a prior run can be made available at startup to help the JIT compiler optimize earlier.",
          "code": "",
          "topics": []
        },
        {
          "title": "Ahead-of-time command-line improvements",
          "type": "changed",
          "notes": "The launcher simplifies common workflows for creating and using ahead-of-time caches.",
          "code": "",
          "topics": []
        },
        {
          "title": "Key Derivation Function API, preview",
          "notes": "JDK 25 previewed a standard KDF API for deriving keys from input keying material and optional parameters. It is a preview API and requires preview features to be enabled.",
          "code": "KDF kdf = KDF.getInstance(\"HKDF-SHA256\");\nSecretKey key = kdf.deriveKey(\"AES\", derivationSpec);",
          "type": "added",
          "topics": [
            "KDF",
            "cryptography",
            "preview"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/511",
        "https://openjdk.org/jeps/512",
        "https://openjdk.org/jeps/513",
        "https://openjdk.org/jeps/507",
        "https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/ScopedValue.html",
        "https://openjdk.org/jeps/506",
        "https://docs.oracle.com/en/java/javase/25/core/structured-concurrency.html",
        "https://openjdk.org/jeps/505",
        "https://openjdk.org/jeps/519",
        "https://blogs.oracle.com/java/the-arrival-of-java-25",
        "https://openjdk.org/jeps/515",
        "https://openjdk.org/jeps/514",
        "https://docs.oracle.com/en-us/iaas/releasenotes/java-management/jdk-25-release-note.htm",
        "https://openjdk.org/jeps/510"
      ]
    },
    {
      "version": "26",
      "versionOrder": 27,
      "date": "2026-03-17",
      "releaseMonth": "2026-03",
      "lts": false,
      "changes": [
        {
          "title": "Primitive patterns, continued preview",
          "type": "preview",
          "notes": "The preview continued to extend patterns, instanceof and switch to primitive values. Exact-conversion and dominance rules govern which cases can match. Consult the release specification for the precise preview rules.",
          "code": "// Preview syntax for primitive type patterns\nObject value = Integer.valueOf(42);\nif (value instanceof int number) {\n    System.out.println(number + 1);\n}"
        },
        {
          "title": "Structured concurrency, sixth preview (JEP 525)",
          "type": "preview",
          "notes": "JEP 525 continued the preview with minor changes to the Joiner API, including timeout handling and allowing join to be retried after interruption. This example uses the Java 26 Joiner that waits for all subtasks to succeed and reports failure if one fails.",
          "code": "static int sum() throws InterruptedException {\n  try (var scope = java.util.concurrent.StructuredTaskScope.open(\n      java.util.concurrent.StructuredTaskScope.Joiner.awaitAllSuccessfulOrThrow())) {\n    var first = scope.fork(() -> 20);\n    var second = scope.fork(() -> 22);\n    scope.join();\n    return first.get() + second.get();\n  }\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "Ahead-of-time object caching with any collector",
          "type": "changed",
          "notes": "The ahead-of-time cache can load pre-initialized objects using a collector-independent format, extending caching to collectors such as ZGC.",
          "code": "",
          "topics": []
        },
        {
          "title": "Lazy Constants, second preview",
          "notes": "JDK 26 previewed a redesigned LazyConstant API for values computed on first access and then treated as immutable constants, allowing delayed initialization while enabling constant-like optimization.",
          "code": "private static final LazyConstant<Config> CONFIG =\n    LazyConstant.of(Config::load);",
          "type": "added",
          "topics": [
            "LazyConstant",
            "initialization",
            "preview"
          ]
        },
        {
          "title": "Vector API, eleventh incubator",
          "notes": "The Vector API continued incubation with updated operations and hardware mapping. It expresses SIMD computations while preserving portable scalar behavior on unsupported hardware.",
          "code": "IntVector vector = IntVector.fromArray(SPECIES, values, 0);\nIntVector doubled = vector.mul(2);",
          "type": "added",
          "topics": [
            "Vector API",
            "SIMD",
            "incubator"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/530",
        "https://docs.oracle.com/en/java/javase/26/core/structured-concurrency.html",
        "https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/StructuredTaskScope.html",
        "https://openjdk.org/jeps/516",
        "https://blogs.oracle.com/java/the-arrival-of-java-26",
        "https://docs.oracle.com/en-us/iaas/releasenotes/java-management/jdk-26-release-note.htm",
        "https://openjdk.org/jeps/525",
        "https://openjdk.org/jeps/526",
        "https://openjdk.org/jeps/529"
      ]
    },
    {
      "version": "27",
      "versionOrder": 28,
      "date": "2026-09-15",
      "releaseMonth": "2026-09",
      "lts": false,
      "changes": [
        {
          "title": "Primitive patterns, continued preview",
          "type": "preview",
          "notes": "The preview continued to extend patterns, instanceof and switch to primitive values. Exact-conversion and dominance rules govern which cases can match. Consult the release specification for the precise preview rules.",
          "code": "// Preview syntax for primitive type patterns\nObject value = Integer.valueOf(42);\nif (value instanceof int number) {\n    System.out.println(number + 1);\n}"
        },
        {
          "title": "Structured concurrency, seventh preview (JEP 533)",
          "type": "preview",
          "notes": "JEP 533 refined the API typing: StructuredTaskScope now carries the type of the result, the join result, and the exception join can throw. The default join policy throws the standard ExecutionException when a subtask fails. The basic open, fork, join, and get flow remains similar to Java 26.",
          "code": "static int sum() throws InterruptedException, java.util.concurrent.ExecutionException {\n  try (var scope = java.util.concurrent.StructuredTaskScope.open()) {\n    var first = scope.fork(() -> 20);\n    var second = scope.fork(() -> 22);\n    scope.join(); // throws ExecutionException if a subtask fails\n    return first.get() + second.get();\n  }\n}",
          "topics": [
            "thread",
            "concurrency"
          ]
        },
        {
          "title": "G1 becomes the default in all environments",
          "type": "changed",
          "notes": "HotSpot selects G1 when no collector is specified, including environments that previously selected Serial GC. Explicit collector choices remain possible.",
          "code": "",
          "topics": []
        },
        {
          "title": "Compact object headers by default",
          "type": "changed",
          "notes": "Compact headers become the default HotSpot object layout on supported 64-bit configurations. The smaller headers can reduce heap usage. The layout was introduced as an opt-in feature in JDK 25.",
          "code": "",
          "topics": []
        },
        {
          "title": "Lazy constants, third preview",
          "type": "preview",
          "notes": "The preview API supports values initialized on first use and then held constant. Consult the matching release documentation for the current API shape.",
          "code": "",
          "topics": []
        },
        {
          "title": "Vector API, twelfth incubator",
          "type": "preview",
          "notes": "The incubating Vector API continues to provide portable expressions for vector computations that can map to CPU vector instructions.",
          "code": "",
          "topics": []
        },
        {
          "title": "Post-quantum hybrid key exchange for TLS 1.3",
          "type": "added",
          "notes": "JEP 527 adds TLS 1.3 hybrid key-exchange groups combining ML-KEM with traditional ECDHE. Standard JSSE clients and servers can negotiate these groups by default, reducing harvest-now-decrypt-later exposure without application changes unless an application overrides the enabled named groups.",
          "code": "// Standard JSSE usage can negotiate a hybrid group when the peer supports it.\nvar client = java.net.http.HttpClient.newHttpClient();\nvar request = java.net.http.HttpRequest.newBuilder(\n    java.net.URI.create(\"https://example.com\"))\n    .GET().build();\nvar response = client.send(request,\n    java.net.http.HttpResponse.BodyHandlers.discarding());",
          "topics": [
            "security",
            "TLS",
            "TLS 1.3",
            "post-quantum",
            "ML-KEM"
          ]
        },
        {
          "title": "JFR in-process data redaction",
          "type": "added",
          "notes": "JEP 536 redacts sensitive command-line arguments and initial environment-variable and system-property values inside the process before they are written to a Flight Recorder recording. Custom key filters can cover application-specific names.",
          "code": "java -XX:FlightRecorderOptions:redact-key=dburl \\\n  -XX:StartFlightRecording=filename=app.jfr,dumponexit=true \\\n  -Ddburl=secret -jar app.jar",
          "topics": [
            "JFR",
            "security",
            "redaction",
            "diagnostics"
          ]
        },
        {
          "title": "PEM encoding of cryptographic objects, second preview",
          "type": "preview",
          "notes": "JEP 524 continued the preview API for converting supported cryptographic objects to and from the PEM text format. JDK 27 uses BinaryEncodable so the encoder and decoder can work with supported keys and certificates through a common API.",
          "code": "// publicKey is a supported BinaryEncodable key object\nString pem = java.security.PEMEncoder.of().encodeToString(publicKey);\nvar decoded = java.security.PEMDecoder.of().decode(pem);",
          "topics": [
            "security",
            "PEM",
            "cryptography",
            "preview"
          ]
        }
      ],
      "sources": [
        "https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/jvms-1.html",
        "https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html",
        "https://openjdk.org/jeps/532",
        "https://docs.oracle.com/en/java/javase/27/core/structured-concurrency.html",
        "https://docs.oracle.com/en/java/javase/27/docs/api/java.base/java/util/concurrent/StructuredTaskScope.html",
        "https://openjdk.org/jeps/523",
        "https://blogs.oracle.com/java/the-arrival-of-java-27",
        "https://openjdk.org/jeps/534",
        "https://openjdk.org/jeps/519",
        "https://openjdk.org/jeps/531",
        "https://openjdk.org/jeps/537",
        "https://docs.oracle.com/en-us/iaas/releasenotes/java-management/jdk-27-release-note.htm",
        "https://openjdk.org/jeps/533",
        "https://cr.openjdk.org/~alanb/api/java.base/java/util/concurrent/StructuredTaskScope.html",
        "https://openjdk.org/jeps/527",
        "https://docs.oracle.com/en/java/javase/27/java-cryptography-architecture-jca-reference-guide.html",
        "https://www.oracle.com/java/technologies/javase/27-relnote-issues.html",
        "https://openjdk.org/jeps/536",
        "https://docs.oracle.com/en/java/javase/27/migrate/significant-changes-jdk-27-release.html",
        "https://docs.oracle.com/en/java/javase/27/docs/specs/man/java.html",
        "https://openjdk.org/jeps/524",
        "https://docs.oracle.com/en/java/javase/27/docs/api/java.base/java/security/PEMEncoder.html",
        "https://docs.oracle.com/en/java/javase/27/docs/api/java.base/java/security/PEMDecoder.html"
      ]
    }
  ]
};

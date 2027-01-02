window.DATA = window.DATA || {};
DATA.interviews = {
  "name": "Interview prep",
  "kind": "interviews",
  "releases": [],
  "questionSets": [
    {
      "key": "java",
      "name": "Java",
      "questions": [
        {
          "question": "HashMap vs ConcurrentHashMap, and how ConcurrentHashMap works inside",
          "source": "Glassdoor: backend Java questions",
          "url": "https://www.glassdoor.com/Interview/backend-java-developer-interview-questions-SRCH_KO0,22_SDRD.htm",
          "answer": "HashMap is not thread-safe and permits one null key. ConcurrentHashMap is thread-safe without locking the whole map: writes use CAS and per-bucket locks, reads rarely block, and null keys and values are not allowed."
        },
        {
          "question": "Why is String immutable? How does HashMap work internally?",
          "source": "LinkedIn: Java backend interview, Pune",
          "url": "https://in.linkedin.com/in/anu-tomy",
          "answer": "Strings are immutable so they can be shared in the string pool, their cached hash code stays valid, they are thread-safe and they are safe as map keys. HashMap keeps an array of buckets; the index comes from the key’s hash, collisions chain in a list that turns into a tree at 8 entries, and the table doubles when it passes a 0.75 load factor."
        },
        {
          "question": "Java 8 features and functional interfaces",
          "source": "Glassdoor: HCLTech, Bengaluru",
          "url": "https://static.glassdoor.nl/Interview/HCLTech-Interview-E553909-RVW86043720.htm",
          "answer": "Java 8 added lambdas, streams, Optional, default and static interface methods, method references and the java.time API. A functional interface has exactly one abstract method (Runnable, Comparator, Function), so a lambda can implement it; @FunctionalInterface makes the compiler check that."
        },
        {
          "question": "final vs finally vs finalize; serialization and externalization; method overloading",
          "source": "Glassdoor: CGI, Bengaluru",
          "url": "https://www.glassdoor.co.uk/Interview/CGI-Interview-E8452-RVW48670757.htm",
          "answer": "final means a constant, a method that cannot be overridden or a class that cannot be extended. finally is a block that runs after try and catch. finalize is a deprecated Object method the GC called before reclaiming an object; use try-with-resources or Cleaner instead. Serializable turns an object into bytes automatically; Externalizable lets you write and read the fields yourself. Overloading is the same method name with different parameters, resolved at compile time."
        }
      ]
    },
    {
      "key": "spring",
      "name": "Spring",
      "questions": [
        {
          "question": "What is @SpringBootApplication? Component vs Service vs Repository vs Controller? How does @Autowired work?",
          "source": "LinkedIn: questions from 10 Java interviews",
          "url": "https://mx.linkedin.com/in/cesarmoralesmis",
          "answer": "@SpringBootApplication combines @Configuration, @EnableAutoConfiguration and @ComponentScan. @Component, @Service, @Repository and @Controller all register beans through scanning; the names signal the layer, and @Repository also translates persistence exceptions. @Autowired makes the container inject a bean by type; prefer constructor injection, and use @Qualifier or @Primary when several beans match."
        },
        {
          "question": "Spring, Spring Boot, microservices, Kafka and Kafka Streams",
          "source": "Glassdoor: CGI, Pune",
          "url": "https://www.glassdoor.co.uk/Interview/CGI-Interview-E8452-RVW48670757.htm",
          "answer": "There is no single answer, so prepare your own. Know Kafka’s basics: topics, partitions, consumer groups and offsets. Say how you handle retries and duplicates (idempotent consumers), and that Kafka Streams is for stateful stream processing inside your service."
        },
        {
          "question": "Why does a @Transactional method sometimes run without a transaction?",
          "source": "Prep guide: HowToDoInJava",
          "url": "https://howtodoinjava.com/interview-questions/java-interview-questions-5-years-experience/",
          "answer": "Spring applies @Transactional through a proxy. A call from one method to another in the same class bypasses the proxy, so no transaction starts. The same happens with private methods, with objects Spring does not manage, and when the class cannot be proxied."
        },
        {
          "question": "What changed in Boot 4 (Framework 7, Jackson 3, @MockBean removed)?",
          "source": "Prep guide: Second Talent",
          "url": "https://www.secondtalent.com/interview-guide/spring-boot/",
          "answer": "The guide says Boot 4 moved to Spring Framework 7, Jackson 3 and modular starters, still on a Java 17 baseline, and that @MockBean is gone (use @MockitoBean). Be ready to explain your own migration steps."
        }
      ]
    },
    {
      "key": "python",
      "name": "Python",
      "questions": [
        {
          "question": "After aliasing and copying a list, what prints once you change the first element?",
          "source": "Glassdoor: Python backend questions",
          "url": "https://www.glassdoor.co.uk/Interview/python-backend-engineer-interview-questions-SRCH_KO0,23.htm",
          "answer": "It prints [[5], 2, 3, 4] [[5], 2, 3, 4] [1, 2, 3, 4]. L2 = L1 only adds a second name for the same list, so changing L2 changes L1. L3 is a separate shallow copy made earlier, so it keeps the old first element."
        },
        {
          "question": "Sync vs async, SQL vs NoSQL, what a REST API is",
          "source": "Glassdoor: Python backend developer",
          "url": "https://static-pc.glassdoor.fr/Interview/python-backend-developer-interview-questions-SRCH_KO0,24_IP14.htm",
          "answer": "Synchronous code waits for each step; asynchronous code lets other work run while waiting for I/O. SQL means relational tables, joins and ACID transactions; NoSQL trades some of that for flexible schemas and easier horizontal scaling. A REST API exposes resources over HTTP with verbs such as GET, POST, PUT and DELETE, and keeps no client state on the server."
        },
        {
          "question": "Multithreading vs multiprocessing vs concurrency (an older report)",
          "source": "Glassdoor: Revolut",
          "url": "https://www.glassdoor.ca/Interview/python-backend-engineer-interview-questions-SRCH_KO0,23.htm",
          "answer": "Concurrency is handling several tasks in overlapping time. Threads share memory and suit I/O-bound work; in classic CPython the GIL stops them speeding up CPU-bound code. Processes have separate memory and use several cores. Python 3.14 made the free-threaded build officially supported."
        },
        {
          "question": "When asyncio beats threads, and how Django ORM queries scale",
          "source": "Prep guide: GoLinuxCloud",
          "url": "https://www.golinuxcloud.com/python-developer-interview-questions/",
          "answer": "Use asyncio for many concurrent I/O tasks with low overhead, threads when a library blocks, and processes for CPU-bound work. For Django ORM scale: avoid N+1 queries with select_related and prefetch_related, add indexes, paginate, and fetch only the fields you need."
        }
      ]
    },
    {
      "key": "angular",
      "name": "Angular",
      "questions": [
        {
          "question": "Lifecycle hooks, directives and their types, building blocks of a component, closure and hoisting, performance optimisation",
          "source": "Glassdoor: Genpact",
          "url": "https://static.glassdoor.de/Interview/angular-developer-interview-questions-SRCH_KO0,17_IP127.htm",
          "answer": "Hooks run in this order: ngOnChanges, ngOnInit, ngDoCheck, the content and view hooks, then ngOnDestroy. Directives are components, structural (change the DOM) or attribute (change appearance). A component is a class, a template, styles and metadata. Speed it up with OnPush, track in loops, lazy loading, @defer and signals. A closure is a function that keeps its outer scope; hoisting moves declarations to the top of their scope."
        },
        {
          "question": "Purpose of the @Input and @Output decorators",
          "source": "Glassdoor: EY",
          "url": "https://www.glassdoor.ca/Interview/EY-Interview-E2784-RVW98214601.htm",
          "answer": "@Input passes data from parent to child; @Output emits events from child to parent through an EventEmitter. Newer code can use the input() and output() functions instead."
        },
        {
          "question": "Directives, lazy loading, decorators, then a scenario: handling a table with 10,000 rows",
          "source": "Glassdoor: Capgemini, Chennai",
          "url": "https://fr.glassdoor.ca/Entretien/Capgemini-Entretien-E3803-RVW76973771.htm",
          "answer": "Lazy loading loads routes or components only when needed, which shrinks the first bundle. For a 10,000-row table: virtual scrolling, server-side paging, sorting and filtering, track by id, OnPush, and a debounced search box."
        },
        {
          "question": "Signals, OnPush, zoneless and testing for senior rounds",
          "source": "Prep guide: GreatFrontEnd (Angular 22)",
          "url": "https://www.greatfrontend.com/blog/angular-experienced-interview-questions",
          "answer": "Signals are reactive values that update only what depends on them. OnPush re-checks a component only when its inputs change, an event fires or a signal it reads changes. Zoneless removes Zone.js, so change detection is triggered by signals and events instead."
        }
      ]
    },
    {
      "key": "react",
      "name": "React",
      "questions": [
        {
          "question": "React Router v6 vs v5; navigate vs useNavigate",
          "source": "Glassdoor: Capgemini",
          "url": "https://www.glassdoor.co.uk/Interview/Capgemini-Interview-E3803-RVW104397810.htm",
          "answer": "v6 uses Routes with an element prop instead of Switch with component, supports relative links and replaces useHistory with useNavigate. Navigate is a component that redirects when it renders; useNavigate gives you a function to navigate from event handlers or effects."
        },
        {
          "question": "Which hooks have you used? Describe a performance optimisation you made",
          "source": "Glassdoor: Infosys",
          "url": "https://www.glassdoor.ie/Interview/Infosys-Interview-E7927-RVW93545881.htm",
          "answer": "Name hooks you really used: useState, useEffect, useRef, useContext, useMemo, useCallback. For optimisation, give one measured example: React.memo, code splitting with lazy and Suspense, list virtualisation, or removing needless re-renders found with the Profiler."
        },
        {
          "question": "React Fiber, Redux architecture, lifecycle and the types of hooks",
          "source": "Glassdoor: DynPro, Mumbai",
          "url": "https://www.glassdoor.co.in/Interview/DynPro-Interview-E262389-RVW104943589.htm",
          "answer": "Fiber is React’s reconciler, which lets rendering be split into units and paused. Redux keeps one store; actions describe changes and reducers return new state in one direction. Lifecycle means mount, update and unmount, handled with useEffect and its cleanup. Hooks include state, effect, context, ref and memo hooks."
        },
        {
          "question": "Code an error boundary and a simple to-do; what changed in the latest React?",
          "source": "Glassdoor: Capgemini",
          "url": "https://fr.glassdoor.ca/Entretien/Capgemini-Entretien-E3803-RVW82065567.htm",
          "answer": "An error boundary must be a class component using static getDerivedStateFromError and componentDidCatch to show a fallback UI. On recent releases: 19.2 added Activity and useEffectEvent, and React Compiler reached 1.0."
        },
        {
          "question": "Flatten an array without built-ins; write a bind polyfill",
          "source": "Glassdoor: EY",
          "url": "https://www.glassdoor.com/Interview/EY-Interview-E2784-RVW76957007.htm",
          "answer": "Flatten: walk the array and recurse into nested arrays, or use an explicit stack, pushing non-array items to the result. A bind polyfill: Function.prototype.myBind = function (ctx, ...a) { const f = this; return (...b) => f.apply(ctx, [...a, ...b]); }"
        }
      ]
    },
    {
      "key": "android",
      "name": "Android",
      "questions": [
        {
          "question": "What is a coroutine and why use it? launch vs async",
          "source": "Glassdoor: Android questions",
          "url": "https://www.glassdoor.com/Interview/android-software-engineer-interview-questions-SRCH_KO0,25_SDRD.htm",
          "answer": "A coroutine is a lightweight, suspendable unit of work, so async code reads sequentially without blocking a thread. launch starts work and returns a Job (fire and forget); async returns a Deferred whose result you get with await."
        },
        {
          "question": "Scope functions, coroutines, MVVM vs MVI, Compose; then scalable design, repository pattern, Hilt",
          "source": "Glassdoor: senior Android",
          "url": "https://static.glassdoor.es/Interview/senior-android-engineer-interview-questions-SRCH_KO0,23_IP200.htm",
          "answer": "Scope functions (let, run, with, apply, also) differ in whether the object is this or it and whether they return the object or the lambda result. MVVM exposes state from a ViewModel; MVI keeps one immutable state and handles user intents in one direction. A repository hides data sources (network, database) behind one API, and Hilt supplies dependencies with Android lifecycle scopes."
        },
        {
          "question": "State management and effects in Compose, plus Kotlin collections coding",
          "source": "Glassdoor: HCLTech",
          "url": "https://fr.glassdoor.ca/Entretien/HCLTech-Entretien-E553909-RVW79983901.htm",
          "answer": "Hold state in a ViewModel (for example a StateFlow) and hoist it so composables stay stateless; remember and rememberSaveable keep local state. Effects such as LaunchedEffect, DisposableEffect and SideEffect run side work tied to the composition lifecycle."
        },
        {
          "question": "Encrypted networking and MITM, detecting memory leaks, a performance bottleneck you fixed",
          "source": "Glassdoor: senior Android",
          "url": "https://www.glassdoor.ca/Interview/senior-android-developer-interview-questions-SRCH_KO0,24_SDRD.htm",
          "answer": "Use TLS with certificate pinning and a network security config to resist man-in-the-middle attacks. Find memory leaks with LeakCanary and avoid holding an Activity in long-lived objects. For bottlenecks, profile with Android Studio and fix the measured cause. Android 17 also enforces memory limits by device RAM."
        }
      ]
    },
    {
      "key": "aws",
      "name": "AWS",
      "questions": [
        {
          "question": "Your agentic-AI project experience and familiarity with Bedrock AgentCore; design a shared cache",
          "source": "Glassdoor: AWS, Oct 2026",
          "url": "https://static-pc.glassdoor.fr/Interview/Amazon-Web-Services-Interview-E7470741-RVW99784358.htm",
          "answer": "Describe your agent’s tools, memory, guardrails and permissions, and know that AgentCore is AWS’s service for running agents. A shared cache: cache-aside with ElastiCache (Redis), TTLs, an eviction policy such as LRU, invalidation on writes, sharding by consistent hashing, replicas for availability, and protection against stampedes."
        },
        {
          "question": "Map a pipeline to AWS: EC2 load balancing, S3 throughput, DynamoDB metadata; containers vs VMs",
          "source": "Glassdoor: AWS, Bangkok",
          "url": "https://static.glassdoor.es/Interview/Amazon-Web-Services-Interview-E7470741-RVW72440783.htm",
          "answer": "A load balancer spreads traffic across EC2 instances. S3 scales by request rate per prefix, so spread keys and use multipart upload for big objects. DynamoDB holds metadata; choose partition keys to avoid hot partitions. Containers share the host kernel and start fast; VMs carry a full guest OS and isolate more strongly."
        },
        {
          "question": "Behavioural: an ambiguous situation, going beyond your role",
          "source": "Glassdoor: Amazon AWS developer",
          "url": "https://www.glassdoor.co.uk/Interview/Amazon-Interview-E6036-RVW68247852.htm",
          "answer": "Use the STAR shape: situation, task, action, result, with numbers. Map your stories to Amazon’s leadership principles, such as ownership and bias for action."
        },
        {
          "question": "How do you find the root cause of a production incident and stop it recurring?",
          "source": "Glassdoor: Capgemini AWS/DevOps",
          "url": "https://static.glassdoor.de/Interview/Capgemini-Interview-E3803-RVW38456982.htm",
          "answer": "Stabilise first (roll back or mitigate), then collect logs, metrics and a timeline, find the cause with five whys, fix it, add tests and alerts, and write a blameless postmortem."
        }
      ]
    },
    {
      "key": "linux",
      "name": "Linux",
      "questions": [
        {
          "question": "Cron jobs and pipes",
          "source": "Glassdoor: Nokia",
          "url": "https://www.glassdoor.sg/Interview/Nokia-Interview-E3494-RVW104415494.htm",
          "answer": "cron runs jobs on a schedule from a crontab with five time fields (minute, hour, day of month, month, day of week). A pipe (|) feeds one command’s output into the next, for example ps aux | grep java."
        },
        {
          "question": "Linux and internet basics in a phone screen",
          "source": "Glassdoor: Amazon AWS developer",
          "url": "https://www.glassdoor.sg/Interview/Amazon-Interview-E6036-RVW11485517.htm",
          "answer": "Be able to explain what happens when you open a URL: DNS lookup, TCP and TLS, then HTTP. Know the tools: ss -tulpn for ports, curl -v for requests, ps and top for processes, journalctl for logs."
        },
        {
          "question": "Kubernetes architecture, Docker and Linux-based questions",
          "source": "Glassdoor: Accenture DevOps",
          "url": "https://static.glassdoor.com.br/Interview/Accenture-Interview-E4138-RVW92047730.htm",
          "answer": "Kubernetes has a control plane (API server, etcd, scheduler, controllers) and worker nodes (kubelet, container runtime, kube-proxy). Docker isolates processes with Linux namespaces and limits them with cgroups."
        },
        {
          "question": "Ten questions for Linux system administrators",
          "source": "Linux Foundation",
          "url": "https://www.linuxfoundation.org/blog/10-job-interview-questions-for-linux-system-administrators/",
          "answer": "Practise the basics sysadmin interviews lean on: permissions (chmod, chown), processes, disk and memory (df -h, free -m), networking and package management."
        }
      ]
    },
    {
      "key": "struts",
      "name": "Struts",
      "questions": [
        {
          "question": "Struts 1 vs Struts 2, what an Ajax call is, GET vs POST, lazy vs eager loading, find duplicate characters in a string",
          "source": "Glassdoor: Verisk",
          "url": "https://clear.glassdoor.nl/Interview/Verisk-Java-Developer-Consultant-Interview-Questions-EI_IE140233.0,6_KO7,32.htm",
          "answer": "Struts 2 (from WebWork) uses interceptors, POJO actions, OGNL and a value stack; Struts 1 used ActionForm beans and Action classes behind an ActionServlet, and is end of life. An Ajax call is an HTTP request made from the browser without reloading the page. GET reads data with parameters in the URL; POST sends changes in the body. Lazy loading fetches related data on first use; eager loads it up front. Duplicate characters: count them with a HashMap or HashSet in one pass."
        },
        {
          "question": "Basic Core Java, JDBC, Spring and Struts (2017)",
          "source": "Glassdoor: Vakrangee",
          "url": "https://www.glassdoor.sg/Interview/Interview-question-comprises-of-basic-question-on-Core-java-JDBC-and-frameworks-like-Spring-and-Struts-QTN_2099420.htm",
          "answer": "JDBC flow: get a Connection, create a PreparedStatement, execute, read the ResultSet and close everything (try-with-resources). Struts 2 request flow: filter, interceptors, action, result, view."
        },
        {
          "question": "Can you use more than one struts-config.xml? (an older report)",
          "source": "Glassdoor: Java developer questions",
          "url": "https://clear.glassdoor.nl/Interview/software-engineer-java-interview-questions-SRCH_KO0,22_IP248.htm",
          "answer": "Struts 1: list several config files, comma separated, in the config init-param of the ActionServlet in web.xml. Struts 2: split struts.xml with include elements."
        }
      ]
    }
  ]
};

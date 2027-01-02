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
    },
    {
      "key": "data",
      "name": "Data & messaging",
      "questions": [
        {
          "question": "Kafka scenarios: what to do when a producer fails, and handling duplicates and retries when consumers fail, with Redis for idempotency",
          "source": "Glassdoor: Oracle, Mumbai",
          "url": "https://www.glassdoor.co.in/Interview/Oracle-Interview-E1737-RVW97922437.htm",
          "answer": "If a producer fails, retry with backoff and idempotence enabled (enable.idempotence and acks=all), keep failed messages in an outbox table or a dead-letter topic, and alert when retries run out. For consumer retries that cause duplicates, make processing idempotent: store a message ID or business key in Redis (SET with NX and a TTL) or in the database, and skip IDs you have already handled."
        },
        {
          "question": "Redis concepts: data types, caching strategies, clustering, persistence, and optimising for speed and scalability",
          "source": "Glassdoor: Redis",
          "url": "https://www.glassdoor.co.in/Interview/Redis-Interview-E928722-RVW10898785.htm",
          "answer": "Know the data types (strings, hashes, lists, sets, sorted sets, streams), caching strategies (cache-aside, write-through, write-behind) with TTLs and eviction such as LRU, persistence (RDB snapshots versus AOF logging), and scaling through replication, Sentinel and Cluster sharding. Speed comes from in-memory data, pipelining, and avoiding big keys and slow commands."
        },
        {
          "question": "Isolation levels (read committed, repeatable read, serializable), sharding trade-offs, CQRS and event sourcing",
          "source": "Glassdoor: Java backend questions",
          "url": "https://static.glassdoor.it/Interview/java-backend-engineer-interview-questions-SRCH_KO0,21_IP34.htm",
          "answer": "Read committed stops dirty reads; repeatable read also keeps rows stable within a transaction; serializable behaves as if transactions ran one at a time. Sharding spreads data by a key to scale writes but makes cross-shard joins, transactions and rebalancing harder. CQRS separates the write model from read models, often fed by events, which scales reads but adds eventual consistency."
        },
        {
          "question": "General questions about REST APIs and message queues",
          "source": "Glassdoor: Redis, senior engineer",
          "url": "https://www.glassdoor.co.in/Interview/Redis-Interview-E928722-RVW43676857.htm",
          "answer": "REST: resources, HTTP verbs, status codes, statelessness, and idempotent PUT and DELETE. A message queue decouples producers from consumers, buffers load and enables retries; be ready to compare at-least-once and exactly-once delivery and to explain ordering, dead-letter queues and back-pressure."
        }
      ]
    },
    {
      "key": "devops",
      "name": "DevOps & cloud",
      "questions": [
        {
          "question": "Design a CI/CD pipeline that deploys to Kubernetes, handle Terraform deployment failures, and roll back a bad deployment safely",
          "source": "Glassdoor: DevOps engineer, Oct 2026",
          "url": "https://www.glassdoor.co.uk/Interview/Anonymous-Interview-E5182641-RVW105840598.htm",
          "answer": "Stages: commit, build and unit test, security scan, build and push an image, deploy to a test namespace, run integration tests, then promote with a rolling or canary rollout. Roll back with kubectl rollout undo or by redeploying the last good image tag, guarded by readiness probes and an automatic abort on failed health checks. For Terraform failures: read the plan and the error, check state locks and drift, fix and re-run, and never edit state by hand without a backup."
        },
        {
          "question": "How would you troubleshoot a Kubernetes pod stuck in CrashLoopBackOff?",
          "source": "Glassdoor: DevOps engineer, Oct 2026",
          "url": "https://www.glassdoor.co.uk/Interview/Anonymous-Interview-E5182641-RVW105840598.htm",
          "answer": "Run kubectl describe pod and kubectl logs --previous to see why the container exits. Typical causes: an application error or bad config, a missing secret or ConfigMap, a failing liveness probe, an out-of-memory kill (OOMKilled) or a wrong command. Fix the cause, then roll out again."
        },
        {
          "question": "Describe the contents of a Dockerfile; how does a CI/CD pipeline work?",
          "source": "Glassdoor: Capgemini",
          "url": "https://www.glassdoor.sg/Interview/Capgemini-Interview-E3803-RVW65735259.htm",
          "answer": "A Dockerfile lists the base image (FROM), build steps (RUN, COPY), the working directory, the exposed port, environment settings and the start command (CMD or ENTRYPOINT); multi-stage builds keep images small. A CI/CD pipeline automatically builds, tests and deploys every change: CI merges and verifies code, CD releases it to environments."
        },
        {
          "question": "Kubernetes architecture, pods, the components involved, and the purpose of a Service",
          "source": "Glassdoor: IBM",
          "url": "https://www.glassdoor.com.br/Entrevista/IBM-Entrevista-E354-RVW98492135.htm",
          "answer": "The control plane (API server, etcd, scheduler, controller manager) holds the desired state; worker nodes run the kubelet, a container runtime and kube-proxy. A pod is the smallest deployable unit, one or more containers sharing network and storage. A Service gives pods a stable address and DNS name and load-balances across them."
        }
      ]
    },
    {
      "key": "secwatch",
      "name": "Security watch",
      "questions": [
        {
          "question": "What is Spring Security, and how does JWT authentication work?",
          "source": "Glassdoor: backend Java questions",
          "url": "https://static.glassdoor.com.mx/Interview/backend-java-developer-interview-questions-SRCH_KO0,22_IP21.htm",
          "answer": "Spring Security is the framework for authentication and authorisation in Spring apps, built on a chain of filters. With JWT, the client logs in once and receives a signed token; it sends the token on each request, a filter checks the signature and expiry and builds the security context. Keep tokens short-lived, protect the signing secret, and never put sensitive data in the payload."
        }
      ]
    },
    {
      "key": "iac",
      "name": "Terraform & IaC",
      "questions": [
        {
          "question": "Handle Terraform deployment failures",
          "source": "Glassdoor: DevOps engineer, Oct 2026",
          "url": "https://www.glassdoor.co.uk/Interview/Anonymous-Interview-E5182641-RVW105840598.htm",
          "answer": "Read the error and the plan, then check for a state lock or drift. Fix the configuration or the real resource and re-run. After a failed apply, resources already created stay in state, so re-apply or import them rather than deleting state. Back up state before any manual change, and use remote state with locking."
        }
      ]
    },
    {
      "key": "cicd",
      "name": "CI/CD",
      "questions": [
        {
          "question": "Set up CI/CD using Azure DevOps and Docker",
          "source": "Glassdoor: Accenture",
          "url": "https://fr.glassdoor.ca/Entretien/Accenture-Entretien-E4138-RVW68416781.htm",
          "answer": "Create a pipeline that triggers on each push: restore dependencies, build and test, build a Docker image, scan it, push it to a registry, deploy to a test environment and promote to production after approval. Keep secrets in the pipeline secret store, cache dependencies, and keep the pipeline definition in the repository."
        },
        {
          "question": "How does a CI/CD pipeline work?",
          "source": "Glassdoor: Capgemini",
          "url": "https://www.glassdoor.sg/Interview/Capgemini-Interview-E3803-RVW65735259.htm",
          "answer": "Continuous integration merges and verifies every change with an automated build and tests. Continuous delivery or deployment then releases the verified build to environments, often with approvals, rollbacks and monitoring."
        }
      ]
    },
    {
      "key": "jpa",
      "name": "JPA & design",
      "questions": [
        {
          "question": "save() vs persist(), get() vs load(), cascade types and the first-level cache",
          "source": "Glassdoor: Java developer questions",
          "url": "https://www.glassdoor.co.in/Interview/java-developer-interview-questions-SRCH_KO0,14_SDRD.htm",
          "answer": "persist() makes a new entity managed and returns nothing; save() is Hibernate-specific and returns the generated identifier. get() hits the database immediately and returns null if the row is missing; load() returns a lazy proxy and throws when you touch it if the row does not exist. Cascade types (PERSIST, MERGE, REMOVE, ALL and others) pass operations from parent to child. The first-level cache is the per-session persistence context, which keeps one instance per row inside a session."
        },
        {
          "question": "Lazy vs eager loading with a code scenario, and the N+1 query problem",
          "source": "Glassdoor: Infosys",
          "url": "https://fr.glassdoor.ca/Entretien/Infosys-Entretien-E7927-RVW88290636.htm",
          "answer": "Lazy loading fetches related data on first access; eager loads it with the parent. Eager everywhere causes wasted joins, and lazy access outside a session throws LazyInitializationException. The N+1 problem is one query for the parents plus one per child; fix it with a join fetch, an entity graph, batch fetching or a projection."
        },
        {
          "question": "Features of JPA, and optimising queries to avoid repeated database hits",
          "source": "Glassdoor: Oracle, Mumbai",
          "url": "https://www.glassdoor.co.in/Interview/Oracle-Interview-E1737-RVW97922437.htm",
          "answer": "JPA standardises ORM: entities and mappings, the EntityManager, JPQL, the Criteria API, transactions and caching. To avoid repeated database hits: fix N+1 with fetch joins or entity graphs, use pagination and projections, enable batch fetching, and use the second-level or query cache where data rarely changes."
        },
        {
          "question": "Design a URL shortener or a notification service",
          "source": "Glassdoor: Java developer questions",
          "url": "https://www.glassdoor.co.in/Interview/java-developer-interview-questions-SRCH_KO0,14_SDRD.htm",
          "answer": "URL shortener: generate a short ID (base62 of a counter or a hash), store the mapping in a database with a cache in front, redirect with 301 or 302, and plan for collisions, expiry and analytics. Notification service: accept events through a queue, fan out to channels (email, SMS, push), retry with backoff and de-duplicate."
        },
        {
          "question": "Implement a circuit breaker for calls to remote services",
          "source": "Glassdoor: Wise",
          "url": "https://www.glassdoor.com/Interview/backend-java-developer-interview-questions-SRCH_KO0,22_SDRD.htm",
          "answer": "Wrap the remote call and count failures. After a threshold in a time window the breaker opens and calls fail fast, or use a fallback, instead of waiting on a broken service. After a timeout it goes half-open and lets a few trial calls through: success closes it, failure opens it again. In Spring this is commonly done with Resilience4j."
        }
      ]
    }
  ]
};

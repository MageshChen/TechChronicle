# TechChronicle Interview Question Bank

Local study copy generated from the question data files by `scripts/build_question_bank.js`.

155 questions across 31 topics (53 sourced, 102 AI-practice).

> Sourced questions link to the original interview report. Topics marked **practice questions** or **by Claude** are AI-written practice questions, not candidate-reported interviews.

## Contents

1. Java (4)
2. Spring (4)
3. Python (4)
4. Angular (4)
5. React (5)
6. Android (4)
7. AWS (4)
8. Linux (4)
9. Struts (3)
10. Data & messaging (4)
11. DevOps & cloud (4)
12. Security watch (1)
13. Terraform & IaC (1)
14. CI/CD (2)
15. JPA & design (5)
16. Java core and OOP (by Claude) (12) — AI practice
17. Java collections and streams (by Claude) (8) — AI practice
18. Java exceptions, concurrency and JVM (by Claude) (10) — AI practice
19. Java coding questions (by Claude) (10) — AI practice
20. Docker (practice questions) (5) — AI practice
21. Kubernetes (practice questions) (5) — AI practice
22. Kafka (practice questions) (5) — AI practice
23. Redis (practice questions) (5) — AI practice
24. SQL databases (MySQL & PostgreSQL) (practice questions) (5) — AI practice
25. MongoDB (practice questions) (5) — AI practice
26. Jenkins & pipelines (practice questions) (5) — AI practice
27. Azure & GCP (practice questions) (5) — AI practice
28. GitHub Actions & AI coding tools (practice questions) (5) — AI practice
29. LLM & RAG basics (practice questions) (5) — AI practice
30. Big O & complexity (practice questions) (6) — AI practice
31. Resilience4j (practice questions) (6) — AI practice

## 1. Java

### 1.1 HashMap vs ConcurrentHashMap, and how ConcurrentHashMap works inside

HashMap is not thread-safe and permits one null key. ConcurrentHashMap is thread-safe without locking the whole map: writes use CAS and per-bucket locks, reads rarely block, and null keys and values are not allowed.

**Source:** [Glassdoor: backend Java questions](https://www.glassdoor.com/Interview/backend-java-developer-interview-questions-SRCH_KO0,22_SDRD.htm)

### 1.2 Why is String immutable? How does HashMap work internally?

Strings are immutable so they can be shared in the string pool, their cached hash code stays valid, they are thread-safe and they are safe as map keys. HashMap keeps an array of buckets; the index comes from the key’s hash, collisions chain in a list that turns into a tree at 8 entries, and the table doubles when it passes a 0.75 load factor.

**Source:** [LinkedIn: Java backend interview, Pune](https://in.linkedin.com/in/anu-tomy)

### 1.3 Java 8 features and functional interfaces

Java 8 added lambdas, streams, Optional, default and static interface methods, method references and the java.time API. A functional interface has exactly one abstract method (Runnable, Comparator, Function), so a lambda can implement it; @FunctionalInterface makes the compiler check that.

**Source:** [Glassdoor: HCLTech, Bengaluru](https://static.glassdoor.nl/Interview/HCLTech-Interview-E553909-RVW86043720.htm)

### 1.4 final vs finally vs finalize; serialization and externalization; method overloading

final means a constant, a method that cannot be overridden or a class that cannot be extended. finally is a block that runs after try and catch. finalize is a deprecated Object method the GC called before reclaiming an object; use try-with-resources or Cleaner instead. Serializable turns an object into bytes automatically; Externalizable lets you write and read the fields yourself. Overloading is the same method name with different parameters, resolved at compile time.

**Source:** [Glassdoor: CGI, Bengaluru](https://www.glassdoor.co.uk/Interview/CGI-Interview-E8452-RVW48670757.htm)

## 2. Spring

### 2.1 What is @SpringBootApplication? Component vs Service vs Repository vs Controller? How does @Autowired work?

@SpringBootApplication combines @Configuration, @EnableAutoConfiguration and @ComponentScan. @Component, @Service, @Repository and @Controller all register beans through scanning; the names signal the layer, and @Repository also translates persistence exceptions. @Autowired makes the container inject a bean by type; prefer constructor injection, and use @Qualifier or @Primary when several beans match.

**Source:** [LinkedIn: questions from 10 Java interviews](https://mx.linkedin.com/in/cesarmoralesmis)

### 2.2 Spring, Spring Boot, microservices, Kafka and Kafka Streams

There is no single answer, so prepare your own. Know Kafka’s basics: topics, partitions, consumer groups and offsets. Say how you handle retries and duplicates (idempotent consumers), and that Kafka Streams is for stateful stream processing inside your service.

**Source:** [Glassdoor: CGI, Pune](https://www.glassdoor.co.uk/Interview/CGI-Interview-E8452-RVW48670757.htm)

### 2.3 Why does a @Transactional method sometimes run without a transaction?

Spring applies @Transactional through a proxy. A call from one method to another in the same class bypasses the proxy, so no transaction starts. The same happens with private methods, with objects Spring does not manage, and when the class cannot be proxied.

**Source:** [Prep guide: HowToDoInJava](https://howtodoinjava.com/interview-questions/java-interview-questions-5-years-experience/)

### 2.4 What changed in Boot 4 (Framework 7, Jackson 3, @MockBean removed)?

The guide says Boot 4 moved to Spring Framework 7, Jackson 3 and modular starters, still on a Java 17 baseline, and that @MockBean is gone (use @MockitoBean). Be ready to explain your own migration steps.

**Source:** [Prep guide: Second Talent](https://www.secondtalent.com/interview-guide/spring-boot/)

## 3. Python

### 3.1 After aliasing and copying a list, what prints once you change the first element?

It prints [[5], 2, 3, 4] [[5], 2, 3, 4] [1, 2, 3, 4]. L2 = L1 only adds a second name for the same list, so changing L2 changes L1. L3 is a separate shallow copy made earlier, so it keeps the old first element.

**Source:** [Glassdoor: Python backend questions](https://www.glassdoor.co.uk/Interview/python-backend-engineer-interview-questions-SRCH_KO0,23.htm)

### 3.2 Sync vs async, SQL vs NoSQL, what a REST API is

Synchronous code waits for each step; asynchronous code lets other work run while waiting for I/O. SQL means relational tables, joins and ACID transactions; NoSQL trades some of that for flexible schemas and easier horizontal scaling. A REST API exposes resources over HTTP with verbs such as GET, POST, PUT and DELETE, and keeps no client state on the server.

**Source:** [Glassdoor: Python backend developer](https://static-pc.glassdoor.fr/Interview/python-backend-developer-interview-questions-SRCH_KO0,24_IP14.htm)

### 3.3 Multithreading vs multiprocessing vs concurrency (an older report)

Concurrency is handling several tasks in overlapping time. Threads share memory and suit I/O-bound work; in classic CPython the GIL stops them speeding up CPU-bound code. Processes have separate memory and use several cores. Python 3.14 made the free-threaded build officially supported.

**Source:** [Glassdoor: Revolut](https://www.glassdoor.ca/Interview/python-backend-engineer-interview-questions-SRCH_KO0,23.htm)

### 3.4 When asyncio beats threads, and how Django ORM queries scale

Use asyncio for many concurrent I/O tasks with low overhead, threads when a library blocks, and processes for CPU-bound work. For Django ORM scale: avoid N+1 queries with select_related and prefetch_related, add indexes, paginate, and fetch only the fields you need.

**Source:** [Prep guide: GoLinuxCloud](https://www.golinuxcloud.com/python-developer-interview-questions/)

## 4. Angular

### 4.1 Lifecycle hooks, directives and their types, building blocks of a component, closure and hoisting, performance optimisation

Hooks run in this order: ngOnChanges, ngOnInit, ngDoCheck, the content and view hooks, then ngOnDestroy. Directives are components, structural (change the DOM) or attribute (change appearance). A component is a class, a template, styles and metadata. Speed it up with OnPush, track in loops, lazy loading, @defer and signals. A closure is a function that keeps its outer scope; hoisting moves declarations to the top of their scope.

**Source:** [Glassdoor: Genpact](https://static.glassdoor.de/Interview/angular-developer-interview-questions-SRCH_KO0,17_IP127.htm)

### 4.2 Purpose of the @Input and @Output decorators

@Input passes data from parent to child; @Output emits events from child to parent through an EventEmitter. Newer code can use the input() and output() functions instead.

**Source:** [Glassdoor: EY](https://www.glassdoor.ca/Interview/EY-Interview-E2784-RVW98214601.htm)

### 4.3 Directives, lazy loading, decorators, then a scenario: handling a table with 10,000 rows

Lazy loading loads routes or components only when needed, which shrinks the first bundle. For a 10,000-row table: virtual scrolling, server-side paging, sorting and filtering, track by id, OnPush, and a debounced search box.

**Source:** [Glassdoor: Capgemini, Chennai](https://fr.glassdoor.ca/Entretien/Capgemini-Entretien-E3803-RVW76973771.htm)

### 4.4 Signals, OnPush, zoneless and testing for senior rounds

Signals are reactive values that update only what depends on them. OnPush re-checks a component only when its inputs change, an event fires or a signal it reads changes. Zoneless removes Zone.js, so change detection is triggered by signals and events instead.

**Source:** [Prep guide: GreatFrontEnd (Angular 22)](https://www.greatfrontend.com/blog/angular-experienced-interview-questions)

## 5. React

### 5.1 React Router v6 vs v5; navigate vs useNavigate

v6 uses Routes with an element prop instead of Switch with component, supports relative links and replaces useHistory with useNavigate. Navigate is a component that redirects when it renders; useNavigate gives you a function to navigate from event handlers or effects.

**Source:** [Glassdoor: Capgemini](https://www.glassdoor.co.uk/Interview/Capgemini-Interview-E3803-RVW104397810.htm)

### 5.2 Which hooks have you used? Describe a performance optimisation you made

Name hooks you really used: useState, useEffect, useRef, useContext, useMemo, useCallback. For optimisation, give one measured example: React.memo, code splitting with lazy and Suspense, list virtualisation, or removing needless re-renders found with the Profiler.

**Source:** [Glassdoor: Infosys](https://www.glassdoor.ie/Interview/Infosys-Interview-E7927-RVW93545881.htm)

### 5.3 React Fiber, Redux architecture, lifecycle and the types of hooks

Fiber is React’s reconciler, which lets rendering be split into units and paused. Redux keeps one store; actions describe changes and reducers return new state in one direction. Lifecycle means mount, update and unmount, handled with useEffect and its cleanup. Hooks include state, effect, context, ref and memo hooks.

**Source:** [Glassdoor: DynPro, Mumbai](https://www.glassdoor.co.in/Interview/DynPro-Interview-E262389-RVW104943589.htm)

### 5.4 Code an error boundary and a simple to-do; what changed in the latest React?

An error boundary must be a class component using static getDerivedStateFromError and componentDidCatch to show a fallback UI. On recent releases: 19.2 added Activity and useEffectEvent, and React Compiler reached 1.0.

**Source:** [Glassdoor: Capgemini](https://fr.glassdoor.ca/Entretien/Capgemini-Entretien-E3803-RVW82065567.htm)

### 5.5 Flatten an array without built-ins; write a bind polyfill

Flatten: walk the array and recurse into nested arrays, or use an explicit stack, pushing non-array items to the result. A bind polyfill: Function.prototype.myBind = function (ctx, ...a) { const f = this; return (...b) => f.apply(ctx, [...a, ...b]); }

**Source:** [Glassdoor: EY](https://www.glassdoor.com/Interview/EY-Interview-E2784-RVW76957007.htm)

## 6. Android

### 6.1 What is a coroutine and why use it? launch vs async

A coroutine is a lightweight, suspendable unit of work, so async code reads sequentially without blocking a thread. launch starts work and returns a Job (fire and forget); async returns a Deferred whose result you get with await.

**Source:** [Glassdoor: Android questions](https://www.glassdoor.com/Interview/android-software-engineer-interview-questions-SRCH_KO0,25_SDRD.htm)

### 6.2 Scope functions, coroutines, MVVM vs MVI, Compose; then scalable design, repository pattern, Hilt

Scope functions (let, run, with, apply, also) differ in whether the object is this or it and whether they return the object or the lambda result. MVVM exposes state from a ViewModel; MVI keeps one immutable state and handles user intents in one direction. A repository hides data sources (network, database) behind one API, and Hilt supplies dependencies with Android lifecycle scopes.

**Source:** [Glassdoor: senior Android](https://static.glassdoor.es/Interview/senior-android-engineer-interview-questions-SRCH_KO0,23_IP200.htm)

### 6.3 State management and effects in Compose, plus Kotlin collections coding

Hold state in a ViewModel (for example a StateFlow) and hoist it so composables stay stateless; remember and rememberSaveable keep local state. Effects such as LaunchedEffect, DisposableEffect and SideEffect run side work tied to the composition lifecycle.

**Source:** [Glassdoor: HCLTech](https://fr.glassdoor.ca/Entretien/HCLTech-Entretien-E553909-RVW79983901.htm)

### 6.4 Encrypted networking and MITM, detecting memory leaks, a performance bottleneck you fixed

Use TLS with certificate pinning and a network security config to resist man-in-the-middle attacks. Find memory leaks with LeakCanary and avoid holding an Activity in long-lived objects. For bottlenecks, profile with Android Studio and fix the measured cause. Android 17 also enforces memory limits by device RAM.

**Source:** [Glassdoor: senior Android](https://www.glassdoor.ca/Interview/senior-android-developer-interview-questions-SRCH_KO0,24_SDRD.htm)

## 7. AWS

### 7.1 Your agentic-AI project experience and familiarity with Bedrock AgentCore; design a shared cache

Describe your agent’s tools, memory, guardrails and permissions, and know that AgentCore is AWS’s service for running agents. A shared cache: cache-aside with ElastiCache (Redis), TTLs, an eviction policy such as LRU, invalidation on writes, sharding by consistent hashing, replicas for availability, and protection against stampedes.

**Source:** [Glassdoor: AWS, Oct 2026](https://static-pc.glassdoor.fr/Interview/Amazon-Web-Services-Interview-E7470741-RVW99784358.htm)

### 7.2 Map a pipeline to AWS: EC2 load balancing, S3 throughput, DynamoDB metadata; containers vs VMs

A load balancer spreads traffic across EC2 instances. S3 scales by request rate per prefix, so spread keys and use multipart upload for big objects. DynamoDB holds metadata; choose partition keys to avoid hot partitions. Containers share the host kernel and start fast; VMs carry a full guest OS and isolate more strongly.

**Source:** [Glassdoor: AWS, Bangkok](https://static.glassdoor.es/Interview/Amazon-Web-Services-Interview-E7470741-RVW72440783.htm)

### 7.3 Behavioural: an ambiguous situation, going beyond your role

Use the STAR shape: situation, task, action, result, with numbers. Map your stories to Amazon’s leadership principles, such as ownership and bias for action.

**Source:** [Glassdoor: Amazon AWS developer](https://www.glassdoor.co.uk/Interview/Amazon-Interview-E6036-RVW68247852.htm)

### 7.4 How do you find the root cause of a production incident and stop it recurring?

Stabilise first (roll back or mitigate), then collect logs, metrics and a timeline, find the cause with five whys, fix it, add tests and alerts, and write a blameless postmortem.

**Source:** [Glassdoor: Capgemini AWS/DevOps](https://static.glassdoor.de/Interview/Capgemini-Interview-E3803-RVW38456982.htm)

## 8. Linux

### 8.1 Cron jobs and pipes

cron runs jobs on a schedule from a crontab with five time fields (minute, hour, day of month, month, day of week). A pipe (|) feeds one command’s output into the next, for example ps aux | grep java.

**Source:** [Glassdoor: Nokia](https://www.glassdoor.sg/Interview/Nokia-Interview-E3494-RVW104415494.htm)

### 8.2 Linux and internet basics in a phone screen

Be able to explain what happens when you open a URL: DNS lookup, TCP and TLS, then HTTP. Know the tools: ss -tulpn for ports, curl -v for requests, ps and top for processes, journalctl for logs.

**Source:** [Glassdoor: Amazon AWS developer](https://www.glassdoor.sg/Interview/Amazon-Interview-E6036-RVW11485517.htm)

### 8.3 Kubernetes architecture, Docker and Linux-based questions

Kubernetes has a control plane (API server, etcd, scheduler, controllers) and worker nodes (kubelet, container runtime, kube-proxy). Docker isolates processes with Linux namespaces and limits them with cgroups.

**Source:** [Glassdoor: Accenture DevOps](https://static.glassdoor.com.br/Interview/Accenture-Interview-E4138-RVW92047730.htm)

### 8.4 Ten questions for Linux system administrators

Practise the basics sysadmin interviews lean on: permissions (chmod, chown), processes, disk and memory (df -h, free -m), networking and package management.

**Source:** [Linux Foundation](https://www.linuxfoundation.org/blog/10-job-interview-questions-for-linux-system-administrators/)

## 9. Struts

### 9.1 Struts 1 vs Struts 2, what an Ajax call is, GET vs POST, lazy vs eager loading, find duplicate characters in a string

Struts 2 (from WebWork) uses interceptors, POJO actions, OGNL and a value stack; Struts 1 used ActionForm beans and Action classes behind an ActionServlet, and is end of life. An Ajax call is an HTTP request made from the browser without reloading the page. GET reads data with parameters in the URL; POST sends changes in the body. Lazy loading fetches related data on first use; eager loads it up front. Duplicate characters: count them with a HashMap or HashSet in one pass.

**Source:** [Glassdoor: Verisk](https://clear.glassdoor.nl/Interview/Verisk-Java-Developer-Consultant-Interview-Questions-EI_IE140233.0,6_KO7,32.htm)

### 9.2 Basic Core Java, JDBC, Spring and Struts (2017)

JDBC flow: get a Connection, create a PreparedStatement, execute, read the ResultSet and close everything (try-with-resources). Struts 2 request flow: filter, interceptors, action, result, view.

**Source:** [Glassdoor: Vakrangee](https://www.glassdoor.sg/Interview/Interview-question-comprises-of-basic-question-on-Core-java-JDBC-and-frameworks-like-Spring-and-Struts-QTN_2099420.htm)

### 9.3 Can you use more than one struts-config.xml? (an older report)

Struts 1: list several config files, comma separated, in the config init-param of the ActionServlet in web.xml. Struts 2: split struts.xml with include elements.

**Source:** [Glassdoor: Java developer questions](https://clear.glassdoor.nl/Interview/software-engineer-java-interview-questions-SRCH_KO0,22_IP248.htm)

## 10. Data & messaging

### 10.1 Kafka scenarios: what to do when a producer fails, and handling duplicates and retries when consumers fail, with Redis for idempotency

If a producer fails, retry with backoff and idempotence enabled (enable.idempotence and acks=all), keep failed messages in an outbox table or a dead-letter topic, and alert when retries run out. For consumer retries that cause duplicates, make processing idempotent: store a message ID or business key in Redis (SET with NX and a TTL) or in the database, and skip IDs you have already handled.

**Source:** [Glassdoor: Oracle, Mumbai](https://www.glassdoor.co.in/Interview/Oracle-Interview-E1737-RVW97922437.htm)

### 10.2 Redis concepts: data types, caching strategies, clustering, persistence, and optimising for speed and scalability

Know the data types (strings, hashes, lists, sets, sorted sets, streams), caching strategies (cache-aside, write-through, write-behind) with TTLs and eviction such as LRU, persistence (RDB snapshots versus AOF logging), and scaling through replication, Sentinel and Cluster sharding. Speed comes from in-memory data, pipelining, and avoiding big keys and slow commands.

**Source:** [Glassdoor: Redis](https://www.glassdoor.co.in/Interview/Redis-Interview-E928722-RVW10898785.htm)

### 10.3 Isolation levels (read committed, repeatable read, serializable), sharding trade-offs, CQRS and event sourcing

Read committed stops dirty reads; repeatable read also keeps rows stable within a transaction; serializable behaves as if transactions ran one at a time. Sharding spreads data by a key to scale writes but makes cross-shard joins, transactions and rebalancing harder. CQRS separates the write model from read models, often fed by events, which scales reads but adds eventual consistency.

**Source:** [Glassdoor: Java backend questions](https://static.glassdoor.it/Interview/java-backend-engineer-interview-questions-SRCH_KO0,21_IP34.htm)

### 10.4 General questions about REST APIs and message queues

REST: resources, HTTP verbs, status codes, statelessness, and idempotent PUT and DELETE. A message queue decouples producers from consumers, buffers load and enables retries; be ready to compare at-least-once and exactly-once delivery and to explain ordering, dead-letter queues and back-pressure.

**Source:** [Glassdoor: Redis, senior engineer](https://www.glassdoor.co.in/Interview/Redis-Interview-E928722-RVW43676857.htm)

## 11. DevOps & cloud

### 11.1 Design a CI/CD pipeline that deploys to Kubernetes, handle Terraform deployment failures, and roll back a bad deployment safely

Stages: commit, build and unit test, security scan, build and push an image, deploy to a test namespace, run integration tests, then promote with a rolling or canary rollout. Roll back with kubectl rollout undo or by redeploying the last good image tag, guarded by readiness probes and an automatic abort on failed health checks. For Terraform failures: read the plan and the error, check state locks and drift, fix and re-run, and never edit state by hand without a backup.

**Source:** [Glassdoor: DevOps engineer, Oct 2026](https://www.glassdoor.co.uk/Interview/Anonymous-Interview-E5182641-RVW105840598.htm)

### 11.2 How would you troubleshoot a Kubernetes pod stuck in CrashLoopBackOff?

Run kubectl describe pod and kubectl logs --previous to see why the container exits. Typical causes: an application error or bad config, a missing secret or ConfigMap, a failing liveness probe, an out-of-memory kill (OOMKilled) or a wrong command. Fix the cause, then roll out again.

**Source:** [Glassdoor: DevOps engineer, Oct 2026](https://www.glassdoor.co.uk/Interview/Anonymous-Interview-E5182641-RVW105840598.htm)

### 11.3 Describe the contents of a Dockerfile; how does a CI/CD pipeline work?

A Dockerfile lists the base image (FROM), build steps (RUN, COPY), the working directory, the exposed port, environment settings and the start command (CMD or ENTRYPOINT); multi-stage builds keep images small. A CI/CD pipeline automatically builds, tests and deploys every change: CI merges and verifies code, CD releases it to environments.

**Source:** [Glassdoor: Capgemini](https://www.glassdoor.sg/Interview/Capgemini-Interview-E3803-RVW65735259.htm)

### 11.4 Kubernetes architecture, pods, the components involved, and the purpose of a Service

The control plane (API server, etcd, scheduler, controller manager) holds the desired state; worker nodes run the kubelet, a container runtime and kube-proxy. A pod is the smallest deployable unit, one or more containers sharing network and storage. A Service gives pods a stable address and DNS name and load-balances across them.

**Source:** [Glassdoor: IBM](https://www.glassdoor.com.br/Entrevista/IBM-Entrevista-E354-RVW98492135.htm)

## 12. Security watch

### 12.1 What is Spring Security, and how does JWT authentication work?

Spring Security is the framework for authentication and authorisation in Spring apps, built on a chain of filters. With JWT, the client logs in once and receives a signed token; it sends the token on each request, a filter checks the signature and expiry and builds the security context. Keep tokens short-lived, protect the signing secret, and never put sensitive data in the payload.

**Source:** [Glassdoor: backend Java questions](https://static.glassdoor.com.mx/Interview/backend-java-developer-interview-questions-SRCH_KO0,22_IP21.htm)

## 13. Terraform & IaC

### 13.1 Handle Terraform deployment failures

Read the error and the plan, then check for a state lock or drift. Fix the configuration or the real resource and re-run. After a failed apply, resources already created stay in state, so re-apply or import them rather than deleting state. Back up state before any manual change, and use remote state with locking.

**Source:** [Glassdoor: DevOps engineer, Oct 2026](https://www.glassdoor.co.uk/Interview/Anonymous-Interview-E5182641-RVW105840598.htm)

## 14. CI/CD

### 14.1 Set up CI/CD using Azure DevOps and Docker

Create a pipeline that triggers on each push: restore dependencies, build and test, build a Docker image, scan it, push it to a registry, deploy to a test environment and promote to production after approval. Keep secrets in the pipeline secret store, cache dependencies, and keep the pipeline definition in the repository.

**Source:** [Glassdoor: Accenture](https://fr.glassdoor.ca/Entretien/Accenture-Entretien-E4138-RVW68416781.htm)

### 14.2 How does a CI/CD pipeline work?

Continuous integration merges and verifies every change with an automated build and tests. Continuous delivery or deployment then releases the verified build to environments, often with approvals, rollbacks and monitoring.

**Source:** [Glassdoor: Capgemini](https://www.glassdoor.sg/Interview/Capgemini-Interview-E3803-RVW65735259.htm)

## 15. JPA & design

### 15.1 save() vs persist(), get() vs load(), cascade types and the first-level cache

persist() makes a new entity managed and returns nothing; save() is Hibernate-specific and returns the generated identifier. get() hits the database immediately and returns null if the row is missing; load() returns a lazy proxy and throws when you touch it if the row does not exist. Cascade types (PERSIST, MERGE, REMOVE, ALL and others) pass operations from parent to child. The first-level cache is the per-session persistence context, which keeps one instance per row inside a session.

**Source:** [Glassdoor: Java developer questions](https://www.glassdoor.co.in/Interview/java-developer-interview-questions-SRCH_KO0,14_SDRD.htm)

### 15.2 Lazy vs eager loading with a code scenario, and the N+1 query problem

Lazy loading fetches related data on first access; eager loads it with the parent. Eager everywhere causes wasted joins, and lazy access outside a session throws LazyInitializationException. The N+1 problem is one query for the parents plus one per child; fix it with a join fetch, an entity graph, batch fetching or a projection.

**Source:** [Glassdoor: Infosys](https://fr.glassdoor.ca/Entretien/Infosys-Entretien-E7927-RVW88290636.htm)

### 15.3 Features of JPA, and optimising queries to avoid repeated database hits

JPA standardises ORM: entities and mappings, the EntityManager, JPQL, the Criteria API, transactions and caching. To avoid repeated database hits: fix N+1 with fetch joins or entity graphs, use pagination and projections, enable batch fetching, and use the second-level or query cache where data rarely changes.

**Source:** [Glassdoor: Oracle, Mumbai](https://www.glassdoor.co.in/Interview/Oracle-Interview-E1737-RVW97922437.htm)

### 15.4 Design a URL shortener or a notification service

URL shortener: generate a short ID (base62 of a counter or a hash), store the mapping in a database with a cache in front, redirect with 301 or 302, and plan for collisions, expiry and analytics. Notification service: accept events through a queue, fan out to channels (email, SMS, push), retry with backoff and de-duplicate.

**Source:** [Glassdoor: Java developer questions](https://www.glassdoor.co.in/Interview/java-developer-interview-questions-SRCH_KO0,14_SDRD.htm)

### 15.5 Implement a circuit breaker for calls to remote services

Wrap the remote call and count failures. After a threshold in a time window the breaker opens and calls fail fast, or use a fallback, instead of waiting on a broken service. After a timeout it goes half-open and lets a few trial calls through: success closes it, failure opens it again. In Spring this is commonly done with Resilience4j.

**Source:** [Glassdoor: Wise](https://www.glassdoor.com/Interview/backend-java-developer-interview-questions-SRCH_KO0,22_SDRD.htm)

## 16. Java core and OOP (by Claude)

### 16.1 JDK vs JRE vs JVM?

The JVM runs bytecode. The JRE is the JVM plus core libraries. The JDK adds the compiler and tools.

### 16.2 Why is Java called platform independent?

javac produces bytecode that any JVM can run. The JVM itself is platform specific.

### 16.3 == vs equals()?

== compares primitive values or references. equals() compares logical equality when the class overrides it.

### 16.4 What is the equals/hashCode contract?

Equal objects must have equal hash codes. Unequal objects may share one. Break it and HashMap lookups fail.

### 16.5 Abstract class vs interface?

A class extends one abstract class, which can hold state and constructors. It can implement many interfaces, which have no instance state.

### 16.6 Overloading vs overriding?

Overloading: same name, different parameters, chosen at compile time. Overriding: a subclass replaces a method, chosen at run time.

### 16.7 Can static methods be overridden?

No. A subclass static method with the same signature hides it, and the call is resolved by the declared type.

### 16.8 What does final mean on a variable, method and class?

The variable cannot be reassigned, the method cannot be overridden, the class cannot be extended. A final reference can still point to a mutable object.

### 16.9 How do you make a class immutable?

Make it final, fields private and final, no setters, and copy mutable values on the way in and out.

### 16.10 What is a record?

A concise data carrier with a constructor, accessors, equals, hashCode and toString generated. Its fields are final, but referenced objects can be mutable.

### 16.11 What is a sealed class?

A class or interface that lists which types may extend it, so a switch over them can be checked as exhaustive.

### 16.12 Is Java pass by value or by reference?

Always by value. For objects the value copied is the reference, so mutation is visible to the caller but reassignment is not.

## 17. Java collections and streams (by Claude)

### 17.1 ArrayList vs LinkedList?

ArrayList has O(1) index access and amortised O(1) append. LinkedList has O(n) index access and cheap insert at a known node. ArrayList is usually faster.

### 17.2 HashSet vs LinkedHashSet vs TreeSet?

No order; insertion order; sorted order with O(log n) operations.

### 17.3 Fail-fast vs weakly consistent iterators?

ArrayList and HashMap iterators throw ConcurrentModificationException on a best-effort basis. Concurrent collections iterate safely and may or may not show later changes.

### 17.4 Comparable vs Comparator?

Comparable defines the natural order inside the class. Comparator defines other orders outside it.

### 17.5 Why should HashMap keys be immutable?

If a field used in hashCode changes, the entry sits in the wrong bucket and cannot be found.

### 17.6 map() vs flatMap()?

map turns each element into one value. flatMap turns each into a stream and flattens the results.

### 17.7 Intermediate vs terminal operations?

Intermediate ones such as filter are lazy. A terminal one such as collect runs the pipeline.

### 17.8 When should you avoid parallel streams?

With small data, blocking I/O, shared mutable state or order-dependent work. They share the common fork-join pool.

## 18. Java exceptions, concurrency and JVM (by Claude)

### 18.1 Checked vs unchecked exceptions?

Checked ones must be caught or declared. RuntimeException and Error subclasses need neither.

### 18.2 What does try-with-resources do?

Closes AutoCloseable resources in reverse order and keeps close failures as suppressed exceptions.

### 18.3 synchronized vs ReentrantLock?

synchronized releases automatically. ReentrantLock adds tryLock, timeouts, interruptible locking and fairness, and must be unlocked in finally.

### 18.4 What does volatile guarantee?

Visibility and ordering of reads and writes, not atomicity of compound operations such as count++.

### 18.5 What causes deadlock and how do you prevent it?

Threads waiting on each other’s locks in a cycle. Use one lock order, or tryLock with a timeout.

### 18.6 What are virtual threads?

Lightweight JVM-scheduled threads, final since Java 21. They suit blocking I/O and do not speed up CPU-bound work.

### 18.7 Heap vs stack?

The heap holds objects and is shared. Each thread has its own stack of method frames and local variables.

### 18.8 How can Java leak memory?

Objects stay reachable when no longer needed: unbounded caches, static collections, unremoved listeners or ThreadLocals.

### 18.9 What is G1 GC?

A region-based, generational collector that aims to meet a pause-time target by collecting the most garbage-filled regions first.

### 18.10 What is class loading delegation?

A loader asks its parent first, so core classes are not replaced by application copies.

## 19. Java coding questions (by Claude)

### 19.1 Reverse a string without reverse().

Swap from both ends. O(n) time, O(n) space.

```
static String rev(String s){
  char[] c=s.toCharArray();
  for(int i=0,j=c.length-1;i<j;i++,j--){char t=c[i];c[i]=c[j];c[j]=t;}
  return new String(c);
}
```

### 19.2 Find the first non-repeating character.

Count in insertion order. O(n).

```
static Character first(String s){
  var m=new java.util.LinkedHashMap<Character,Integer>();
  for(char c:s.toCharArray()) m.merge(c,1,Integer::sum);
  return m.entrySet().stream().filter(e->e.getValue()==1)
    .map(java.util.Map.Entry::getKey).findFirst().orElse(null);
}
```

### 19.3 Two Sum: indices of two numbers adding to a target.

Remember seen values in a map. O(n).

```
static int[] twoSum(int[] a,int t){
  var seen=new java.util.HashMap<Integer,Integer>();
  for(int i=0;i<a.length;i++){
    Integer j=seen.get(t-a[i]);
    if(j!=null) return new int[]{j,i};
    seen.put(a[i],i);
  }
  return new int[0];
}
```

### 19.4 Check for balanced brackets.

Push the expected closer. O(n).

```
static boolean valid(String s){
  var st=new java.util.ArrayDeque<Character>();
  for(char c:s.toCharArray()){
    if(c=='(') st.push(')');
    else if(c=='[') st.push(']');
    else if(c=='{') st.push('}');
    else if(st.isEmpty()||st.pop()!=c) return false;
  }
  return st.isEmpty();
}
```

### 19.5 Binary search in a sorted array.

Halve the range. O(log n).

```
static int find(int[] a,int x){
  int lo=0,hi=a.length-1;
  while(lo<=hi){
    int mid=(lo+hi)>>>1;
    if(a[mid]<x) lo=mid+1;
    else if(a[mid]>x) hi=mid-1;
    else return mid;
  }
  return -1;
}
```

### 19.6 Reverse a singly linked list.

Redirect each next pointer. O(n) time, O(1) space.

```
static class Node{int v;Node next;}
static Node reverse(Node h){
  Node prev=null;
  while(h!=null){Node n=h.next;h.next=prev;prev=h;h=n;}
  return prev;
}
```

### 19.7 Maximum subarray sum.

Kadane’s algorithm, for a non-empty array. O(n).

```
static int maxSum(int[] a){
  int cur=a[0],best=a[0];
  for(int i=1;i<a.length;i++){
    cur=Math.max(a[i],cur+a[i]);
    best=Math.max(best,cur);
  }
  return best;
}
```

### 19.8 Count word frequency with streams.

Group by word and count. O(n).

```
static java.util.Map<String,Long> freq(String s){
  return java.util.Arrays.stream(s.toLowerCase().split("\\W+"))
    .filter(w->!w.isEmpty())
    .collect(java.util.stream.Collectors.groupingBy(w->w,
      java.util.stream.Collectors.counting()));
}
```

### 19.9 Write a thread-safe lazy singleton.

The holder class is initialised only on first use.

```
static class Config{
  private Config(){}
  private static class Holder{static final Config I=new Config();}
  static Config get(){return Holder.I;}
}
```

### 19.10 Implement an LRU cache.

LinkedHashMap in access order; not thread-safe. O(1) average.

```
static class Lru<K,V> extends java.util.LinkedHashMap<K,V>{
  private final int cap;
  Lru(int cap){super(16,0.75f,true);this.cap=cap;}
  @Override protected boolean removeEldestEntry(java.util.Map.Entry<K,V> e){
    return size()>cap;
  }
}
```

## 20. Docker (practice questions)

### 20.1 What is the difference between a Docker image and a container?

An image is a read-only template made of layers: the application, dependencies, libraries and filesystem instructions. A container is a running instance of an image with its own writable layer, process namespace and network identity. You can run many containers from the same image.

### 20.2 What is a multi-stage Docker build and why use it?

A multi-stage build uses multiple FROM stages in one Dockerfile. Build tools and dependencies compile the application in an early stage, then only the compiled artifact is copied into a smaller runtime image. This reduces image size and removes compilers and build secrets from the final image.

### 20.3 What is the difference between COPY and ADD in a Dockerfile?

COPY copies files or directories from the build context into the image. ADD can also extract local tar archives and fetch remote URLs, which makes its behaviour less predictable. Prefer COPY unless you specifically need archive extraction or a remote source.

### 20.4 How should you persist container data?

Use volumes or bind mounts. Named volumes are managed by Docker and are the usual choice for databases and application data. Bind mounts map a host path into the container, which is useful for development but depends on the host filesystem layout. Never rely on a container's writable layer for durable data.

### 20.5 How do you troubleshoot a container that exits immediately?

Check docker ps -a for the exit code, then run docker logs on the container and docker inspect for the configured command, environment and mounts. Run the image interactively with a shell if needed. Common causes are a bad start command, missing environment variables, a failed health check or permission errors.

## 21. Kubernetes (practice questions)

### 21.1 What is the difference between a Pod, a Deployment and a StatefulSet?

A Pod is the smallest deployable unit and runs one or more containers. A Deployment manages stateless replicated Pods and supports rolling updates and rollbacks. A StatefulSet manages Pods that need stable network identities and persistent storage, such as databases.

### 21.2 Explain the Kubernetes Service types.

ClusterIP exposes a service only inside the cluster and is the default. NodePort opens a port on every node. LoadBalancer asks the cloud provider for an external load balancer. ExternalName maps the service to a DNS name. Ingress or a Gateway is usually used to route HTTP traffic to internal services.

### 21.3 When would you use a ConfigMap versus a Secret?

A ConfigMap stores non-sensitive configuration such as environment variables or config files. A Secret is intended for sensitive values such as passwords and tokens. By default Secrets are only base64-encoded, so enable encryption at rest and restrict access with RBAC.

### 21.4 What is the difference between a liveness probe and a readiness probe?

A liveness probe checks whether the process is healthy; repeated failures restart the container. A readiness probe checks whether the Pod can receive traffic; failures remove it from Service endpoints without restarting it. Startup probes are useful for slow-starting applications.

### 21.5 How do you troubleshoot a Pod stuck in CrashLoopBackOff?

Run kubectl describe pod to check events, restart count and the last state, then kubectl logs --previous to see why the container exited. Check resource limits, probes, configuration mounts and image command. Fix the root cause and let the controller recreate the Pod.

## 22. Kafka (practice questions)

### 22.1 What is a Kafka topic, partition and offset?

A topic is a named stream of events. Each topic is split into partitions, which are ordered append-only logs. Every record in a partition gets a monotonically increasing offset. Partitions are the unit of parallelism and ordering.

### 22.2 How does a Kafka consumer group work?

Consumers in the same group split the partitions of a topic among themselves, so each partition is read by one consumer in the group at a time. When consumers join or leave, the group rebalances and partitions are reassigned. Different groups receive independent copies of the full stream.

### 22.3 What do at-least-once and exactly-once delivery mean in Kafka?

At-least-once means a message can be delivered again after a failure, so consumers must be idempotent. At-most-once may lose a message if the consumer fails before committing. Exactly-once processing requires idempotent producers, transactions and careful consumer offset handling, and is not free.

### 22.4 How do message keys affect ordering in Kafka?

Messages with the same key go to the same partition, so their order is preserved within that partition. Messages with different keys can arrive in different orders across partitions. Choose keys that match the ordering requirement and avoid hot keys that overload one partition.

### 22.5 How do you handle a poison message?

Detect repeated processing failures and stop retrying indefinitely. Send the failed record to a dead-letter topic with error context, alert, and allow replay after a fix. If ordering matters, pause the partition or handle the failure explicitly so later messages are not silently skipped.

## 23. Redis (practice questions)

### 23.1 What data structures does Redis provide?

Beyond strings, Redis has hashes, lists, sets, sorted sets, streams, bitmaps, hyperloglogs and geospatial indexes. Choosing the right structure matters: sorted sets support ranking, hashes model objects, and streams support append-only event consumption.

### 23.2 Compare cache-aside, write-through and write-behind caching.

Cache-aside reads from the cache first and loads from the database on a miss. Write-through updates the cache and database together. Write-behind writes to the cache first and flushes to the database asynchronously, which is faster but risks data loss if the cache fails before flushing.

### 23.3 What is the difference between Redis RDB and AOF persistence?

RDB writes periodic point-in-time snapshots and is compact but can lose recent writes. AOF logs write commands and can be configured to fsync more often, reducing data loss at the cost of larger files and slower replay. Many production setups use both.

### 23.4 How does Redis eviction work when maxmemory is reached?

When maxmemory is reached, Redis applies the configured maxmemory-policy. Options include noeviction, allkeys-lru, allkeys-lfu, volatile-lru and volatile-ttl. Choose a policy based on whether all keys are cache entries or some keys must never be evicted.

### 23.5 What is a cache stampede and how can you prevent it?

A stampede happens when a popular key expires and many requests rebuild it from the database at once. Prevent it with request coalescing or a lock, early refresh, stale-while-revalidate or slightly jittered TTLs. Also watch for hot keys and use replication or sharding when needed.

## 24. SQL databases (MySQL & PostgreSQL) (practice questions)

### 24.1 Explain inner join versus left join.

An inner join returns only rows that match in both tables. A left join returns every row from the left table and fills columns from the right table with NULL when there is no match. Filtering the right table in the WHERE clause can accidentally turn a left join into an inner join; put that condition in the ON clause when appropriate.

### 24.2 How do database indexes speed up queries, and when can they hurt?

Indexes trade extra storage and slower writes for faster lookups, joins and sorting. They help selective filters and ordered range scans. They hurt when tables have heavy writes, when indexes are unused or duplicated, or when low-selectivity predicates make a table scan cheaper.

### 24.3 What are transaction isolation levels?

Read uncommitted allows dirty reads. Read committed prevents dirty reads but permits non-repeatable reads and phantoms. Repeatable read keeps rows stable within a transaction. Serializable gives the strongest guarantee, as if transactions ran one after another, usually at the cost of more blocking or retries.

### 24.4 What is the N+1 query problem and how do you fix it?

It happens when code loads N parent rows and then runs one extra query for each parent's children. Fix it with joins or fetch joins, eager loading where appropriate, batch loading with an IN clause, or projections that fetch only needed columns. Measure queries rather than guessing.

### 24.5 What are key differences between MySQL and PostgreSQL?

PostgreSQL is known for rich SQL features, extensibility, JSONB, arrays and strong standards compliance. MySQL is widely used in web stacks and has a simpler replication ecosystem, though both support transactions, replication and JSON. Choose based on team experience, required features, operational constraints and workload.

## 25. MongoDB (practice questions)

### 25.1 When would you choose MongoDB over a relational database?

MongoDB fits document-oriented data, evolving schemas, rapid iteration and workloads that read or write an aggregate document together. Relational databases are usually better for complex joins, strong multi-table constraints and mature reporting. The choice should follow access patterns, not hype.

### 25.2 What is the difference between embedding and referencing documents?

Embedding stores related data inside one document, giving fast single-document reads but risking large documents and duplication. Referencing stores IDs and joins on read, which reduces duplication and supports independent updates. Embed when data is read together and bounded; reference when it grows independently or is shared.

### 25.3 How do compound indexes work in MongoDB?

A compound index orders documents by multiple fields in a defined order. The prefix of the index can be used for queries, and the order should match equality filters, sort fields and range conditions carefully. Use explain to confirm the query uses the index and examine the examined-to-returned ratio.

### 25.4 What is the difference between a replica set and sharding?

A replica set copies data across nodes for high availability and read scaling, with one primary accepting writes. Sharding splits data across shards by a shard key to scale writes and storage horizontally. Sharding adds routing and rebalancing complexity, so start with a replica set unless data size or write load requires sharding.

### 25.5 What is the MongoDB aggregation pipeline?

It is a sequence of stages that transform documents, such as match, project, group, sort, unwind and lookup. Each stage feeds the next, similar to a data-processing pipeline. Put selective match stages early and use explain to check index usage and memory limits.

## 26. Jenkins & pipelines (practice questions)

### 26.1 What is the difference between a declarative and a scripted Jenkins pipeline?

Declarative pipelines use a structured pipeline block with stages, steps and post conditions, which is easier to read and validate. Scripted pipelines use full Groovy and are more flexible but can become harder to maintain. Prefer declarative unless you need advanced Groovy logic.

### 26.2 What are Jenkins shared libraries and when should you use them?

Shared libraries store reusable pipeline code in a separate repository, organised into vars, src and resources. Use them to standardise build, test, security and deployment steps across many projects. Keep them versioned and tested so a library change does not silently break every pipeline.

### 26.3 How do Jenkins agents and labels work?

The controller schedules builds and manages configuration; agents execute builds. Labels tag agents by capability, such as docker, linux or high-memory, and pipeline stages request a label. This lets you scale execution and route jobs to the right environment without hardcoding a node.

### 26.4 How should Jenkins handle credentials?

Store secrets in Jenkins Credentials or an external secret manager and bind them only to the steps that need them. Avoid echoing secrets, committing them to repositories or passing them on command lines. Use scoped credentials and least-privilege service accounts.

### 26.5 How do you debug an intermittently failing pipeline?

Capture the full console log, timestamps and artifacts from the failing stage. Check flaky tests, external service dependencies, agent resource limits, race conditions and non-deterministic build steps. Re-run with extra diagnostics, make retries explicit and fix the root cause rather than blindly retrying.

## 27. Azure & GCP (practice questions)

### 27.1 What is the Azure resource hierarchy?

Management groups sit above subscriptions, subscriptions contain resource groups, and resource groups contain resources. This hierarchy controls billing, access and policy inheritance. Pick subscription and resource-group boundaries around ownership, cost and environment.

### 27.2 When would you use Azure App Service, AKS or Azure Functions?

App Service is a managed platform for web apps and APIs with minimal container orchestration. AKS gives Kubernetes control when you need container orchestration and portability. Functions fits event-driven, short-lived workloads with consumption or premium scaling.

### 27.3 What is the GCP resource hierarchy?

Organization is the top level, followed by folders, projects and resources. Billing and IAM policies inherit down the hierarchy. Projects are the main boundary for APIs, quotas, billing and resource ownership.

### 27.4 Compare GCP Compute Engine, Cloud Run and GKE.

Compute Engine gives full VMs and maximum control. Cloud Run runs stateless containers with automatic scaling and minimal operations. GKE is managed Kubernetes for complex container workloads that need orchestration, custom networking or multi-service scheduling.

### 27.5 How do you manage credentials for cloud workloads securely?

Prefer managed identities or workload identity federation over long-lived keys. Grant least-privilege roles to the identity, rotate secrets when they are unavoidable, and keep secrets in a managed vault. Do not hardcode credentials in source, images or CI logs.

## 28. GitHub Actions & AI coding tools (practice questions)

### 28.1 What is the difference between a workflow, a job and a step in GitHub Actions?

A workflow is a YAML file triggered by events. A workflow contains jobs, which run on runners by default in parallel unless dependencies are declared. Each job contains steps, which run shell commands or reusable actions sequentially.

### 28.2 How do caching and artifacts differ in GitHub Actions?

Caches speed up repeated dependency or build downloads and are keyed by file hashes; they are not meant as durable outputs. Artifacts store build outputs, logs or test reports that other jobs or people can download, and they have a retention period.

### 28.3 How should you secure GitHub Actions workflows?

Use least-privilege permissions, pin third-party actions to commit SHAs, avoid pull_request_target with untrusted code, and never expose secrets to forked pull requests unnecessarily. Use environments and required reviewers for production deployments.

### 28.4 How can AI coding assistants help, and what risks do they introduce?

They speed up boilerplate, tests, explanations and refactoring, but they can produce insecure code, hallucinate APIs or leak sensitive prompts. Treat suggestions as untrusted drafts: review, test, run security scanning and never paste secrets into a tool you do not control.

### 28.5 What is prompt injection and how do you reduce it in an AI feature?

Prompt injection is when untrusted input, such as a web page or document, contains instructions that override the developer's prompt. Reduce risk by treating external content as data, using tool permissions and allow-lists, separating instructions from content, validating outputs and requiring human approval for risky actions.

## 29. LLM & RAG basics (practice questions)

### 29.1 What is a token and why does context length matter?

A token is a small chunk of text that the model reads or generates, often part of a word. Context length limits how many tokens fit in the prompt and response together. Exceeding it forces truncation or summarisation, and longer prompts cost more and can reduce focus on key details.

### 29.2 What are embeddings and how are they used?

Embeddings map text to vectors so semantically similar content is close in vector space. They power semantic search, clustering, recommendations and retrieval-augmented generation. Quality depends on the embedding model, chunking strategy and distance metric.

### 29.3 How does retrieval-augmented generation work?

RAG retrieves relevant documents from a search index, adds them to the prompt as context, and asks the model to answer using that context. Typical stages are ingestion, chunking, embedding, retrieval, reranking, prompting and evaluation. Common failures are bad chunking, stale or missing sources and poor retrieval.

### 29.4 How do you reduce hallucinations in an LLM application?

Ground answers in retrieved sources, ask for citations, constrain the output format and tell the model to say when evidence is missing. Evaluate on real questions, log retrieved context, and add validation or human review for high-impact answers.

### 29.5 When should you use prompt engineering, RAG or fine-tuning?

Prompt engineering is cheapest for changing tone, format and instructions. RAG adds fresh or private knowledge without retraining. Fine-tuning is useful for consistent style or task behaviour when enough high-quality examples exist, but it is not a reliable way to add frequently changing facts.

## 30. Big O & complexity (practice questions)

### 30.1 What does O(n log n) mean, and why is it common for comparison sorting?

Big O(n log n) means the running time grows in proportion to n multiplied by log n. Divide-and-conquer sorts split the input into two halves, doing O(n) work per level and creating log n levels, which gives O(n log n). Comparison sorting has an O(n log n) lower bound in the worst case, and algorithms such as merge sort, heap sort and TimSort achieve it.

### 30.2 What is the difference between worst-case, average-case and amortized complexity?

Worst case is the maximum cost over all inputs of size n. Average case is the expected cost under an assumed input distribution, such as quicksort's O(n log n) average time. Amortized complexity averages the cost over a sequence of operations: ArrayList.add at the end is amortized O(1) even though an occasional resize costs O(n). State which case you mean instead of giving only one number.

### 30.3 How do you analyze nested loops when the inner loop depends on the outer index?

When bounds are independent, multiply the iterations. When the inner bound depends on the outer index, sum the work: for i from 0 to n-1, an inner loop running i times performs n(n-1)/2 iterations, which simplifies to O(n^2). Halving or doubling a loop variable takes O(log n) iterations. Name each input size separately for O(n + m) or O(n * m).

### 30.4 What are the time and space costs of common Java List implementations?

ArrayList supports O(1) get and set, amortized O(1) add at the end, O(n) insert or remove in the middle, and O(n) contains. LinkedList is O(1) at the ends or at a known node, but get(index) and contains are O(n) because it must walk nodes, and each node adds object overhead. ArrayDeque gives O(1) add and remove at both ends. Prefer ArrayList for indexed access and ArrayDeque for queues and stacks.

### 30.5 Why is HashMap lookup usually O(1) but not guaranteed?

HashMap computes a hash, finds a bucket and compares keys with equals. With a good hash distribution and a reasonable load factor, average lookup, insert and remove are O(1). If many keys collide, a bucket becomes a linked list and worst-case lookup is O(n); since Java 8 a treeified bin can improve that to O(log n) when keys are comparable. Mutating fields used in hashCode or equals also breaks lookups. Iteration costs O(capacity + size).

### 30.6 How do recursion, memoization and dynamic programming change complexity?

Naive Fibonacci recursion solves the same subproblem repeatedly and takes O(2^n) time. Memoization stores each result once, reducing it to O(n) time and O(n) space, including the O(n) recursion stack. Bottom-up dynamic programming can also take O(n) time, and Fibonacci needs only O(1) space. Backtracking that generates all subsets is O(2^n) outputs, and graph DFS or BFS is O(V + E).

## 31. Resilience4j (practice questions)

### 31.1 What problems does Resilience4j solve, and what are its core modules?

Resilience4j is a fault-tolerance library that wraps calls with decorators so a failing or slow dependency does not cascade into the rest of the system. Its core modules are CircuitBreaker, Retry, RateLimiter, TimeLimiter, Bulkhead and Cache. It supports functional decorators such as Decorators.ofSupplier and Spring Boot annotations, and Resilience4j 2.x requires Java 17 or newer.

### 31.2 Explain the CircuitBreaker state machine.

In CLOSED state calls pass through and outcomes are recorded in a count-based or time-based sliding window. When the failure or slow-call rate reaches its threshold after a minimum number of calls, the breaker moves to OPEN and rejects calls with CallNotPermittedException. After waitDurationInOpenState it moves to HALF_OPEN and permits a configured number of trial calls. Successes return it to CLOSED; failures reopen it. Special states METRICS_ONLY, DISABLED and FORCED_OPEN exist for operations and testing.

### 31.3 How do Retry, exponential backoff and jitter work together?

maxAttempts includes the initial call, so maxAttempts 3 means one initial attempt plus two retries. Exponential backoff increases the wait between attempts, and jitter randomizes delays so many clients do not retry in sync. In Resilience4j use IntervalFunction.ofExponentialRandomBackoff. Retry only transient failures and only idempotent operations or those protected by an idempotency key; ignore validation and business exceptions. In Spring the default aspect order puts Retry outside CircuitBreaker, so retries still see CallNotPermittedException once the breaker opens.

### 31.4 What is the difference between Bulkhead, RateLimiter and TimeLimiter?

A Bulkhead limits concurrent calls: the semaphore version blocks or rejects when maxConcurrentCalls is reached, while ThreadPoolBulkhead uses a bounded queue and fixed thread pool. RateLimiter caps calls per time period using limitForPeriod and limitRefreshPeriod and is per application instance, not distributed. TimeLimiter caps how long an asynchronous Future or CompletionStage may run and can cancel it, but cancellation may not stop blocking I/O, so HTTP timeouts are still needed.

### 31.5 How do fallback methods work in Spring Boot, and what are common mistakes?

A fallbackMethod names another method in the same class with the same parameters plus one extra exception parameter and a compatible return type. Resilience4j chooses the closest matching exception overload. Common mistakes include calling the annotated method from another method in the same bean, which bypasses Spring AOP, making methods private or final, returning an incompatible type, or doing expensive failing work inside the fallback. Fallbacks run independently of circuit state and should return a safe degraded response.

### 31.6 How do you observe and tune Resilience4j in production?

The Spring Boot starter publishes metrics to Micrometer and exposes them through Actuator, including call outcomes, failure rate, buffered calls and breaker state per instance. Configure timeouts, sliding window size, minimumNumberOfCalls, failure thresholds, waitDurationInOpenState and bulkhead limits from measured capacity and load tests rather than guesses. Health indicators are disabled by default because an OPEN breaker maps to DOWN, so enable them only if that matches your health policy. Alert on open breakers, fallback use and high latency.

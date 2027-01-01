window.DATA = window.DATA || {};

(function () {
  const topic = (title, notes, code) => ({ title, notes, code });
  const guide = (root, groups) => ({
    name: `${root} Guide`,
    kind: "guide",
    sectionFor: root,
    sectionTitle: `${root} Guide`,
    itemLabel: "topics",
    releases: groups.map((group, index) => ({
      version: group.title,
      versionOrder: index + 1,
      date: "unknown",
      releaseMonth: `${group.changes.length} topics`,
      changes: group.changes,
      sources: group.sources
    }))
  });
  const register = (key, root, version, overview, projectUrl, groups) => {
    DATA[key] = {
      name: root,
      releases: [{
        version,
        versionOrder: 1,
        date: "unknown",
        releaseMonth: "unknown",
        lts: false,
        changes: [{
          title: "Project overview",
          notes: overview,
          code: "",
          type: "overview"
        }],
        sources: [projectUrl]
      }]
    };
    DATA[`${key}Guide`] = guide(root, groups);
  };

  register(
    "springsecurity",
    "Spring Security",
    "7.2.1",
    "The Spring project catalog identifies 7.2.1 as the current project version. Spring Security provides authentication, authorization, and protection against common web attacks.",
    "https://spring.io/projects/spring-security",
    [
      {
        title: "Web security and authorization",
        changes: [
          topic("Define a SecurityFilterChain", "Declare HTTP security as a bean. Keep CSRF enabled for browser sessions unless the application has a deliberate stateless design with an appropriate alternative.", `@Bean
SecurityFilterChain web(HttpSecurity http) throws Exception {
    return http
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/health").permitAll()
            .requestMatchers("/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .formLogin(Customizer.withDefaults())
        .build();
}`),
          topic("Order request authorization rules", "Put narrow matchers before broad rules, then explicitly secure the remaining requests. Prefer authorities that describe capabilities over scattered role checks.", `http.authorizeHttpRequests(auth -> auth
    .requestMatchers("/admin/**").hasAuthority("admin:manage")
    .requestMatchers(HttpMethod.GET, "/api/books/**").hasAuthority("books:read")
    .anyRequest().authenticated());`),
          topic("Keep CSRF protection for browser sessions", "CSRF protection is enabled by default for unsafe methods. Include the token in browser form or JavaScript requests; do not disable it merely to make a failing request pass.", `// Include the CSRF token in a server-rendered form.
<input type="hidden" name="_csrf" value="..." />`),
          topic("Limit CORS to trusted origins", "CORS controls which browser origins may call the application; it is not an authorization mechanism. Allow only known origins, methods, and headers.", `@Bean
CorsConfigurationSource corsConfigurationSource() {
    var config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("https://app.example.com"));
    config.setAllowedMethods(List.of("GET", "POST"));
    config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
    var source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/api/**", config);
    return source;
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-security/reference/servlet/architecture.html",
          "https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html",
          "https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html",
          "https://docs.spring.io/spring-security/reference/servlet/integrations/cors.html"
        ]
      },
      {
        title: "Authentication and application policy",
        changes: [
          topic("Encode passwords before storage", "Use Spring Security's delegating encoder so stored values include an algorithm identifier and can be upgraded. Never store plaintext or reversible passwords.", `@Bean
PasswordEncoder passwordEncoder() {
    return PasswordEncoderFactories.createDelegatingPasswordEncoder();
}`),
          topic("Load users from an application service", "Implement UserDetailsService to connect authentication to the application's identity store. Return encoded credentials and only the authorities needed by that user.", `@Service
class AccountDetailsService implements UserDetailsService {
    private final AccountRepository accounts;

    AccountDetailsService(AccountRepository accounts) {
        this.accounts = accounts;
    }

    public UserDetails loadUserByUsername(String username) {
        return accounts.findByUsername(username)
            .map(account -> User.withUsername(account.username())
                .password(account.passwordHash())
                .authorities(account.authorities())
                .build())
            .orElseThrow(() -> new UsernameNotFoundException(username));
    }
}`),
          topic("Protect service methods", "Enable method security for authorization at service boundaries. Use it in addition to request authorization when methods can be called through multiple entry points.", `@Configuration
@EnableMethodSecurity
class MethodSecurityConfig {}

@PreAuthorize("hasAuthority('invoice:read')")
Invoice findInvoice(UUID id) {
    return invoices.getReferenceById(id);
}`),
          topic("Use login without weakening authorization", "Form login establishes an authenticated session; request rules still decide which paths that identity may access. Configure a deliberate login and logout experience for browser applications.", `http.formLogin(form -> form
    .loginPage("/login")
    .permitAll());

http.logout(logout -> logout
    .logoutUrl("/logout")
    .invalidateHttpSession(true));`),
        ],
        sources: [
          "https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/index.html",
          "https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/user-details-service.html",
          "https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html",
          "https://docs.spring.io/spring-security/reference/servlet/authentication/index.html"
        ]
      },
      {
        title: "OAuth2, resource servers, and testing",
        changes: [
          topic("Validate bearer JWTs as a resource server", "Configure an issuer so Spring Security validates token signatures and standard claims. Map scopes to authorities deliberately and keep the issuer URL in deployment configuration.", `spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://identity.example.com/issuer`),
          topic("Add OAuth2 login with an external provider", "OAuth2 Login handles the authorization-code flow for a client application. Register redirect URIs with the identity provider and keep client secrets outside source control.", `spring:
  security:
    oauth2:
      client:
        registration:
          company:
            client-id: \${OAUTH_CLIENT_ID}
            client-secret: \${OAUTH_CLIENT_SECRET}
            scope: openid,profile`),
          topic("Test an authenticated MVC request", "Spring Security's MockMvc request post-processors supply a test identity without weakening production configuration. Assert both authorization and the response.", `mvc.perform(get("/admin/reports")
        .with(user("sam").roles("ADMIN")))
    .andExpect(status().isOk());`),
          topic("Secure a reactive application", "WebFlux uses a reactive security filter chain rather than the Servlet SecurityFilterChain. Choose one web stack and use its matching security configuration.", `@Bean
SecurityWebFilterChain api(ServerHttpSecurity http) {
    return http
        .authorizeExchange(exchanges -> exchanges
            .pathMatchers("/health").permitAll()
            .anyExchange().authenticated())
        .oauth2ResourceServer(oauth -> oauth.jwt(withDefaults()))
        .build();
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html",
          "https://docs.spring.io/spring-security/reference/servlet/oauth2/login/index.html",
          "https://docs.spring.io/spring-security/reference/servlet/test/mockmvc/index.html",
          "https://docs.spring.io/spring-security/reference/reactive/index.html"
        ]
      }
    ]
  );

  register(
    "springbatch",
    "Spring Batch",
    "6.1.1",
    "The Spring project catalog identifies 6.1.1 as the current project version. Spring Batch provides restartable, transaction-aware jobs for processing large volumes of data.",
    "https://spring.io/projects/spring-batch",
    [
      {
        title: "Jobs, steps, and chunk processing",
        changes: [
          topic("Compose a job from steps", "A Job groups ordered Steps and is built with the application's JobRepository. Keep each step focused on one meaningful unit of work.", `@Bean
Job importJob(JobRepository repository, Step importStep) {
    return new JobBuilder("importJob", repository)
        .start(importStep)
        .build();
}`),
          topic("Process a chunk transactionally", "Chunk processing reads items, optionally transforms them, and writes a chunk inside a transaction. The commit interval controls the size of each transaction.", `@Bean
Step importStep(JobRepository repository,
                PlatformTransactionManager transactionManager,
                ItemReader<Invoice> reader,
                ItemProcessor<Invoice, Invoice> processor,
                ItemWriter<Invoice> writer) {
    return new StepBuilder("importInvoices", repository)
        .<Invoice, Invoice>chunk(100, transactionManager)
        .reader(reader)
        .processor(processor)
        .writer(writer)
        .build();
}`),
          topic("Filter items in an ItemProcessor", "An ItemProcessor may transform an item or return null to filter it from the output. Keep processing deterministic where possible so a restarted job behaves consistently.", `@Bean
ItemProcessor<Invoice, Invoice> validInvoices() {
    return invoice -> invoice.total().signum() > 0
        ? invoice.withNormalizedCustomer()
        : null;
}`),
          topic("Use a tasklet for one bounded operation", "Tasklets suit short operations such as moving a file or updating a control record. Use chunk processing when the job processes many independent records.", `@Bean
Step archiveStep(JobRepository repository,
                 PlatformTransactionManager transactionManager) {
    return new StepBuilder("archive", repository)
        .tasklet((contribution, context) -> {
            archiveService.moveCompletedFiles();
            return RepeatStatus.FINISHED;
        }, transactionManager)
        .build();
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-batch/reference/job.html",
          "https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing.html",
          "https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/processor.html",
          "https://docs.spring.io/spring-batch/reference/step/tasklet.html"
        ]
      },
      {
        title: "Reliability, restart, and scale",
        changes: [
          topic("Retry transient failures and skip bad records", "Use bounded retries for transient failures and a skip limit for known record-level errors. Avoid skipping infrastructure or data-integrity failures that should stop the job.", `new StepBuilder("import", repository)
    .<Invoice, Invoice>chunk(100, transactionManager)
    .reader(reader)
    .writer(writer)
    .faultTolerant()
    .retry(TransientDataAccessException.class)
    .retryLimit(3)
    .skip(FlatFileParseException.class)
    .skipLimit(10)
    .build();`),
          topic("Design for restartability", "The JobRepository stores execution metadata used to determine whether a job can restart. Make external writes idempotent or checkpoint them so a retry does not duplicate side effects.", `@Bean
Job importJob(JobRepository repository, Step importStep) {
    return new JobBuilder("importJob", repository)
        .start(importStep)
        .build(); // Restartable by default when job metadata is available.
}`),
          topic("Pass identifying job parameters", "Job parameters identify a job instance and supply immutable inputs such as a business date or source file. Use a unique identifying parameter only when a new run should create a new instance.", `JobParameters parameters = new JobParametersBuilder()
    .addString("inputFile", inputPath, true)
    .addLocalDate("businessDate", businessDate, true)
    .toJobParameters();`),
          topic("Partition independent work", "Partitioning divides a step into worker executions with separate execution contexts. Choose stable, non-overlapping ranges and size the worker pool to match the database and downstream capacity.", `@Bean
Step partitionedStep(JobRepository repository,
                     Step workerStep,
                     Partitioner customerPartitioner) {
    return new StepBuilder("partitioned", repository)
        .partitioner("worker", customerPartitioner)
        .step(workerStep)
        .gridSize(4)
        .taskExecutor(batchTaskExecutor())
        .build();
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/configuring-skip.html",
          "https://docs.spring.io/spring-batch/reference/job/configuring-repository.html",
          "https://docs.spring.io/spring-batch/reference/job/advanced-meta-data.html",
          "https://docs.spring.io/spring-batch/reference/scalability.html"
        ]
      },
      {
        title: "Job flow, operations, and tests",
        changes: [
          topic("Branch based on a step outcome", "Use a JobExecutionDecider when the next step depends on a business condition. Keep the decision explicit and record enough execution context to diagnose the branch.", `Job job = new JobBuilder("settlement", repository)
    .start(loadStep)
    .next(decider)
        .on("READY").to(settleStep)
    .from(decider)
        .on("WAIT").to(retryLaterStep)
    .end()
    .build();`),
          topic("Observe execution with a listener", "Listeners provide hooks for job or step lifecycle events. Use them for metrics and diagnostics, not as a hidden place for core business writes.", `@Component
class ImportListener implements JobExecutionListener {
    @Override
    public void afterJob(JobExecution execution) {
        metrics.recordJobStatus(execution.getStatus());
    }
}`),
          topic("Test a job with Spring Batch test utilities", "JobLauncherTestUtils launches a job in an integration test. Provide test data and assert persisted results as well as the exit status.", `@SpringBatchTest
@SpringBootTest
class ImportJobTests {
    @Autowired JobLauncherTestUtils jobs;

    @Test
    void importsValidInvoices() throws Exception {
        var execution = jobs.launchJob(testParameters());
        assertThat(execution.getExitStatus()).isEqualTo(ExitStatus.COMPLETED);
    }
}`),
          topic("Keep external effects idempotent", "A restarted job may revisit a record after a failure. Use a stable business key or an idempotency table so reruns do not send duplicate payments or notifications.", `if (processedKeys.insertIfAbsent(invoice.id())) {
    paymentGateway.submit(invoice);
} else {
    log.info("Invoice already submitted: {}", invoice.id());
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-batch/reference/step/controlling-flow.html",
          "https://docs.spring.io/spring-batch/reference/step/chunk-oriented-processing/intercepting-execution.html",
          "https://docs.spring.io/spring-batch/reference/testing.html",
          "https://docs.spring.io/spring-batch/reference/domain.html"
        ]
      }
    ]
  );

  register(
    "springdata",
    "Spring Data",
    "2026.1.1",
    "The Spring project catalog identifies 2026.1.1 as the current release train. Spring Data provides consistent repository and mapping abstractions while preserving store-specific capabilities.",
    "https://spring.io/projects/spring-data",
    [
      {
        title: "Repositories and query methods",
        changes: [
          topic("Start with a typed repository", "Choose a store-specific repository such as JpaRepository or MongoRepository when you need that store's operations; use the common repository abstractions for shared CRUD behavior.", `interface BookRepository extends ListCrudRepository<Book, UUID> {
}`),
          topic("Derive a query from a method name", "Spring Data can derive simple queries from repository method names. Keep the method readable and use an explicit query when the predicate becomes hard to understand.", `interface BookRepository extends Repository<Book, UUID> {
    List<Book> findByStatusAndPublishedAtBeforeOrderByPublishedAtDesc(
        BookStatus status, Instant cutoff);
}`),
          topic("Page large result sets", "Return a Page when the caller needs a total count, or a Slice when it only needs to know whether another page exists. Set a reasonable maximum page size at the API boundary.", `Page<Book> findByStatus(
    BookStatus status,
    Pageable pageable);

Page<Book> page = books.findByStatus(
    BookStatus.PUBLISHED, PageRequest.of(0, 25));`),
          topic("Return a projection for read models", "Projections fetch only the fields needed by a read path and can avoid exposing persistence entities as API contracts.", `interface BookSummary {
    UUID getId();
    String getTitle();
}

List<BookSummary> findByAuthorId(UUID authorId);`),
        ],
        sources: [
          "https://docs.spring.io/spring-data/commons/reference/repositories/core-concepts.html",
          "https://docs.spring.io/spring-data/commons/reference/repositories/query-methods-details.html",
          "https://docs.spring.io/spring-data/commons/reference/repositories/query-methods-details.html#repositories.special-parameters",
          "https://docs.spring.io/spring-data/commons/reference/repositories/projections.html"
        ]
      },
      {
        title: "Custom queries and persistence patterns",
        changes: [
          topic("Declare a store-specific query", "Use @Query for a query that is clearer or more efficient than a derived method. Bind parameters instead of concatenating user input.", `interface BookRepository extends JpaRepository<Book, UUID> {
    @Query("select b from Book b where b.status = :status")
    List<Book> findVisible(@Param("status") BookStatus status);
}`),
          topic("Add a custom repository fragment", "Use a repository fragment for behavior that does not fit a derived method. Keep the fragment interface and implementation focused on a persistence concern.", `interface BookSearch {
    List<Book> search(BookFilter filter);
}

interface BookRepository extends JpaRepository<Book, UUID>, BookSearch {}`),
          topic("Track created and modified metadata", "Spring Data auditing fills annotated fields when entities are persisted. Enable auditing and provide an auditor-aware component when the current actor should be recorded.", `@Entity
@EntityListeners(AuditingEntityListener.class)
class Book {
    @CreatedDate Instant createdAt;
    @LastModifiedDate Instant updatedAt;
}

@Configuration
@EnableJpaAuditing
class PersistenceConfig {}`),
          topic("Use optimistic locking", "A version property detects concurrent updates and prevents silently overwriting newer data. Handle optimistic-lock exceptions at the application boundary.", `@Entity
class InventoryItem {
    @Id UUID id;
    @Version long version;
    int available;
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html",
          "https://docs.spring.io/spring-data/commons/reference/repositories/custom-implementations.html",
          "https://docs.spring.io/spring-data/jpa/reference/auditing.html",
          "https://docs.spring.io/spring-data/jpa/reference/jpa/locking.html"
        ]
      },
      {
        title: "Choose and test a data module",
        changes: [
          topic("Use a MongoDB repository for documents", "A Spring Data MongoDB repository maps domain objects to documents. Keep document identifiers and indexes explicit for the access patterns the application needs.", `interface EventRepository extends MongoRepository<Event, String> {
    List<Event> findByTenantIdAndOccurredAtAfter(
        String tenantId, Instant after);
}`),
          topic("Use reactive repositories with R2DBC", "Reactive repositories return publishers and avoid blocking database calls in a reactive request path. Do not call block() on an event-loop thread.", `interface ReactiveBookRepository
        extends ReactiveCrudRepository<Book, UUID> {
    Flux<Book> findByStatus(BookStatus status);
}`),
          topic("Put a use-case transaction at the service boundary", "Repository methods have store-specific transaction defaults. Use a service-level transaction when several persistence operations must commit or roll back together.", `@Service
class CatalogService {
    private final BookRepository books;
    private final AuditRepository audit;

    @Transactional
    void publish(UUID id) {
        books.markPublished(id);
        audit.recordPublished(id);
    }
}`),
          topic("Test JPA mappings with a focused slice", "A @DataJpaTest loads JPA components and a test database configuration without starting the entire application. Assert both repository behavior and database constraints.", `@DataJpaTest
class BookRepositoryTests {
    @Autowired BookRepository books;

    @Test
    void findsByStatus() {
        books.save(Book.draft("Guide"));
        assertThat(books.findByStatus(DRAFT)).hasSize(1);
    }
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-data/mongodb/reference/mongodb/repositories/repositories.html",
          "https://docs.spring.io/spring-data/relational/reference/r2dbc/repositories.html",
          "https://docs.spring.io/spring-data/jpa/reference/jpa/transactions.html",
          "https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.autoconfigured-jpa-test"
        ]
      }
    ]
  );

  register(
    "springintegration",
    "Spring Integration",
    "7.2.1",
    "The Spring project catalog identifies 7.2.1 as the current project version. Spring Integration implements Enterprise Integration Patterns with message channels, flows, and adapters.",
    "https://spring.io/projects/spring-integration",
    [
      {
        title: "Build message flows",
        changes: [
          topic("Define a Java DSL flow", "Register an IntegrationFlow as a Spring bean. A flow connects endpoints and channels while leaving each handler focused on one operation.", `@Bean
IntegrationFlow normalizeOrders(OrderService orders) {
    return IntegrationFlow.from("orders")
        .<Order, Order>transform(Order::normalized)
        .handle(orders, "accept")
        .channel("accepted")
        .get();
}
@Bean
PollableChannel accepted() {
    return new QueueChannel();
}`),
          topic("Connect components with a message channel", "Channels decouple senders from handlers. Choose DirectChannel for same-thread point-to-point delivery or a queue channel when buffering is required and its persistence semantics are understood.", `@Bean
MessageChannel orders() {
    return new DirectChannel();
}`),
          topic("Filter and route messages", "Filters discard or reject messages that do not meet a condition; routers select a destination. Make rejection and unrouted-message behavior observable.", `@Bean
IntegrationFlow routeOrders() {
    return IntegrationFlow.from("orders")
        .<Order>route(Order::priority,
            mapping -> mapping
                .channelMapping(Priority.HIGH, "urgentOrders")
                .channelMapping(Priority.NORMAL, "standardOrders"))
        .get();
}`),
          topic("Transform a message at a boundary", "Transform external payloads into application-owned types near the integration edge. Validate required fields before sending the message to business handlers.", `@Bean
IntegrationFlow parseFeed() {
    return IntegrationFlow.from("rawFeed")
        .transform(String.class, FeedParser::parse)
        .filter(FeedRecord.class, FeedRecord::isValid)
        .channel("parsedRecords")
        .get();
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-integration/reference/dsl.html",
          "https://docs.spring.io/spring-integration/reference/channel.html",
          "https://docs.spring.io/spring-integration/reference/router.html",
          "https://docs.spring.io/spring-integration/reference/transformer.html"
        ]
      },
      {
        title: "Messaging gateways and adapters",
        changes: [
          topic("Expose a typed messaging gateway", "A gateway maps an application interface to a message channel, keeping callers independent from the messaging implementation.", `@MessagingGateway(defaultRequestChannel = "orderRequests")
interface OrderGateway {
    OrderResult submit(OrderRequest request);
}`),
          topic("Receive messages from an external system", "Inbound channel adapters bridge an external source into a Spring message flow. Make polling intervals, acknowledgements, and duplicate handling explicit for the source.", `@Bean
IntegrationFlow incomingFiles() {
    return IntegrationFlow
        .from(Files.inboundAdapter(new File("inbox"))
                .patternFilter("*.csv"),
            endpoint -> endpoint.poller(
                Pollers.fixedDelay(10_000)))
        .handle(fileProcessor, "process")
        .get();
}`),
          topic("Send messages through an outbound adapter", "Outbound adapters connect a flow to a protocol or broker. Treat delivery and retry guarantees as properties of the adapter and destination, not of the in-memory flow alone.", `@Bean
IntegrationFlow publishEvents() {
    return IntegrationFlow.from("events")
        .handle(Jms.outboundAdapter(connectionFactory)
            .destination("events.queue"))
        .get();
}`),
          topic("Use a gateway for request-reply messaging", "A gateway waits for a reply and maps it back to the caller. Set a timeout and use one-way channels for work that should not block a request thread.", `@MessagingGateway(defaultRequestChannel = "inventoryRequests")
interface InventoryGateway {
    @Gateway(requestTimeout = 2000, replyTimeout = 3000)
    InventoryResult check(InventoryRequest request);
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-integration/reference/gateway.html",
          "https://docs.spring.io/spring-integration/reference/channel-adapter.html",
          "https://docs.spring.io/spring-integration/reference/jms.html",
          "https://docs.spring.io/spring-integration/reference/endpoint.html"
        ]
      },
      {
        title: "Reliability, errors, and tests",
        changes: [
          topic("Handle flow errors explicitly", "Configure an error channel or error flow for failures that need recovery or alerting. Preserve the original message and exception details while avoiding sensitive payloads in logs.", `@Bean
IntegrationFlow integrationErrors() {
    return IntegrationFlow.from("errorChannel")
        .handle((payload, headers) -> {
            alerting.report((Throwable) payload);
            return null;
        })
        .get();
}`),
          topic("Retry transient handler failures", "Retry only failures that may succeed later, use a bounded policy, and route exhausted failures to recovery. Do not retry a non-idempotent side effect without deduplication.", `RequestHandlerRetryAdvice retryAdvice() {
    var advice = new RequestHandlerRetryAdvice();
    advice.setRetryTemplate(RetryTemplate.builder()
        .maxAttempts(3)
        .fixedBackoff(200)
        .build());
    advice.setRecoveryCallback(context -> {
        deadLetters.publish(context);
        return null;
    });
    return advice;
}`),
          topic("Make message handling idempotent", "A message may be redelivered after a crash or acknowledgement timeout. Record a stable message key before applying non-repeatable business effects.", `if (deduplicationStore.claim(message.id())) {
    orderService.apply(message.order());
} else {
    log.debug("Duplicate message {}", message.id());
}`),
          topic("Test an IntegrationFlow without external systems", "Test message transformations and routing with in-memory channels or Spring Integration test utilities. Keep separate contract tests for the actual broker or protocol adapter.", `@SpringIntegrationTest
@SpringBootTest
class OrderFlowTests {
    @Autowired MessageChannel orders;
    @Autowired PollableChannel accepted;

    @Test
    void normalizesOrder() {
        orders.send(MessageBuilder.withPayload(order).build());
        assertThat(accepted.receive(1000)).isNotNull();
    }
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-integration/reference/error-handling.html",
          "https://docs.spring.io/spring-integration/reference/handler-advice.html",
          "https://docs.spring.io/spring-integration/reference/message-store.html",
          "https://docs.spring.io/spring-integration/reference/testing.html"
        ]
      }
    ]
  );

  register(
    "springcloud",
    "Spring Cloud",
    "2026.0.1",
    "The Spring project catalog identifies 2026.0.1 as the current release train. Spring Cloud provides integrations for distributed configuration, discovery, routing, resilience, and messaging.",
    "https://spring.io/projects/spring-cloud",
    [
      {
        title: "Configuration and service discovery",
        changes: [
          topic("Load configuration from Config Server", "Import Config Server data through Spring Boot's config data mechanism. Omit optional: when the service must not start without remote configuration.", `spring:
  config:
    import: configserver:https://config.example.com`),
          topic("Discover a service by logical name", "Use a DiscoveryClient implementation to resolve service instances. Avoid hard-coding ephemeral host addresses in client code.", `@Service
class ServiceDirectory {
    private final DiscoveryClient discovery;

    ServiceDirectory(DiscoveryClient discovery) {
        this.discovery = discovery;
    }

    List<ServiceInstance> inventoryInstances() {
        return discovery.getInstances("inventory");
    }
}`),
          topic("Balance calls across service instances", "Spring Cloud LoadBalancer resolves a logical service name to an instance. Use the supported client integration and configure timeouts independently from retry policy.", `@Bean
@LoadBalanced
RestClient.Builder restClientBuilder() {
    return RestClient.builder();
}

RestClient inventoryClient(RestClient.Builder builder) {
    return builder.baseUrl("http://inventory").build();
}`),
          topic("Refresh configuration deliberately", "Refresh mechanisms can change application state at runtime. Limit refreshable properties to values that can safely change, and document whether each dependent component observes updates.", `@RefreshScope
@Component
class GreetingProperties {
    @Value("\${greeting.message:Hello}")
    private String message;

    String message() { return message; }
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-cloud-config/reference/client.html",
          "https://docs.spring.io/spring-cloud-commons/reference/spring-cloud-commons/common-abstractions.html",
          "https://docs.spring.io/spring-cloud-commons/reference/spring-cloud-commons/loadbalancer.html",
          "https://docs.spring.io/spring-cloud-commons/reference/spring-cloud-commons/application-context-services.html"
        ]
      },
      {
        title: "Routing and resilience",
        changes: [
          topic("Route traffic through Spring Cloud Gateway", "Gateway routes map predicates to downstream URIs. Keep route definitions reviewable and place authentication, authorization, and rate limits at deliberate boundaries.", `spring:
  cloud:
    gateway:
      server:
        webflux:
          routes:
            - id: inventory
              uri: http://inventory
              predicates:
                - Path=/api/inventory/**`),
          topic("Wrap a call with a circuit breaker", "A circuit breaker temporarily stops calls to a failing dependency and can use a fallback. Configure timeouts and observe open, half-open, and closed states.", `CircuitBreaker circuitBreaker =
    factory.create("inventory");

Inventory inventory = circuitBreaker.run(
    inventoryClient::findAvailable,
    error -> Inventory.unavailable());`),
          topic("Set dependency timeouts explicitly", "Bound network calls so a slow dependency cannot hold request threads indefinitely. Configure the HTTP client timeout and ensure the circuit-breaker timeout is compatible.", `HttpClient httpClient = HttpClient.create()
    .responseTimeout(Duration.ofSeconds(2));

WebClient client = WebClient.builder()
    .clientConnector(new ReactorClientHttpConnector(httpClient))
    .build();`),
          topic("Keep retries bounded and safe", "Retries amplify traffic during outages and can duplicate side effects. Retry only transient failures, cap attempts, and use idempotency keys for write operations.", `Retry retry = Retry.backoff(2, Duration.ofMillis(100))
    .filter(this::isTransientFailure);

return webClient.get()
    .uri("/inventory/{id}", id)
    .retrieve()
    .bodyToMono(Inventory.class)
    .retryWhen(retry);`),
        ],
        sources: [
          "https://docs.spring.io/spring-cloud-gateway/reference/spring-cloud-gateway-server-webflux.html",
          "https://docs.spring.io/spring-cloud-circuitbreaker/reference/spring-cloud-circuitbreaker.html",
          "https://docs.spring.io/spring-cloud-commons/reference/spring-cloud-commons/loadbalancer.html",
          "https://docs.spring.io/spring-framework/reference/web/webflux-webclient/client-retrieve.html"
        ]
      },
      {
        title: "Messaging and platform operations",
        changes: [
          topic("Bind a function to a message destination", "Spring Cloud Stream binds application functions to broker destinations. Configure the binder and destination explicitly, then test behavior against the actual broker for delivery semantics.", `@Bean
Consumer<Order> processOrder(OrderService orders) {
    return orders::process;
}

// application.properties
spring.cloud.function.definition=processOrder
spring.cloud.stream.bindings.processOrder-in-0.destination=orders`),
          topic("Externalize credentials and endpoints", "Keep config server, broker, and discovery credentials in a secrets manager or deployment environment. Do not expose sensitive values through Actuator environment endpoints.", `spring:
  cloud:
    config:
      username: \${CONFIG_USERNAME}
      password: \${CONFIG_PASSWORD}`),
          topic("Observe cross-service calls", "Propagate trace context through instrumented clients and messaging binders. Sample deliberately, avoid high-cardinality metric tags, and keep sensitive payloads out of traces.", `management:
  tracing:
    sampling:
      probability: 0.05
  endpoints:
    web:
      exposure:
        include: health,metrics,prometheus`),
          topic("Manage dependency compatibility with the release train", "Import the Spring Cloud BOM that matches the Spring Boot generation and verify the compatibility matrix before upgrading individual projects.", `dependencyManagement {
    imports {
        mavenBom(
            "org.springframework.cloud:spring-cloud-dependencies:2026.0.1"
        )
    }
}`),
        ],
        sources: [
          "https://docs.spring.io/spring-cloud-stream/reference/spring-cloud-stream.html",
          "https://docs.spring.io/spring-cloud-config/reference/client.html",
          "https://docs.spring.io/spring-boot/reference/actuator/tracing.html",
          "https://spring.io/projects/spring-cloud"
        ]
      }
    ]
  );

  const bootReleaseHistory = DATA.spring.releases;
  const frameworkReleaseHistory = DATA.springframework.releases;
  const subsection = (name, sectionTitle, releases, itemLabel) => ({
    name,
    kind: "guide",
    sectionFor: "Spring",
    sectionTitle,
    itemLabel,
    releases
  });

  DATA.spring = {
    name: "Spring",
    releases: [{
      version: "Spring project portfolio",
      versionOrder: 1,
      date: "unknown",
      releaseMonth: "unknown",
      lts: false,
      changes: [{
        title: "Spring ecosystem",
        notes: "Spring Boot streamlines application setup; Spring Framework provides the core container and web infrastructure; Security, Batch, Data, Integration, and Cloud add focused capabilities. Select a subsection to explore its history or hands-on guide.",
        code: "",
        type: "overview"
      }],
      sources: [
        "https://spring.io/projects",
        "https://spring.io/projects/spring-boot",
        "https://spring.io/projects/spring-framework"
      ]
    }]
  };

  DATA.springBootReleaseHistory = subsection(
    "Spring Boot release history",
    "Spring Boot release history",
    bootReleaseHistory,
    "changes"
  );
  DATA.springFrameworkReleaseHistory = subsection(
    "Spring Framework release history",
    "Spring Framework release history",
    frameworkReleaseHistory,
    "changes"
  );

  DATA.springBootGuide.sectionFor = "Spring";
  DATA.springBootGuide.sectionTitle = "Spring Boot guide";
  DATA.springGuide1.sectionFor = "Spring";
  DATA.springGuide1.sectionTitle = "Spring Framework guide";

  for (const key of [
    "springsecurity",
    "springbatch",
    "springdata",
    "springintegration",
    "springcloud"
  ]) {
    const project = DATA[key];
    const projectGuide = DATA[`${key}Guide`];
    project.kind = "guide";
    project.sectionFor = "Spring";
    project.sectionTitle = project.name;
    project.itemLabel = "topics";
    project.releases = project.releases.concat(projectGuide.releases);
    project.releases.forEach((release, index) => {
      release.versionOrder = index + 1;
    });
    delete DATA[`${key}Guide`];
  }

  delete DATA.springframework;

  for (const key of [
    "springBootReleaseHistory",
    "springBootGuide",
    "springFrameworkReleaseHistory",
    "springGuide1",
    "springsecurity",
    "springbatch",
    "springdata",
    "springintegration",
    "springcloud"
  ]) {
    const section = DATA[key];
    delete DATA[key];
    DATA[key] = section;
  }
})();

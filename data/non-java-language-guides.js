// Practical guides for the first non-Java coverage wave.
window.DATA = window.DATA || {};

DATA.pythonGuide = {
  "name": "Python Guide",
  "kind": "guide",
  "sectionFor": "Python",
  "sectionTitle": "Python Guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Language foundations",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Functions and keyword-only parameters",
          "notes": "Use named parameters for options that should be explicit at call sites. Type annotations document intent and support static analysis, but Python does not enforce them at runtime.",
          "code": "def clamp(value: int, *, low: int = 0, high: int = 100) -> int:\n    return max(low, min(value, high))\n\nprint(clamp(120, high=110))"
        },
        {
          "title": "Comprehensions and data structures",
          "notes": "A list comprehension builds a new list from an iterable and can include a filter. Prefer a clear loop when the transformation becomes difficult to read.",
          "code": "scores = {'Ada': 91, 'Lin': 84, 'Sam': 76}\npassed = [name for name, score in scores.items() if score >= 80]\nprint(passed)"
        },
        {
          "title": "Pattern matching",
          "notes": "The match statement can destructure values and select behavior by shape. It was added in Python 3.10; include a wildcard case when unmatched input needs handling.",
          "code": "def area(shape):\n    match shape:\n        case ('circle', radius):\n            return 3.14159 * radius ** 2\n        case ('rectangle', width, height):\n            return width * height\n        case _:\n            raise ValueError('unsupported shape')"
        },
        {
          "title": "Dataclasses for value records",
          "notes": "A dataclass generates common methods such as initialization and representation from annotated fields. Use frozen=True when instances should not be reassigned after construction.",
          "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Point:\n    x: float\n    y: float\n\nprint(Point(2, 3))"
        }
      ],
      "sources": [
        "https://docs.python.org/3/tutorial/controlflow.html",
        "https://docs.python.org/3/tutorial/datastructures.html",
        "https://docs.python.org/3/library/dataclasses.html"
      ]
    },
    {
      "version": "Working with data",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Handle expected exceptions",
          "notes": "Catch the specific exception the program can recover from. Keep the try block narrow so unrelated programming errors are not hidden.",
          "code": "try:\n    count = int(input_text)\nexcept ValueError:\n    print('Enter a whole number')\nelse:\n    print(count * 2)"
        },
        {
          "title": "Manage files with context managers",
          "notes": "The with statement closes a file even if reading or writing raises an exception. pathlib provides path-oriented APIs.",
          "code": "from pathlib import Path\n\ntext = Path('notes.txt').read_text(encoding='utf-8')\nprint(text.splitlines())"
        },
        {
          "title": "Parse and produce JSON",
          "notes": "The standard json module converts JSON text to Python values and back. Validate external data before trusting its shape or contents.",
          "code": "import json\n\npayload = json.loads('{\"name\": \"Ada\", \"active\": true}')\nprint(payload['name'])\nencoded = json.dumps(payload, sort_keys=True)"
        },
        {
          "title": "Write lazy generators",
          "notes": "A generator yields values on demand instead of storing the entire result. This is useful for streaming large inputs through a pipeline.",
          "code": "def even_numbers(limit):\n    for number in range(limit):\n        if number % 2 == 0:\n            yield number\n\nprint(list(even_numbers(8)))"
        }
      ],
      "sources": [
        "https://docs.python.org/3/library/exceptions.html",
        "https://docs.python.org/3/library/pathlib.html",
        "https://docs.python.org/3/library/json.html",
        "https://docs.python.org/3/tutorial/classes.html#generators"
      ]
    },
    {
      "version": "Application development",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Describe interfaces with typing",
          "notes": "Type hints make intended inputs and outputs easier to understand and check with external type-analysis tools. They do not change normal runtime behavior.",
          "code": "from collections.abc import Sequence\n\ndef average(values: Sequence[float]) -> float:\n    if not values:\n        raise ValueError('values cannot be empty')\n    return sum(values) / len(values)"
        },
        {
          "title": "Test behavior with unittest",
          "notes": "Keep tests repeatable and focused on observable behavior. The standard unittest runner can discover test methods named test_*.",
          "code": "import unittest\n\nclass ClampTests(unittest.TestCase):\n    def test_caps_at_high(self):\n        self.assertEqual(clamp(120, high=110), 110)\n\nif __name__ == '__main__':\n    unittest.main()"
        },
        {
          "title": "Run concurrent I/O with asyncio",
          "notes": "Asyncio coordinates non-blocking operations on an event loop. Use asyncio.run at the program boundary and await asynchronous work.",
          "code": "import asyncio\n\nasync def fetch_label():\n    await asyncio.sleep(0)\n    return 'ready'\n\nasync def main():\n    print(await fetch_label())\n\nasyncio.run(main())"
        },
        {
          "title": "Use parameterized SQL",
          "notes": "The sqlite3 module is included with Python. Bind values through placeholders rather than concatenating user input into SQL statements.",
          "code": "import sqlite3\n\nwith sqlite3.connect('app.db') as db:\n    db.execute('CREATE TABLE IF NOT EXISTS users (name TEXT)')\n    db.execute('INSERT INTO users VALUES (?)', ('Ada',))"
        }
      ],
      "sources": [
        "https://docs.python.org/3/library/typing.html",
        "https://docs.python.org/3/library/unittest.html",
        "https://docs.python.org/3/library/asyncio.html",
        "https://docs.python.org/3/library/sqlite3.html"
      ]
    }
  ]
};

DATA.reactGuide = {
  "name": "React Guide",
  "kind": "guide",
  "sectionFor": "React",
  "sectionTitle": "React Guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Components and rendering",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Compose function components",
          "notes": "A component is a JavaScript function that returns React elements. Capitalized names distinguish components from built-in HTML tags.",
          "code": "function Greeting() {\n  return <h1>Hello, React</h1>;\n}\n\nexport default function App() {\n  return <Greeting />;\n}"
        },
        {
          "title": "Pass data with props",
          "notes": "Props are read-only inputs from a parent component. Destructure them in the function signature to make the component contract clear.",
          "code": "function UserLabel({ name }) {\n  return <p>Signed in as {name}</p>;\n}\n\n<UserLabel name='Ada' />"
        },
        {
          "title": "Render conditional content",
          "notes": "Use ordinary JavaScript conditions to select UI. Keep the condition explicit when both states need meaningful empty or loading behavior.",
          "code": "function Status({ ready }) {\n  return ready ? <p>Ready</p> : <p>Loading...</p>;\n}"
        },
        {
          "title": "Render lists with stable keys",
          "notes": "A key lets React match an item across updates. Use a stable identifier from the data, not an array index when the list can reorder.",
          "code": "function Names({ people }) {\n  return <ul>{people.map(person =>\n    <li key={person.id}>{person.name}</li>\n  )}</ul>;\n}"
        }
      ],
      "sources": [
        "https://react.dev/learn/your-first-component",
        "https://react.dev/learn/passing-props-to-a-component",
        "https://react.dev/learn/conditional-rendering",
        "https://react.dev/learn/rendering-lists"
      ]
    },
    {
      "version": "State and interaction",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Store component state",
          "notes": "useState returns the current value and a setter that schedules a re-render. Do not mutate the existing state value directly.",
          "code": "import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}"
        },
        {
          "title": "Update arrays immutably",
          "notes": "Create a new array when adding or removing state items. Mutating an existing array can prevent React from observing the change.",
          "code": "import { useState } from 'react';\n\nfunction ShoppingList() {\n  const [items, setItems] = useState([]);\n\n  function addItem(item) {\n    setItems(current => [...current, item]);\n  }\n\n  return <button onClick={() => addItem({ id: Date.now(), name: 'Tea' })}>\n    Add to {items.length} items\n  </button>;\n}"
        },
        {
          "title": "Control a form field",
          "notes": "A controlled input reads its value from state and reports edits through onChange. Keep the state update synchronous with the input event.",
          "code": "function NameForm() {\n  const [name, setName] = useState('');\n  return <input value={name} onChange={event => setName(event.target.value)} />;\n}"
        },
        {
          "title": "Share state between components",
          "notes": "Lift state to the nearest common parent when sibling components need to stay in sync. Pass the value and an event handler down as props.",
          "code": "import { useState } from 'react';\n\nfunction Parent() {\n  const [selected, setSelected] = useState('A');\n  return <Picker value={selected} onChange={setSelected} />;\n}"
        }
      ],
      "sources": [
        "https://react.dev/learn/state-a-components-memory",
        "https://react.dev/learn/updating-arrays-in-state",
        "https://react.dev/learn/sharing-state-between-components",
        "https://react.dev/learn/adding-interactivity"
      ]
    },
    {
      "version": "Effects and reuse",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Synchronize with an external system",
          "notes": "Use an effect for synchronization with something outside React, such as a browser event subscription. Return cleanup to remove the listener.",
          "code": "import { useEffect, useState } from 'react';\n\nfunction WindowWidth() {\n  const [width, setWidth] = useState(window.innerWidth);\n\n  useEffect(() => {\n    function onResize() { setWidth(window.innerWidth); }\n    window.addEventListener('resize', onResize);\n    return () => window.removeEventListener('resize', onResize);\n  }, []);\n\n  return <p>Width: {width}</p>;\n}"
        },
        {
          "title": "Avoid effects for derived values",
          "notes": "If a value can be calculated from current props or state during rendering, calculate it directly rather than storing a second synchronized copy.",
          "code": "function Cart({ items }) {\n  const total = items.reduce((sum, item) => sum + item.price, 0);\n  return <p>Total: {total}</p>;\n}"
        },
        {
          "title": "Extract reusable behavior",
          "notes": "A custom Hook shares stateful logic between components. Its name starts with use, and it can call other Hooks at the top level.",
          "code": "import { useEffect } from 'react';\n\nfunction useDocumentTitle(title) {\n  useEffect(() => { document.title = title; }, [title]);\n}\n\nfunction Page() {\n  useDocumentTitle('Dashboard');\n  return <main>Dashboard</main>;\n}"
        },
        {
          "title": "Keep state updates pure",
          "notes": "Updater functions may be called more than once in development to detect impure logic. Compute the next state from the previous value without side effects.",
          "code": "setCount(previous => previous + 1);\nsetItems(previous => previous.filter(item => item.id !== removedId));"
        }
      ],
      "sources": [
        "https://react.dev/learn/synchronizing-with-effects",
        "https://react.dev/learn/you-might-not-need-an-effect",
        "https://react.dev/learn/reusing-logic-with-custom-hooks",
        "https://react.dev/learn/queueing-a-series-of-state-updates"
      ]
    }
  ]
};

DATA.angularGuide = {
  "name": "Angular Guide",
  "kind": "guide",
  "sectionFor": "Angular",
  "sectionTitle": "Angular Guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Components and templates",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Build a standalone component",
          "notes": "A standalone component declares its own template dependencies and can be composed without an NgModule. Standalone is the standard starting point for new Angular apps.",
          "code": "import { Component } from '@angular/core';\n\n@Component({\n  selector: 'app-greeting',\n  standalone: true,\n  template: '<h1>Hello, Angular</h1>'\n})\nexport class GreetingComponent {}"
        },
        {
          "title": "Bind template values and events",
          "notes": "Interpolation displays component values; event binding sends user actions to component methods. Keep business logic out of complex template expressions.",
          "code": "import { Component, signal } from '@angular/core';\n\n@Component({\n  selector: 'app-counter',\n  standalone: true,\n  template: '<button (click)=\"count.update(n => n + 1)\">{{ count() }}</button>'\n})\nexport class CounterComponent {\n  count = signal(0);\n}"
        },
        {
          "title": "Use built-in control flow",
          "notes": "Angular templates support @if and @for blocks for conditional and repeated content. Track each item by a stable identity.",
          "code": "@if (user(); as currentUser) {\n  <p>Welcome {{ currentUser.name }}</p>\n} @else {\n  <p>Please sign in</p>\n}\n\n@for (item of items(); track item.id) {\n  <p>{{ item.name }}</p>\n}"
        },
        {
          "title": "Receive inputs and emit outputs",
          "notes": "Inputs pass data from a parent to a child; outputs report events back. Signal-based input/output APIs are available in modern Angular.",
          "code": "import { Component, input, output } from '@angular/core';\n\n@Component({ selector: 'app-row', standalone: true, template: '<button (click)=\"selected.emit(id())\">{{ name() }}</button>' })\nexport class RowComponent {\n  id = input.required<number>();\n  name = input.required<string>();\n  selected = output<number>();\n}"
        }
      ],
      "sources": [
        "https://angular.dev/guide/components",
        "https://angular.dev/guide/templates",
        "https://angular.dev/guide/signals",
        "https://angular.dev/guide/components/inputs",
        "https://angular.dev/guide/components/outputs"
      ]
    },
    {
      "version": "State, routing, and services",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Derive values with signals",
          "notes": "A signal is read by calling it. computed creates a cached derived value that updates when its dependencies change.",
          "code": "import { computed, signal } from '@angular/core';\n\nconst quantity = signal(2);\nconst unitPrice = signal(5);\nconst total = computed(() => quantity() * unitPrice());\nconsole.log(total());"
        },
        {
          "title": "Provide shared services with dependency injection",
          "notes": "Injectable services centralize reusable behavior. providedIn: 'root' makes a service available from the application root injector.",
          "code": "import { Injectable, inject } from '@angular/core';\n\n@Injectable({ providedIn: 'root' })\nexport class GreetingService {\n  message = () => 'Hello from a service';\n}\n\nconst greeting = inject(GreetingService);"
        },
        {
          "title": "Configure routes",
          "notes": "Routes map URLs to components. Provide the route table at application bootstrap and render the active route with RouterOutlet.",
          "code": "import { provideRouter } from '@angular/router';\n\nexport const routes = [\n  { path: '', component: HomeComponent },\n  { path: 'about', component: AboutComponent }\n];\n\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });"
        },
        {
          "title": "Fetch data with HttpClient",
          "notes": "HttpClient returns Observables so callers can compose cancellation and transformation. Register the client provider once at application bootstrap.",
          "code": "import { provideHttpClient, HttpClient } from '@angular/common/http';\nimport { inject } from '@angular/core';\n\nconst http = inject(HttpClient);\nconst users$ = http.get<User[]>('/api/users');\n// Add provideHttpClient() to the bootstrap providers."
        }
      ],
      "sources": [
        "https://angular.dev/guide/signals",
        "https://angular.dev/guide/di",
        "https://angular.dev/guide/routing",
        "https://angular.dev/guide/http"
      ]
    },
    {
      "version": "Forms and quality",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Build a reactive form",
          "notes": "Reactive forms keep form state and validation in TypeScript, making larger forms easier to test and compose.",
          "code": "import { FormControl, FormGroup, Validators } from '@angular/forms';\n\nconst form = new FormGroup({\n  email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] })\n});\nconsole.log(form.valid);"
        },
        {
          "title": "Test a component with TestBed",
          "notes": "TestBed configures Angular's testing environment and creates the component fixture. Assert both component behavior and rendered output.",
          "code": "beforeEach(async () => {\n  await TestBed.configureTestingModule({ imports: [GreetingComponent] }).compileComponents();\n});\n\nit('renders a greeting', () => {\n  const fixture = TestBed.createComponent(GreetingComponent);\n  fixture.detectChanges();\n  expect(fixture.nativeElement.textContent).toContain('Hello, Angular');\n});"
        },
        {
          "title": "Tie subscriptions to component lifetime",
          "notes": "Use Angular's destruction-aware interop when subscribing in a component so subscriptions do not outlive the view that owns them.",
          "code": "import { takeUntilDestroyed } from '@angular/core/rxjs-interop';\nimport { DestroyRef, inject } from '@angular/core';\n\nconst destroyRef = inject(DestroyRef);\nusers$.pipe(takeUntilDestroyed(destroyRef)).subscribe(users => {\n  console.log(users.length);\n});"
        },
        {
          "title": "Handle request failures explicitly",
          "notes": "Observable errors should produce a visible recovery path. Map transport failures to a UI state rather than silently treating them as empty data.",
          "code": "users$.subscribe({\n  next: users => state.set({ kind: 'ready', users }),\n  error: () => state.set({ kind: 'error', message: 'Could not load users' })\n});"
        }
      ],
      "sources": [
        "https://angular.dev/guide/forms",
        "https://angular.dev/guide/testing",
        "https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed"
      ]
    }
  ]
};

DATA.springBootGuide = {
  "name": "Spring Boot Guide",
  "kind": "guide",
  "sectionFor": "Spring Boot",
  "sectionTitle": "Spring Boot Guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Application foundations",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Bootstrap an application",
          "notes": "@SpringBootApplication enables Boot configuration, component scanning, and application configuration. Keep the main class in a package above application components.",
          "code": "import org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class CatalogApplication {\n    public static void main(String[] args) {\n        SpringApplication.run(CatalogApplication.class, args);\n    }\n}"
        },
        {
          "title": "Expose a REST endpoint",
          "notes": "A REST controller maps HTTP requests to methods and serializes returned values using configured message converters.",
          "code": "import org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\nclass GreetingController {\n    @GetMapping(\"/api/greeting\")\n    Greeting greeting() { return new Greeting(\"Hello\"); }\n}\nrecord Greeting(String message) {}"
        },
        {
          "title": "Use constructor injection",
          "notes": "Constructor injection makes required dependencies explicit and keeps objects easy to instantiate in tests.",
          "code": "@Service\nclass CatalogService {\n    private final CatalogRepository repository;\n\n    CatalogService(CatalogRepository repository) {\n        this.repository = repository;\n    }\n}"
        },
        {
          "title": "Bind typed external configuration",
          "notes": "Configuration properties bind external settings to a typed object. Keep secrets outside source control and supply them through the deployment environment.",
          "code": "import java.net.URI;\nimport java.time.Duration;\nimport org.springframework.boot.context.properties.ConfigurationProperties;\n\n@ConfigurationProperties(prefix = \"catalog\")\npublic record CatalogProperties(URI baseUri, Duration timeout) {}\n\n// application.properties:\n// catalog.base-uri=https://catalog.example\n// catalog.timeout=2s"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-boot/reference/using/using-the-springbootapplication-annotation.html",
        "https://docs.spring.io/spring-boot/reference/web/servlet.html",
        "https://docs.spring.io/spring-boot/reference/features/external-config.html"
      ]
    },
    {
      "version": "Web and data",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Validate request input",
          "notes": "Use Bean Validation at the boundary so invalid requests are rejected before business logic runs. Include the validation starter in the application dependencies.",
          "code": "record CreateBookRequest(@NotBlank String title) {}\n\n@PostMapping(\"/api/books\")\nBook create(@Valid @RequestBody CreateBookRequest request) {\n    return service.create(request.title());\n}"
        },
        {
          "title": "Persist records with Spring Data",
          "notes": "Spring Data repositories provide common persistence operations from an interface. Add the matching database driver and configure its connection externally.",
          "code": "@Entity\nclass Book {\n    @Id @GeneratedValue\n    Long id;\n    String title;\n}\n\ninterface BookRepository extends JpaRepository<Book, Long> {}"
        },
        {
          "title": "Define transaction boundaries",
          "notes": "Place transaction boundaries around a business operation that must succeed or fail as a unit. Keep transactional methods on Spring-managed beans.",
          "code": "@Service\nclass CheckoutService {\n    @Transactional\n    Order checkout(Cart cart) {\n        inventory.reserve(cart.items());\n        return orders.save(Order.from(cart));\n    }\n}"
        },
        {
          "title": "Return consistent API errors",
          "notes": "Centralize exception-to-response mapping so clients receive stable status codes and useful error details without leaking internal exceptions.",
          "code": "@RestControllerAdvice\nclass ApiErrors {\n    @ExceptionHandler(BookNotFoundException.class)\n    ResponseEntity<ProblemDetail> notFound(BookNotFoundException ex) {\n        return ResponseEntity.status(404)\n            .body(ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage()));\n    }\n}"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-boot/reference/io/validation.html",
        "https://docs.spring.io/spring-boot/reference/data/sql.html",
        "https://docs.spring.io/spring-boot/reference/data/nosql.html",
        "https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-exceptionhandler.html"
      ]
    },
    {
      "version": "Testing and operations",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Test the application context",
          "notes": "@SpringBootTest starts the application context for an integration test. Use a focused web slice when the full context is unnecessary.",
          "code": "@SpringBootTest\nclass CatalogApplicationTests {\n    @Autowired ApplicationContext context;\n\n    @Test void starts() {\n        assertThat(context).isNotNull();\n    }\n}"
        },
        {
          "title": "Configure environment-specific profiles",
          "notes": "Profiles select environment-specific configuration. Keep common defaults in the main configuration and override only deployment-specific values.",
          "code": "// application-prod.properties\nserver.port=${PORT:8080}\nspring.datasource.url=${DATABASE_URL}"
        },
        {
          "title": "Expose health and metrics safely",
          "notes": "Actuator supplies production endpoints such as health, info, and metrics. Expose only the endpoints required by operators, and protect management access independently from public application routes.",
          "code": "management.endpoints.web.exposure.include=health,info,metrics\nmanagement.endpoint.health.probes.enabled=true"
        },
        {
          "title": "Use a focused MVC test",
          "notes": "@WebMvcTest tests the web layer without loading every application component. Mock collaborators to verify request mapping and response behavior.",
          "code": "@WebMvcTest(GreetingController.class)\nclass GreetingControllerTests {\n    @Autowired MockMvc mvc;\n\n    @Test void returnsGreeting() throws Exception {\n        mvc.perform(get(\"/api/greeting\"))\n            .andExpect(status().isOk());\n    }\n}"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-boot/reference/testing/index.html",
        "https://docs.spring.io/spring-boot/reference/actuator/index.html",
        "https://docs.spring.io/spring-boot/reference/features/profiles.html"
      ]
    },
    {
      "version": "Observability and production operations",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Separate liveness from readiness",
          "notes": "Use liveness to report whether the process should be restarted and readiness to report whether it should receive traffic. Avoid making an external dependency failure automatically fail liveness.",
          "code": "management:\n  endpoint:\n    health:\n      probes:\n        enabled: true"
        },
        {
          "title": "Add a focused custom health indicator",
          "notes": "A HealthIndicator contributes an operational check. Keep it bounded and avoid exposing credentials, internal hostnames, or sensitive dependency details in health responses.",
          "code": "@Component\nclass CatalogHealthIndicator implements HealthIndicator {\n    @Override\n    public Health health() {\n        return catalog.ping()\n            ? Health.up().build()\n            : Health.down().build();\n    }\n}"
        },
        {
          "title": "Record a business metric",
          "notes": "Use Micrometer's injected registry for application metrics. Prefer bounded tag values; user IDs and other unbounded labels can create excessive time-series cardinality.",
          "code": "@Service\nclass CheckoutService {\n    private final Counter completed;\n\n    CheckoutService(MeterRegistry registry) {\n        completed = registry.counter(\"checkout.completed\");\n    }\n\n    void recordSuccess() { completed.increment(); }\n}"
        },
        {
          "title": "Trace outbound calls",
          "notes": "Spring Boot can propagate tracing context through supported instrumented clients. Keep trace IDs in logs for correlation, but do not use them as authentication or authorization data.",
          "code": "management:\n  tracing:\n    sampling:\n      probability: 0.1\nlogging:\n  pattern:\n    correlation: \"[%X{traceId:-},%X{spanId:-}]\""
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-boot/reference/actuator/endpoints.html",
        "https://docs.spring.io/spring-boot/reference/actuator/metrics.html",
        "https://docs.spring.io/spring-boot/reference/actuator/tracing.html"
      ]
    }
  ]
};

DATA.springGuide1 = {
  "name": "Spring Framework Guide",
  "kind": "guide",
  "sectionFor": "Spring Framework",
  "sectionTitle": "Spring Framework Guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Core container and services",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Configure managed beans",
          "notes": "The IoC container creates and wires application objects. Java configuration declares explicit bean factories for dependencies that are not component-scanned.",
          "code": "@Configuration\nclass AppConfig {\n    @Bean Clock clock() {\n        return Clock.systemUTC();\n    }\n}"
        },
        {
          "title": "Inject required dependencies",
          "notes": "Constructor injection makes dependencies immutable and required at creation time. A single constructor does not need an explicit @Autowired annotation.",
          "code": "@Service\nclass ReportService {\n    private final Clock clock;\n\n    ReportService(Clock clock) {\n        this.clock = clock;\n    }\n}"
        },
        {
          "title": "Validate objects at boundaries",
          "notes": "Spring integrates Bean Validation for method and request validation. Keep constraints close to the data contract and translate violations into client-facing errors.",
          "code": "record CreateUser(@NotBlank String name, @Email String email) {}\n\nvoid create(@Valid CreateUser request) {\n    // Continue only after validation succeeds.\n}"
        },
        {
          "title": "Schedule recurring work",
          "notes": "Enable scheduling in the application configuration and use @Scheduled for recurring work. For durable or distributed jobs, use a job system instead of relying on one process timer.",
          "code": "@Configuration\n@EnableScheduling\nclass SchedulingConfig {}\n\n@Component\nclass CleanupJob {\n    @Scheduled(fixedDelayString = \"PT5M\")\n    void clean() { /* remove expired records */ }\n}"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/core/beans/java.html",
        "https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html",
        "https://docs.spring.io/spring-framework/reference/core/validation/beanvalidation.html",
        "https://docs.spring.io/spring-framework/reference/integration/scheduling.html"
      ]
    },
    {
      "version": "Web and data access",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Map HTTP requests with Spring MVC",
          "notes": "Controller annotations map HTTP paths and methods to Java methods. Return a response body from a REST controller or a view model from a regular MVC controller.",
          "code": "@RestController\n@RequestMapping(\"/api/books\")\nclass BookController {\n    @GetMapping(\"/{id}\")\n    Book find(@PathVariable long id) {\n        return service.find(id);\n    }\n}"
        },
        {
          "title": "Apply transaction boundaries",
          "notes": "The transaction abstraction coordinates commit and rollback with a configured transaction manager. Keep transactions around a use case rather than each individual repository call.",
          "code": "@Service\nclass TransferService {\n    @Transactional\n    void transfer(long from, long to, BigDecimal amount) {\n        accounts.debit(from, amount);\n        accounts.credit(to, amount);\n    }\n}"
        },
        {
          "title": "Use JdbcTemplate for SQL",
          "notes": "JdbcTemplate handles connection and statement lifecycle while leaving SQL explicit. Use bound parameters instead of building SQL with untrusted values.",
          "code": "List<String> names = jdbcTemplate.query(\n    \"select name from users where active = ?\",\n    (rs, row) -> rs.getString(\"name\"), true\n);"
        },
        {
          "title": "Call services with RestClient",
          "notes": "RestClient is Spring's synchronous fluent HTTP client. Configure a shared builder with common base URLs, codecs, and timeouts for production use.",
          "code": "RestClient client = RestClient.create(\"https://api.example\");\nBook book = client.get()\n    .uri(\"/books/{id}\", 42)\n    .retrieve()\n    .body(Book.class);"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/web/webmvc.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction.html",
        "https://docs.spring.io/spring-framework/reference/data-access/jdbc/core.html",
        "https://docs.spring.io/spring-framework/reference/integration/rest-clients.html"
      ]
    },
    {
      "version": "Testing and reactive programming",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Test the application context",
          "notes": "Spring TestContext integrates with common test frameworks and manages application contexts. Use the smallest context that exercises the behavior under test.",
          "code": "@ExtendWith(SpringExtension.class)\n@ContextConfiguration(classes = AppConfig.class)\nclass ReportServiceTests {\n    @Autowired ReportService reports;\n\n    @Test void serviceIsWired() {\n        assertThat(reports).isNotNull();\n    }\n}"
        },
        {
          "title": "Test MVC request handling",
          "notes": "MockMvc exercises Spring MVC request mapping without starting a network server. Assert status, headers, and response content.",
          "code": "mockMvc.perform(get(\"/api/books/42\"))\n    .andExpect(status().isOk())\n    .andExpect(jsonPath(\"$.id\").value(42));"
        },
        {
          "title": "Compose non-blocking work with WebClient",
          "notes": "WebClient supports reactive, non-blocking HTTP calls. Compose the returned publisher rather than blocking inside a reactive request path.",
          "code": "Mono<Book> book = webClient.get()\n    .uri(\"/books/{id}\", 42)\n    .retrieve()\n    .bodyToMono(Book.class);"
        },
        {
          "title": "Publish a reactive controller response",
          "notes": "Spring WebFlux can return reactive types and stream results. Choose MVC or WebFlux based on the application's execution model; do not mix blocking calls into an event loop.",
          "code": "@RestController\nclass ReactiveBookController {\n    @GetMapping(\"/api/books\")\n    Flux<Book> books() { return repository.findAll(); }\n}"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/testing.html",
        "https://docs.spring.io/spring-framework/reference/testing/mockmvc.html",
        "https://docs.spring.io/spring-framework/reference/web/webflux-webclient.html",
        "https://docs.spring.io/spring-framework/reference/web/webflux.html"
      ]
    },
    {
      "version": "AOP and application services",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Apply an aspect to service methods",
          "notes": "Spring AOP modularizes cross-cutting concerns such as timing or auditing. It uses proxy-based interception for eligible Spring-managed beans.",
          "code": "@Aspect\n@Component\nclass ServiceTiming {\n    @Before(\"execution(* com.example.service..*(..))\")\n    void beforeServiceCall() {\n        log.debug(\"Service method started\");\n    }\n}"
        },
        {
          "title": "Use around advice deliberately",
          "notes": "Around advice controls whether and when the target runs. Always proceed when the advice is observational, and preserve the target result and exceptions.",
          "code": "@Around(\"execution(* com.example.service..*(..))\")\nObject measure(ProceedingJoinPoint call) throws Throwable {\n    long started = System.nanoTime();\n    try {\n        return call.proceed();\n    } finally {\n        metrics.record(System.nanoTime() - started);\n    }\n}"
        },
        {
          "title": "Understand proxy boundaries",
          "notes": "In the default proxy mode, self-invocation bypasses advice because the call does not pass through the proxy. Move advised behavior to another bean or redesign the boundary instead of relying on self-calls.",
          "code": "@Service\nclass ImportService {\n    public void importAll() {\n        // Calls on this instance do not cross the Spring proxy.\n        importOne();\n    }\n\n    @Transactional\n    public void importOne() { /* persist one item */ }\n}"
        },
        {
          "title": "Publish and consume application events",
          "notes": "Application events decouple in-process components. Use transactional event listeners when a listener must run after a transaction commits; use durable messaging for delivery across process failures.",
          "code": "@Component\nclass OrderEvents {\n    private final ApplicationEventPublisher events;\n\n    OrderEvents(ApplicationEventPublisher events) {\n        this.events = events;\n    }\n\n    void placed(Order order) {\n        events.publishEvent(new OrderPlaced(order.id()));\n    }\n}\n\nrecord OrderPlaced(UUID orderId) {}"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-framework/reference/core/aop.html",
        "https://docs.spring.io/spring-framework/reference/core/aop/ataspectj/pointcuts.html",
        "https://docs.spring.io/spring-framework/reference/core/beans/context-introduction.html",
        "https://docs.spring.io/spring-framework/reference/data-access/transaction/event.html"
      ]
    }
  ]
};

DATA.androidGuide = {
  "name": "Android Guide",
  "kind": "guide",
  "sectionFor": "Android",
  "sectionTitle": "Android Guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Compose UI and state",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Build UI with composable functions",
          "notes": "Jetpack Compose describes UI as composable Kotlin functions. UI is redrawn from state instead of being manually mutated view by view.",
          "code": "@Composable\nfun Greeting(name: String) {\n    Text(text = \"Hello, $name\")\n}\n\n@Composable\nfun HomeScreen() {\n    Greeting(\"Android\")\n}"
        },
        {
          "title": "Keep simple UI state with rememberSaveable",
          "notes": "rememberSaveable preserves supported UI state across activity recreation, such as a configuration change. Keep longer-lived business state in a ViewModel or data layer.",
          "code": "@Composable\nfun Counter() {\n    var count by rememberSaveable { mutableIntStateOf(0) }\n    Button(onClick = { count++ }) { Text(\"Count: $count\") }\n}"
        },
        {
          "title": "Hoist state for reusable components",
          "notes": "A stateless composable receives its value and event callback from its caller. Hoisting state makes the component easier to reuse and test.",
          "code": "@Composable\nfun NameField(value: String, onValueChange: (String) -> Unit) {\n    TextField(value = value, onValueChange = onValueChange)\n}"
        },
        {
          "title": "Collect Flow state with lifecycle awareness",
          "notes": "Collect a ViewModel StateFlow in Compose with lifecycle-aware collection so work follows the visible lifecycle instead of running unnecessarily in the background.",
          "code": "@Composable\nfun ProfileScreen(viewModel: ProfileViewModel) {\n    val uiState by viewModel.uiState.collectAsStateWithLifecycle()\n    ProfileContent(uiState)\n}"
        }
      ],
      "sources": [
        "https://developer.android.com/develop/ui/compose",
        "https://developer.android.com/develop/ui/compose/state",
        "https://developer.android.com/develop/ui/compose/state-hoisting",
        "https://developer.android.com/topic/libraries/architecture/coroutines"
      ]
    },
    {
      "version": "Architecture and persistence",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Expose screen state from a ViewModel",
          "notes": "A ViewModel holds screen-level state across configuration changes. Expose immutable StateFlow to the UI and keep mutations inside the ViewModel.",
          "code": "class ProfileViewModel : ViewModel() {\n    private val _uiState = MutableStateFlow(ProfileUiState())\n    val uiState: StateFlow<ProfileUiState> = _uiState.asStateFlow()\n\n    fun rename(name: String) { _uiState.update { it.copy(name = name) } }\n}"
        },
        {
          "title": "Separate data access behind a repository",
          "notes": "A repository gives the UI a stable interface while hiding whether data comes from a database, network, or both. Keep the source-of-truth policy in this layer.",
          "code": "interface ProfileRepository {\n    fun observeProfile(id: String): Flow<Profile>\n    suspend fun save(profile: Profile)\n}"
        },
        {
          "title": "Persist structured data with Room",
          "notes": "Room maps Kotlin data models to SQLite tables and generates implementations for annotated DAOs. Use suspend functions or Flow for asynchronous database access.",
          "code": "@Entity\ndata class Note(@PrimaryKey val id: String, val text: String)\n\n@Dao\ninterface NoteDao {\n    @Query(\"SELECT * FROM Note ORDER BY id\")\n    fun observeAll(): Flow<List<Note>>\n}"
        },
        {
          "title": "Define destinations with Navigation Compose",
          "notes": "A NavHost maps typed or string routes to composable destinations. Pass stable identifiers between screens and reload the full model from the data layer.",
          "code": "NavHost(navController, startDestination = \"home\") {\n    composable(\"home\") { HomeScreen(onOpen = { id -> navController.navigate(\"profile/$id\") }) }\n    composable(\"profile/{id}\") { entry ->\n        ProfileRoute(entry.arguments?.getString(\"id\"))\n    }\n}"
        }
      ],
      "sources": [
        "https://developer.android.com/topic/architecture",
        "https://developer.android.com/topic/architecture/data-layer",
        "https://developer.android.com/training/data-storage/room",
        "https://developer.android.com/develop/ui/compose/navigation"
      ]
    },
    {
      "version": "Platform integration and quality",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Request permissions in context",
          "notes": "Request a dangerous runtime permission when the user invokes the related feature. Explain why it is needed and handle denial without crashing or blocking unrelated functionality.",
          "code": "val requestPermission = rememberLauncherForActivityResult(\n    ActivityResultContracts.RequestPermission()\n) { granted ->\n    if (granted) startCamera() else showPermissionHelp()\n}\n\nButton(onClick = { requestPermission.launch(Manifest.permission.CAMERA) }) {\n    Text(\"Open camera\")\n}"
        },
        {
          "title": "Schedule deferrable background work",
          "notes": "WorkManager persists deferrable work across process restarts and can apply constraints such as network availability. Do not use it for immediate foreground interactions.",
          "code": "val request = OneTimeWorkRequestBuilder<UploadWorker>()\n    .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())\n    .build()\nWorkManager.getInstance(context).enqueue(request)"
        },
        {
          "title": "Test Compose UI behavior",
          "notes": "Compose UI tests find nodes by semantics, perform user actions, and assert the visible result instead of depending on implementation details.",
          "code": "@get:Rule val compose = createComposeRule()\n\n@Test fun counterIncrements() {\n    compose.setContent { Counter() }\n    compose.onNodeWithText(\"Count: 0\").performClick()\n    compose.onNodeWithText(\"Count: 1\").assertExists()\n}"
        },
        {
          "title": "Respect lifecycle-aware work",
          "notes": "Collect lifecycle-aware state in the UI and use lifecycle-aware APIs for work tied to a screen. Long-running or deferrable work belongs in WorkManager.",
          "code": "lifecycleScope.launch {\n    repeatOnLifecycle(Lifecycle.State.STARTED) {\n        viewModel.uiState.collect { state -> render(state) }\n    }\n}"
        }
      ],
      "sources": [
        "https://developer.android.com/training/permissions/requesting",
        "https://developer.android.com/develop/background-work/background-tasks/persistent",
        "https://developer.android.com/develop/ui/compose/testing",
        "https://developer.android.com/topic/libraries/architecture/lifecycle"
      ]
    }
  ]
};

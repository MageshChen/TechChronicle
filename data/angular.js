window.DATA = window.DATA || {};
DATA["angular"] = {
  "name": "Angular",
  "releases": [
    {
      "version": "6",
      "date": "unknown",
      "releaseMonth": "2018-05",
      "lts": false,
      "changes": [
        {
          "title": "ng update",
          "notes": "The CLI can run migrations supplied by packages.",
          "code": "ng update @angular/core @angular/cli",
          "type": "added",
          "topics": [
            "ng update"
          ]
        },
        {
          "title": "ng add",
          "notes": "Package schematics can install and configure features.",
          "code": "ng add @angular/material",
          "type": "added",
          "topics": [
            "ng add"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/version-6-of-angular-now-available-cc56b0efa7a4"
      ],
      "versionOrder": 1
    },
    {
      "version": "7",
      "date": "unknown",
      "releaseMonth": "2018-10",
      "lts": false,
      "changes": [
        {
          "title": "Virtual scrolling",
          "notes": "The CDK renders the visible portion of long lists.",
          "code": "",
          "type": "added",
          "topics": [
            "Virtual scrolling"
          ]
        },
        {
          "title": "Drag and drop",
          "notes": "The CDK added directives and helpers for rearranging lists.",
          "code": "",
          "type": "added",
          "topics": [
            "Drag and drop"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/version-7-of-angular-cli-prompts-virtual-scroll-drag-and-drop-and-more-c594e22e7b8c"
      ],
      "versionOrder": 2
    },
    {
      "version": "8",
      "date": "unknown",
      "releaseMonth": "2019-05",
      "lts": false,
      "changes": [
        {
          "title": "Differential loading",
          "notes": "The CLI could emit modern and legacy bundles for browsers with different capabilities.",
          "code": "",
          "type": "added",
          "topics": [
            "Differential loading"
          ]
        },
        {
          "title": "Builder APIs",
          "notes": "Custom builders can integrate with CLI build and test commands.",
          "code": "",
          "type": "added",
          "topics": [
            "Builder APIs"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/version-8-of-angular-smaller-bundles-cli-apis-and-alignment-with-the-ecosystem-af0261112a27"
      ],
      "versionOrder": 3
    },
    {
      "version": "9",
      "date": "unknown",
      "releaseMonth": "2020-02",
      "lts": false,
      "changes": [
        {
          "title": "Ivy default",
          "notes": "The Ivy compiler and runtime became the default.",
          "code": "",
          "type": "changed",
          "topics": [
            "Ivy default"
          ]
        },
        {
          "title": "Template checking",
          "notes": "Ivy improved template type checking and diagnostic messages.",
          "code": "",
          "type": "changed",
          "topics": [
            "Template checking"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/version-9-of-angular-now-available-project-ivy-has-arrived-23c97b63cfa3"
      ],
      "versionOrder": 4
    },
    {
      "version": "10",
      "date": "unknown",
      "releaseMonth": "2020-06",
      "lts": false,
      "changes": [
        {
          "title": "Date range picker",
          "notes": "Angular Material added components for choosing a date range.",
          "code": "",
          "type": "added",
          "topics": [
            "Date range picker"
          ]
        },
        {
          "title": "Stricter projects",
          "notes": "New CLI workspaces offered stricter compiler settings.",
          "code": "",
          "type": "changed",
          "topics": [
            "Stricter projects"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/version-10-of-angular-now-available-78960babd41"
      ],
      "versionOrder": 5
    },
    {
      "version": "11",
      "date": "2020-11-12",
      "releaseMonth": "2020-11",
      "lts": false,
      "changes": [
        {
          "title": "Font inlining",
          "notes": "The CLI can inline external font CSS during builds to reduce requests.",
          "code": "",
          "type": "added",
          "topics": [
            "Font inlining"
          ]
        },
        {
          "title": "HMR",
          "notes": "The CLI exposes hot module replacement through ng serve.",
          "code": "ng serve --hmr",
          "type": "added",
          "topics": [
            "HMR"
          ]
        },
        {
          "title": "Component test harnesses",
          "notes": "Angular Material expanded harness coverage for interacting with components in tests.",
          "code": "",
          "type": "added",
          "topics": [
            "Component test harnesses"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/version-11-of-angular-now-available-74721b7952f7"
      ],
      "versionOrder": 6
    },
    {
      "version": "12",
      "date": "2021-05",
      "releaseMonth": "2021-05",
      "lts": false,
      "changes": [
        {
          "title": "View Engine deprecation",
          "notes": "View Engine was deprecated as Angular moved fully toward Ivy.",
          "code": "",
          "type": "changed",
          "topics": [
            "View Engine deprecation"
          ]
        },
        {
          "title": "CLI build defaults",
          "notes": "New projects use stricter settings and production builds by default.",
          "code": "",
          "type": "changed",
          "topics": [
            "CLI build defaults"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/angular-v12-is-now-available-32ed51fbfd49"
      ],
      "versionOrder": 7
    },
    {
      "version": "13",
      "date": "2021-11",
      "releaseMonth": "2021-11",
      "lts": false,
      "changes": [
        {
          "title": "View Engine removal",
          "notes": "Angular removed View Engine. Libraries and applications need compatible Ivy tooling.",
          "code": "",
          "type": "removed",
          "topics": [
            "View Engine removal"
          ]
        },
        {
          "title": "Component creation",
          "notes": "The createComponent API can accept a component class directly.",
          "code": "",
          "type": "added",
          "topics": [
            "Component creation"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/angular-v13-is-now-available-cce66f7bc296"
      ],
      "versionOrder": 8
    },
    {
      "version": "14",
      "date": "2022-06",
      "releaseMonth": "2022-06",
      "lts": false,
      "changes": [
        {
          "title": "Typed reactive forms",
          "notes": "Reactive forms gained stronger TypeScript types. Untyped form classes support incremental migration.",
          "code": "",
          "type": "added",
          "topics": [
            "Typed reactive forms"
          ]
        },
        {
          "title": "Standalone components",
          "notes": "Standalone APIs entered developer preview.",
          "code": "",
          "type": "preview",
          "topics": [
            "Standalone components"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/angular-v14-is-now-available-391a6db736af"
      ],
      "versionOrder": 9
    },
    {
      "version": "15",
      "date": "2022-11",
      "releaseMonth": "2022-11",
      "lts": false,
      "changes": [
        {
          "title": "Standalone APIs",
          "notes": "Standalone components, directives and pipes became stable.",
          "code": "",
          "type": "changed",
          "topics": [
            "Standalone APIs"
          ]
        },
        {
          "title": "Functional router configuration",
          "notes": "The router can be configured with provideRouter and a route list.",
          "code": "provideRouter([{ path: '', component: HomeComponent }])",
          "type": "added",
          "topics": [
            "Functional router configuration"
          ]
        }
      ],
      "sources": [
        "https://blog.angular.dev/angular-v15-is-now-available-df7be7f2f4c8"
      ],
      "versionOrder": 10
    },
    {
      "version": "16",
      "date": "2023-05-03",
      "releaseMonth": "2023-05",
      "lts": false,
      "changes": [
        {
          "title": "Signals",
          "notes": "Signals hold reactive values and notify consumers when their value changes.",
          "code": "import {signal, computed} from \"@angular/core\";\nconst count = signal(1);\nconst doubled = computed(() => count() * 2);",
          "type": "added"
        },
        {
          "title": "RxJS interop",
          "notes": "The interop package provides helpers for converting between signals and observables.",
          "code": "",
          "type": "preview"
        }
      ],
      "sources": [
        "https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d"
      ],
      "versionOrder": 11
    },
    {
      "version": "17",
      "versionOrder": 12,
      "date": "2023-11-08",
      "releaseMonth": "2023-11",
      "lts": false,
      "changes": [
        {
          "title": "Built-in control flow",
          "type": "preview",
          "notes": "Templates can use @if and @for blocks. This release introduced them as a developer preview.",
          "code": "@if (items.length) {\n  @for (item of items; track item.id) { <p>{{ item.name }}</p> }\n}"
        },
        {
          "title": "Deferred views",
          "type": "preview",
          "notes": "The @defer block can load eligible template dependencies when a trigger occurs.",
          "code": "@defer (on viewport) { <app-chart /> } @placeholder { <p>Chart</p> }"
        },
        {
          "title": "Application builder",
          "type": "changed",
          "notes": "New projects use the newer application build system based on esbuild and Vite.",
          "code": ""
        }
      ],
      "sources": [
        "https://blog.angular.dev/introducing-angular-v17-4d7033312e4b"
      ]
    },
    {
      "version": "18",
      "versionOrder": 13,
      "date": "2024-05-22",
      "releaseMonth": "2024-05",
      "lts": false,
      "changes": [
        {
          "title": "Zoneless change detection",
          "type": "preview",
          "notes": "Experimental zoneless support allows applications to explore change detection without Zone.js.",
          "code": ""
        },
        {
          "title": "Signal inputs",
          "type": "preview",
          "notes": "Signal-based inputs provide reactive access to component inputs.",
          "code": "import {input} from \"@angular/core\";\n// Inside a component class\nname = input.required<string>();"
        },
        {
          "title": "Hydration improvements",
          "type": "changed",
          "notes": "Hydration gained support for additional server-rendered cases, including event replay.",
          "code": ""
        }
      ],
      "sources": [
        "https://blog.angular.dev/angular-v18-is-now-available-e79d5ac0affe"
      ]
    },
    {
      "version": "19",
      "versionOrder": 14,
      "date": "2024-11-19",
      "releaseMonth": "2024-11",
      "lts": false,
      "changes": [
        {
          "title": "Standalone by default",
          "type": "changed",
          "notes": "Components, directives and pipes are standalone by default. NgModule declarations need standalone: false.",
          "code": ""
        },
        {
          "title": "Incremental hydration",
          "type": "preview",
          "notes": "Incremental hydration entered developer preview, allowing parts of a server-rendered page to hydrate on triggers.",
          "code": ""
        },
        {
          "title": "Signal inputs and queries",
          "type": "added",
          "notes": "Signal-based inputs, queries and outputs reached production-ready status.",
          "code": ""
        }
      ],
      "sources": [
        "https://blog.angular.dev/meet-angular-v19-7b29dfd05b84"
      ]
    },
    {
      "version": "20",
      "date": "2025-05-28",
      "releaseMonth": "2025-05",
      "lts": false,
      "changes": [
        {
          "title": "Stable signal APIs",
          "notes": "Several signal APIs, including effect, input and view queries, reached stable status.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "Zoneless preview",
          "notes": "Zoneless change detection moved to developer preview in the initial v20 release.",
          "code": "",
          "type": "preview"
        }
      ],
      "sources": [
        "https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301"
      ],
      "versionOrder": 15
    },
    {
      "version": "21",
      "date": "unknown",
      "releaseMonth": "2025-11",
      "lts": false,
      "changes": [
        {
          "title": "Signal Forms",
          "notes": "Signal Forms introduce a reactive forms API based on signals. Consult the release guide for its maturity.",
          "code": "",
          "type": "preview"
        },
        {
          "title": "Angular Aria",
          "notes": "Angular Aria introduces accessibility-focused UI patterns in developer preview.",
          "code": "",
          "type": "preview"
        }
      ],
      "sources": [
        "https://blog.angular.dev/announcing-angular-v21-57946c34f14b"
      ],
      "versionOrder": 16
    },
    {
      "version": "22",
      "date": "2026-06-03",
      "releaseMonth": "2026-06",
      "lts": false,
      "changes": [
        {
          "title": "Angular Aria stable",
          "notes": "Angular Aria's accessible UI patterns and test harnesses are stable for production use, with styles and business logic remaining under application control.",
          "code": "",
          "type": "changed"
        },
        {
          "title": "Signal Forms stable",
          "notes": "Signal Forms combine reactive, typed form state with signal-based APIs and custom validation. The Angular v22 release marks the API production-ready.",
          "code": "import { signal } from \"@angular/core\";\nimport { form, required } from \"@angular/forms/signals\";\n\nconst payment = signal({ paymentType: \"\", amount: 0 });\nconst paymentForm = form(payment, schema => {\n  required(schema.paymentType, { message: \"Choose a payment type\" });\n});",
          "type": "added"
        },
        {
          "title": "Asynchronous reactivity APIs stable",
          "notes": "resource and httpResource bring asynchronous loading into signal-based state, with status and value APIs that can drive templates without manual subscription bookkeeping.",
          "code": "import { computed, resource, signal } from \"@angular/core\";\n\nconst city = signal(\"Chicago\");\nconst weather = resource({\n  params: () => ({ city: city() }),\n  loader: ({ params }) => fetchWeather(params.city)\n});\nconst temperature = computed(() =>\n  weather.hasValue() ? weather.value().temperature : \"Loading...\"\n);",
          "type": "added"
        }
      ],
      "sources": [
        "https://blog.angular.dev/announcing-angular-v22-c52bb83a4664"
      ],
      "versionOrder": 17
    }
  ]
};

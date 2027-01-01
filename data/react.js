window.DATA = window.DATA || {};
DATA["react"] = {
  "name": "React",
  "releases": [
    {
      "version": "16.0",
      "date": "2017-09",
      "releaseMonth": "2017-09",
      "lts": false,
      "changes": [
        {
          "title": "Error boundaries",
          "notes": "Class components can catch rendering errors in descendant components and show fallback UI.",
          "code": "class Boundary extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? null : this.props.children; }\n}",
          "type": "added",
          "topics": [
            "Error boundaries"
          ]
        }
      ],
      "sources": [
        "https://legacy.reactjs.org/blog/2017/07/26/error-handling-in-react-16.html"
      ],
      "versionOrder": 1
    },
    {
      "version": "16.8.0",
      "date": "2019-02-06",
      "releaseMonth": "2019-02",
      "lts": false,
      "changes": [
        {
          "title": "Hooks",
          "notes": "Function components can use state and effects with Hooks. Call Hooks at the top level of a component or custom Hook.",
          "code": "import {useState} from \"react\";\nfunction Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}",
          "type": "added"
        }
      ],
      "sources": [
        "https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html"
      ],
      "versionOrder": 2
    },
    {
      "version": "17",
      "date": "unknown",
      "releaseMonth": "2020-10",
      "lts": false,
      "changes": [
        {
          "title": "Gradual upgrades",
          "notes": "React 17 focused on making it easier to run different React versions on the same page. Event delegation moved to the root container.",
          "code": "",
          "type": "changed"
        }
      ],
      "sources": [
        "https://react.dev/versions"
      ],
      "versionOrder": 3
    },
    {
      "version": "18",
      "versionOrder": 4,
      "date": "2022-03-29",
      "releaseMonth": "2022-03",
      "lts": false,
      "changes": [
        {
          "title": "Concurrent root",
          "type": "added",
          "notes": "createRoot enables the React 18 root API and supports concurrent features.",
          "code": "import {createRoot} from \"react-dom/client\";\ncreateRoot(document.getElementById(\"root\")).render(<App />);"
        },
        {
          "title": "Transitions",
          "type": "added",
          "notes": "A transition marks a state update as non-urgent so urgent interactions can remain responsive.",
          "code": "import {startTransition} from \"react\";\nstartTransition(() => setTab(\"results\"));"
        },
        {
          "title": "Automatic batching",
          "type": "changed",
          "notes": "With createRoot, updates from promises and timers can be batched together with other updates.",
          "code": ""
        },
        {
          "title": "Streaming server rendering",
          "type": "added",
          "notes": "The server renderer supports streaming with Suspense boundaries.",
          "code": ""
        }
      ],
      "sources": [
        "https://react.dev/blog/2022/03/29/react-v18"
      ]
    },
    {
      "version": "19",
      "versionOrder": 5,
      "date": "2024-12-05",
      "releaseMonth": "2024-12",
      "lts": false,
      "changes": [
        {
          "title": "Actions",
          "type": "added",
          "notes": "Async functions used in transitions can manage pending state and error handling around updates.",
          "code": ""
        },
        {
          "title": "use",
          "type": "added",
          "notes": "The use API reads supported resources such as a Promise during rendering.",
          "code": "import {use, Suspense} from \"react\";\nfunction Name({namePromise}) {\n  return <p>{use(namePromise)}</p>;\n}\n// Render Name inside a Suspense boundary."
        },
        {
          "title": "Form actions",
          "type": "added",
          "notes": "A form action can be a function. useActionState exposes its result and pending state.",
          "code": ""
        },
        {
          "title": "Optimistic updates",
          "type": "added",
          "notes": "useOptimistic presents a temporary state while an action is in progress.",
          "code": ""
        },
        {
          "title": "Ref as a prop",
          "type": "changed",
          "notes": "Function components can receive ref as a prop. Existing forwardRef usage remains supported.",
          "code": ""
        }
      ],
      "sources": [
        "https://react.dev/blog/2024/12/05/react-19"
      ]
    },
    {
      "version": "19.2",
      "date": "2025-10-01",
      "releaseMonth": "2025-10",
      "lts": false,
      "changes": [
        {
          "title": "Activity",
          "notes": "Activity can hide and preserve a subtree while managing its effects.",
          "code": "import {Activity} from \"react\";\n<Activity mode={visible ? \"visible\" : \"hidden\"}><Panel /></Activity>",
          "type": "added"
        },
        {
          "title": "Suspense reveals",
          "notes": "Server-rendered Suspense reveals can be batched briefly to align with client rendering.",
          "code": "",
          "type": "changed"
        }
      ],
      "sources": [
        "https://react.dev/blog/2025/10/01/react-19-2"
      ],
      "versionOrder": 6
    },
    {
      "version": "19.3",
      "date": "2026-09-09",
      "releaseMonth": "2026-09",
      "lts": false,
      "changes": [
        {
          "title": "ViewTransition",
          "notes": "ViewTransition integrates animated view transitions with React updates. Browser support affects the result.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Fragment refs",
          "notes": "A ref on a fragment exposes a FragmentInstance for supported operations on its children.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Animate UI updates with ViewTransition",
          "notes": "The stable ViewTransition component integrates React transitions with the browser View Transition API for enter, exit, update, and shared-element animations.",
          "code": "import { ViewTransition, startTransition, useState } from \"react\";\n\nfunction TogglePanel() {\n  const [visible, setVisible] = useState(false);\n  return <>\n    <button onClick={() => startTransition(() => setVisible(value => !value))}>\n      Toggle\n    </button>\n    {visible && <ViewTransition><section>Details</section></ViewTransition>}\n  </>;\n}",
          "type": "added"
        },
        {
          "title": "Tag transitions with their cause",
          "notes": "addTransitionType lets a ViewTransition choose animations based on why a state update happened, such as moving forward or backward in a carousel.",
          "code": "startTransition(() => {\n  addTransitionType(\"next\");\n  setCurrentSlide(index => index + 1);\n});",
          "type": "added"
        }
      ],
      "sources": [
        "https://react.dev/blog/2026/09/09/react-19-3"
      ],
      "versionOrder": 7
    }
  ]
};

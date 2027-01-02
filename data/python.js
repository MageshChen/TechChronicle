window.DATA = window.DATA || {};
DATA["python"] = {
  "name": "Python",
  "releases": [
    {
      "version": "3.0",
      "date": "2008-12-03",
      "releaseMonth": "2008-12",
      "lts": false,
      "changes": [
        {
          "title": "Print statement became a function",
          "type": "changed",
          "notes": "Python 3 replaced the print statement with the print() function. This makes printing an ordinary call with keyword options such as end= and file=; old print-statement syntax must be converted when moving to Python 3. The 2to3 tool can convert it automatically.",
          "code": "# Python 2: print \"count:\", 3\n# Python 3:\nprint(\"count:\", 3)\nprint(\"done\", end=\"\\n\")",
          "topics": [
            "print",
            "print()",
            "migration",
            "Python 2"
          ]
        },
        {
          "title": "Unicode text and bytes",
          "notes": "Text uses str and binary data uses bytes. Review boundaries where files or protocols encode text.",
          "code": "text = \"hello\"\nprint(text.encode(\"utf-8\"))",
          "type": "added"
        },
        {
          "title": "Core collections became lazy iterators",
          "type": "changed",
          "topics": [
            "iterators",
            "range",
            "map",
            "zip",
            "dictionary views"
          ],
          "code": "values = list(map(str, range(3)))\nprint(values)",
          "notes": "Several APIs that previously materialized lists now return iterators or live dictionary views. range, zip, map and filter avoid allocating a complete result up front; wrap the result in list() when a concrete list is required."
        },
        {
          "title": "Keyword-only arguments and extended unpacking",
          "type": "added",
          "topics": [
            "keyword-only",
            "nonlocal",
            "unpacking",
            "syntax"
          ],
          "code": "def describe(name, *, active=True):\n    return name, active\nfirst, *middle, last = range(4)\nprint(describe(\"Ada\"), middle)",
          "notes": "Python 3.0 added keyword-only parameters, nonlocal bindings, and extended iterable unpacking. These make function contracts and sequence destructuring more explicit."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.0.html",
        "https://www.python.org/download/releases/3.0/"
      ],
      "versionOrder": 1
    },
    {
      "version": "3.1",
      "date": "2009-06-27",
      "releaseMonth": "2009-06",
      "lts": false,
      "changes": [
        {
          "title": "Ordered dictionaries",
          "notes": "collections.OrderedDict retains insertion order and supports order-sensitive comparisons.",
          "code": "from collections import OrderedDict\nprint(OrderedDict([(\"a\", 1), (\"b\", 2)]))",
          "type": "added"
        },
        {
          "title": "Multiple context managers in one with statement",
          "type": "added",
          "topics": [
            "context manager",
            "with",
            "files"
          ],
          "code": "with open(\"input.txt\") as source, open(\"output.txt\", \"w\") as target:\n    target.write(source.read())",
          "notes": "A single with statement can manage several resources. Each manager is entered in order and exited when the block ends, which keeps paired file or resource operations concise."
        },
        {
          "title": "Shorter round-trip float representations",
          "type": "changed",
          "topics": [
            "float",
            "repr",
            "round trip"
          ],
          "code": "print(repr(1.1))\nprint(1.1 + 2.2 == 3.3)",
          "notes": "Float repr now uses a shortest decimal representation that converts back to the same binary float, so values such as 1.1 display more intuitively without changing their stored value."
        },
        {
          "topics": [
            "Counter",
            "collections",
            "frequency",
            "histogram"
          ],
          "type": "added",
          "code": "from collections import Counter\nprint(Counter(['red', 'blue', 'red']))",
          "title": "Counter for frequency tallies",
          "notes": "collections.Counter counts hashable items from an iterable or mapping and exposes the frequencies as a mapping-like object. It is useful for small histograms without writing a manual counting loop."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.1.html"
      ],
      "versionOrder": 2
    },
    {
      "version": "3.2",
      "date": "2011-02-20",
      "releaseMonth": "2011-02",
      "lts": false,
      "changes": [
        {
          "title": "Futures and executors",
          "notes": "concurrent.futures provides a common interface for submitting work to thread or process pools.",
          "code": "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor() as pool:\n    print(pool.submit(sum, [1, 2]).result())",
          "type": "added"
        },
        {
          "title": "Email APIs handle byte messages",
          "type": "added",
          "topics": [
            "email",
            "bytes",
            "MIME",
            "BytesParser"
          ],
          "code": "from email import policy\nfrom email.parser import BytesParser\nmessage = BytesParser(policy=policy.default).parsebytes(b\"Subject: Hello\\\\n\\\\nBody\")\nprint(message[\"subject\"])",
          "notes": "The email package gained byte-oriented parsing APIs for messages read from files or network protocols. This lets MIME parsing preserve the distinction between encoded bytes and decoded text."
        },
        {
          "topics": [
            "lru_cache",
            "functools",
            "memoization",
            "cache"
          ],
          "type": "added",
          "code": "from functools import lru_cache\n@lru_cache(maxsize=128)\ndef ways(n):\n    return 1 if n < 2 else ways(n - 1) + ways(n - 2)\nprint(ways(8), ways.cache_info().hits > 0)",
          "title": "Least-recently-used function cache",
          "notes": "functools.lru_cache memoizes calls with hashable arguments, bounded by a configurable maximum size. Cache statistics and cache_clear() help inspect or invalidate it."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.2.html"
      ],
      "versionOrder": 3
    },
    {
      "version": "3.3",
      "date": "2012-09-29",
      "releaseMonth": "2012-09",
      "lts": false,
      "changes": [
        {
          "title": "Yield from",
          "notes": "A generator can delegate iteration to another iterable with yield from.",
          "code": "def values():\n    yield from [1, 2, 3]\nprint(list(values()))",
          "type": "added"
        },
        {
          "title": "Namespace packages",
          "type": "added",
          "topics": [
            "namespace packages",
            "imports",
            "plugins"
          ],
          "code": "from pathlib import Path\n# namespace_pkg may be supplied by multiple import locations\nimport namespace_pkg\nprint(list(namespace_pkg.__path__))",
          "notes": "Packages can be spread across multiple directories without each portion containing an __init__.py file. This supports plugins and distributions that contribute to a shared package namespace."
        },
        {
          "title": "Standard library adds IP and XZ tools",
          "type": "added",
          "topics": [
            "ipaddress",
            "IPv4",
            "IPv6",
            "lzma",
            "faulthandler"
          ],
          "code": "import ipaddress\nnetwork = ipaddress.ip_network(\"192.0.2.0/24\")\nprint(network.num_addresses)",
          "notes": "The standard library added ipaddress for IPv4/IPv6 address and network objects, lzma for XZ/LZMA compression, and faulthandler for traceback dumps on faults and timeouts."
        },
        {
          "topics": [
            "ExitStack",
            "contextlib",
            "resources",
            "cleanup"
          ],
          "type": "added",
          "code": "from contextlib import ExitStack\nwith ExitStack() as stack:\n    handles = [stack.enter_context(open(name)) for name in filenames]\n    print(len(handles))",
          "title": "ExitStack for dynamic resource cleanup",
          "notes": "contextlib.ExitStack lets code enter a variable number of context managers and guarantees their cleanup in reverse order when the stack exits."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.3.html"
      ],
      "versionOrder": 4
    },
    {
      "version": "3.4",
      "date": "2014-03-16",
      "releaseMonth": "2014-03",
      "lts": false,
      "changes": [
        {
          "title": "Path objects",
          "notes": "pathlib introduces object-oriented paths for common filesystem operations.",
          "code": "from pathlib import Path\nprint(Path(\"notes.txt\").suffix)",
          "type": "added"
        },
        {
          "title": "Asyncio",
          "notes": "asyncio provides an event loop and primitives for asynchronous I/O.",
          "code": "",
          "type": "added"
        },
        {
          "title": "Enum and statistics modules",
          "type": "added",
          "topics": [
            "enum",
            "statistics",
            "standard library"
          ],
          "code": "from enum import Enum\nfrom statistics import mean\nclass State(Enum):\n    READY = \"ready\"\nprint(State.READY.value, mean([2, 4, 6]))",
          "notes": "enum provides named members for fixed sets of values, while statistics adds basic descriptive statistics operations to the standard library."
        },
        {
          "title": "Memory allocation tracing",
          "type": "added",
          "topics": [
            "tracemalloc",
            "memory",
            "allocation"
          ],
          "code": "import tracemalloc\ntracemalloc.start()\nitems = [bytes(100) for _ in range(10)]\ncurrent, peak = tracemalloc.get_traced_memory()\nprint(current <= peak)",
          "notes": "tracemalloc can record Python allocation traces and compare snapshots, helping explain where memory is being retained during a run."
        },
        {
          "topics": [
            "singledispatch",
            "functools",
            "generic function",
            "dispatch"
          ],
          "type": "added",
          "code": "from functools import singledispatch\n@singledispatch\ndef render(value):\n    return str(value)\n@render.register(int)\ndef _(value):\n    return 'number:' + str(value)\nprint(render(3))",
          "title": "Single-dispatch generic functions",
          "notes": "functools.singledispatch routes a function call based on the type of its first argument. Implementations can be registered for additional types without replacing the common function."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.4.html"
      ],
      "versionOrder": 5
    },
    {
      "version": "3.5",
      "date": "2015-09-13",
      "releaseMonth": "2015-09",
      "lts": false,
      "changes": [
        {
          "title": "Async and await",
          "notes": "Native coroutine syntax defines asynchronous functions. Await suspends until an awaitable completes.",
          "code": "import asyncio\nasync def main():\n    await asyncio.sleep(0)\n    print(\"done\")\nasyncio.get_event_loop().run_until_complete(main())",
          "type": "added"
        },
        {
          "title": "Dictionary unpacking",
          "notes": "Dictionary literals can combine mappings using ** unpacking.",
          "code": "print({**{\"a\": 1}, **{\"b\": 2}})",
          "type": "added"
        },
        {
          "title": "Type hints and zip applications",
          "type": "added",
          "topics": [
            "typing",
            "type hints",
            "zipapp"
          ],
          "code": "from typing import Sequence\ndef total(values: Sequence[int]) -> int:\n    return sum(values)\nprint(total([2, 3]))",
          "notes": "The typing module introduced standard annotations for documenting and checking types, while zipapp added a way to package Python applications as executable zip archives."
        },
        {
          "title": "Matrix multiplication operator",
          "type": "added",
          "topics": [
            "matrix multiplication",
            "operator",
            "PEP 465"
          ],
          "code": "class Matrix:\n    def __matmul__(self, other):\n        return \"product\"\nprint(Matrix() @ Matrix())",
          "notes": "The @ operator delegates to __matmul__ and gives numeric libraries a conventional syntax for matrix multiplication."
        },
        {
          "topics": [
            "subprocess.run",
            "subprocess",
            "processes"
          ],
          "type": "added",
          "code": "import subprocess\nresult = subprocess.run(['python', '-c', 'print(42)'], capture_output=True, text=True, check=True)\nprint(result.stdout.strip())",
          "title": "Simpler subprocess invocation",
          "notes": "subprocess.run provides a high-level way to start a command, wait for it, and inspect its return code and captured output. It replaces common Popen setup for one-shot commands."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.5.html"
      ],
      "versionOrder": 6
    },
    {
      "version": "3.6",
      "date": "2016-12-23",
      "releaseMonth": "2016-12",
      "lts": false,
      "changes": [
        {
          "title": "Formatted string literals",
          "notes": "An f-string evaluates expressions inside braces.",
          "code": "name = \"Ada\"\nprint(f\"Hello {name}\")",
          "type": "added"
        },
        {
          "title": "Variable annotations",
          "notes": "Variables can have annotations for tools to inspect. Python does not enforce their types at runtime.",
          "code": "count: int = 3",
          "type": "added"
        },
        {
          "title": "Asynchronous generators and comprehensions",
          "type": "added",
          "topics": [
            "async generators",
            "async comprehension",
            "async for"
          ],
          "code": "async def values():\n    for value in range(3):\n        yield value\n\nasync def collect():\n    return [value async for value in values()]",
          "notes": "Async generators can yield values from asynchronous functions, and async comprehensions consume asynchronous iterables inside async code."
        },
        {
          "title": "Path-like object protocol",
          "type": "added",
          "topics": [
            "path-like",
            "filesystem",
            "os.fspath",
            "pathlib"
          ],
          "code": "from pathlib import Path\nimport os\npath = Path(\"notes.txt\")\nprint(os.fspath(path))",
          "notes": "The filesystem path protocol lets objects expose a path through __fspath__. Standard-library path functions can accept these objects instead of requiring strings or bytes."
        },
        {
          "topics": [
            "numeric literals",
            "underscores",
            "readability"
          ],
          "type": "added",
          "code": "budget = 1_000_000\nmask = 0x_FF_FF\nprint(budget, mask)",
          "title": "Underscores in numeric literals",
          "notes": "Underscores can separate digits in integer, floating-point and base-prefixed literals for readability; the separators do not change the numeric value."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.6.html"
      ],
      "versionOrder": 7
    },
    {
      "version": "3.7",
      "date": "2018-06-27",
      "releaseMonth": "2018-06",
      "lts": false,
      "changes": [
        {
          "title": "Dataclasses",
          "notes": "The dataclass decorator generates common methods from annotated fields.",
          "code": "from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\nprint(Point(3))",
          "type": "added"
        },
        {
          "title": "Asyncio run",
          "notes": "asyncio.run manages the event loop for a top-level coroutine.",
          "code": "import asyncio\nasync def main(): return 42\nprint(asyncio.run(main()))",
          "type": "added"
        },
        {
          "title": "Context variables",
          "type": "added",
          "topics": [
            "contextvars",
            "asyncio",
            "context local"
          ],
          "code": "import contextvars\nrequest_id = contextvars.ContextVar(\"request_id\")\ntoken = request_id.set(\"req-42\")\nprint(request_id.get())\nrequest_id.reset(token)",
          "notes": "contextvars provides context-local state that works across asynchronous task switches, avoiding accidental sharing through ordinary thread-local storage."
        },
        {
          "title": "Breakpoint helper and ordered dictionaries",
          "type": "added",
          "topics": [
            "breakpoint",
            "dict order",
            "insertion order",
            "debugger"
          ],
          "code": "record = {\"first\": 1, \"second\": 2}\nprint(list(record))\n# breakpoint() invokes the configured debugger when needed",
          "notes": "breakpoint() provides a configurable entry point to the debugger. Python also made dictionary insertion-order preservation part of the language specification in this release."
        },
        {
          "topics": [
            "annotations",
            "forward references",
            "PEP 563",
            "typing"
          ],
          "type": "added",
          "code": "from __future__ import annotations\nfrom typing import List\ndef link(node: Node) -> List[Node]:\n    return []\nclass Node:\n    pass\nprint(link.__annotations__)",
          "title": "Postponed evaluation of annotations",
          "notes": "With the future import, annotations are stored in a string-like unevaluated form instead of immediately resolving every referenced name. This can help with forward references and reduce import-time work."
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.7.html"
      ],
      "versionOrder": 8
    },
    {
      "version": "3.8",
      "versionOrder": 9,
      "date": "2019-10-14",
      "releaseMonth": "2019-10",
      "lts": false,
      "changes": [
        {
          "title": "Assignment expressions",
          "type": "added",
          "notes": "The := operator assigns a value inside an expression. Parentheses make the assignment explicit in a condition.",
          "code": "if (size := len([1, 2, 3])) > 2:\n    print(size)"
        },
        {
          "title": "Positional-only parameters",
          "type": "added",
          "notes": "A slash in a function signature marks preceding parameters as positional-only.",
          "code": "def ratio(a, b, /):\n    return a / b\nprint(ratio(6, 3))"
        },
        {
          "title": "Cached properties",
          "type": "added",
          "notes": "cached_property computes a value on first access and stores it on the instance. Deleting the stored attribute allows it to be computed again.",
          "code": "from functools import cached_property\nclass Circle:\n    def __init__(self, r): self.r = r\n    @cached_property\n    def area(self): return 3.14159 * self.r ** 2\nprint(Circle(2).area)"
        },
        {
          "title": "ISO calendar constructors",
          "type": "added",
          "notes": "date.fromisocalendar constructs a date from ISO year, week and weekday.",
          "code": "from datetime import date\nprint(date.fromisocalendar(2020, 1, 1))"
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.8.html"
      ]
    },
    {
      "version": "3.9",
      "versionOrder": 10,
      "date": "2020-10-05",
      "releaseMonth": "2020-10",
      "lts": false,
      "changes": [
        {
          "title": "Dictionary merge",
          "type": "added",
          "notes": "The | operator creates a merged dictionary. Later values win for duplicate keys.",
          "code": "print({\"a\": 1} | {\"a\": 2, \"b\": 3})"
        },
        {
          "title": "Built-in generic types",
          "type": "added",
          "notes": "Built-in collections can be parameterized in type annotations.",
          "code": "def total(values: list[int]) -> int:\n    return sum(values)"
        },
        {
          "title": "ZoneInfo",
          "type": "added",
          "notes": "The zoneinfo module exposes IANA time zones. A system time-zone database or the tzdata package is needed.",
          "code": "from zoneinfo import ZoneInfo\nprint(ZoneInfo(\"Europe/Paris\"))"
        },
        {
          "title": "Topological sorting",
          "type": "added",
          "notes": "graphlib.TopologicalSorter orders nodes according to their dependencies. Cycles raise CycleError.",
          "code": "from graphlib import TopologicalSorter\nprint(list(TopologicalSorter({\"build\": {\"compile\"}}).static_order()))"
        },
        {
          "title": "PEG parser",
          "type": "changed",
          "notes": "CPython switched to a PEG parser, replacing the previous LL(1) parser. This allows more flexible grammar development.",
          "code": ""
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.9.html"
      ]
    },
    {
      "version": "3.10",
      "versionOrder": 11,
      "date": "2021-10-04",
      "releaseMonth": "2021-10",
      "lts": false,
      "changes": [
        {
          "title": "Structural pattern matching",
          "type": "added",
          "notes": "Match statements select a case by testing the structure of a value.",
          "code": "match [1, 2]:\n    case [a, b]: print(a + b)\n    case _: print(\"other\")"
        },
        {
          "title": "Union type syntax",
          "type": "added",
          "notes": "Types can be combined with | in annotations.",
          "code": "def label(value: int | str) -> str:\n    return str(value)"
        },
        {
          "title": "Strict zip",
          "type": "added",
          "notes": "zip(strict=True) raises ValueError when input lengths differ.",
          "code": "print(list(zip([1, 2], [3, 4], strict=True)))"
        },
        {
          "title": "Adjacent pairs",
          "type": "added",
          "notes": "itertools.pairwise yields overlapping pairs from an iterable.",
          "code": "from itertools import pairwise\nprint(list(pairwise([1, 2, 3])))"
        },
        {
          "title": "Precise line numbers",
          "type": "changed",
          "notes": "The interpreter provides more accurate line events for tracing tools. Code inspecting bytecode should use the updated line mapping APIs.",
          "code": ""
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.10.html"
      ]
    },
    {
      "version": "3.11",
      "versionOrder": 12,
      "date": "2022-10-24",
      "releaseMonth": "2022-10",
      "lts": false,
      "changes": [
        {
          "title": "Exception groups",
          "type": "added",
          "notes": "except* handles matching exceptions within a group.",
          "code": "try:\n    raise ExceptionGroup(\"group\", [ValueError(\"bad\")])\nexcept* ValueError as errors:\n    print(errors)"
        },
        {
          "title": "TOML parsing",
          "type": "added",
          "notes": "The standard library includes tomllib for reading TOML.",
          "code": "import tomllib\nprint(tomllib.loads(\"count = 3\"))"
        },
        {
          "title": "Fine-grained tracebacks",
          "type": "added",
          "notes": "Tracebacks can identify the expression responsible for an error more precisely.",
          "code": ""
        },
        {
          "title": "Task groups",
          "type": "added",
          "notes": "asyncio.TaskGroup waits for its tasks on exit and coordinates failures within the group.",
          "code": "import asyncio\nasync def main():\n    async with asyncio.TaskGroup() as group:\n        task = group.create_task(asyncio.sleep(0, result=42))\n    print(task.result())\nasyncio.run(main())"
        },
        {
          "title": "Exception notes",
          "type": "added",
          "notes": "BaseException.add_note attaches extra text that appears when the exception is formatted.",
          "code": "error = ValueError(\"Invalid value\")\nerror.add_note(\"While reading settings\")\nprint(error.__notes__)"
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.11.html"
      ]
    },
    {
      "version": "3.12",
      "versionOrder": 13,
      "date": "2023-10-02",
      "releaseMonth": "2023-10",
      "lts": false,
      "changes": [
        {
          "title": "Type parameter syntax",
          "type": "added",
          "notes": "Generic classes and functions can declare type parameters using brackets.",
          "code": "def first[T](items: list[T]) -> T:\n    return items[0]\nprint(first([1, 2]))"
        },
        {
          "title": "Type aliases",
          "type": "added",
          "notes": "The type statement creates a lazily evaluated type alias.",
          "code": "type Point = tuple[float, float]"
        },
        {
          "title": "F-string grammar",
          "type": "added",
          "notes": "F-strings support more expressions, including reuse of the enclosing quote style.",
          "code": "data = {\"name\": \"Ada\"}\nprint(f\"{data[\"name\"]}\")"
        },
        {
          "title": "distutils removed",
          "type": "removed",
          "notes": "The standard library no longer includes distutils. Projects relying on it need to update their build tooling.",
          "code": ""
        },
        {
          "title": "Comprehension inlining",
          "type": "changed",
          "notes": "CPython inlines list, set and dictionary comprehensions. Tracebacks and profiling no longer show a separate comprehension frame.",
          "code": ""
        },
        {
          "title": "Override annotation",
          "type": "added",
          "notes": "typing.override marks a method intended to override a base class method. Type checkers can flag mismatches.",
          "code": "from typing import override\nclass Base:\n    def value(self): return 1\nclass Child(Base):\n    @override\n    def value(self): return 2"
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.12.html"
      ]
    },
    {
      "version": "3.13",
      "versionOrder": 14,
      "date": "2024-10-07",
      "releaseMonth": "2024-10",
      "lts": false,
      "changes": [
        {
          "title": "Free-threaded CPython",
          "type": "preview",
          "notes": "An experimental build can run with the global interpreter lock disabled. Extension compatibility matters.",
          "code": ""
        },
        {
          "title": "Copy replacement",
          "type": "added",
          "notes": "copy.replace creates a modified copy of supported objects such as dataclass instances.",
          "code": "from dataclasses import dataclass\nfrom copy import replace\n@dataclass\nclass Point:\n    x: int\nprint(replace(Point(1), x=2))"
        },
        {
          "title": "Legacy modules removed",
          "type": "removed",
          "notes": "Modules deprecated under PEP 594, including cgi and telnetlib, were removed. Review imports when upgrading.",
          "code": ""
        },
        {
          "title": "Queue shutdown",
          "type": "added",
          "notes": "Queue.shutdown prevents new items from being added and signals waiting callers when the queue is exhausted.",
          "code": "from queue import Queue, ShutDown\nq = Queue()\nq.put(1)\nq.shutdown()\nprint(q.get())\ntry: q.get()\nexcept ShutDown: print(\"finished\")"
        },
        {
          "title": "Interactive interpreter",
          "type": "changed",
          "notes": "The default REPL gained multiline editing and interactive help features. Availability depends on the terminal environment.",
          "code": ""
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.13.html"
      ]
    },
    {
      "version": "3.14",
      "versionOrder": 15,
      "date": "2025-10-07",
      "releaseMonth": "2025-10",
      "lts": false,
      "changes": [
        {
          "title": "Template strings",
          "type": "added",
          "notes": "Template literals expose text and interpolated values to a processor instead of immediately producing a string.",
          "code": "from string.templatelib import Template\nvalue = 42\nt = t\"Value: {value}\"\nprint(t.strings)"
        },
        {
          "title": "Deferred annotations",
          "type": "added",
          "notes": "Annotations are evaluated lazily by default. Code inspecting annotations may need the annotationlib module.",
          "code": ""
        },
        {
          "title": "Multiple interpreters",
          "type": "added",
          "notes": "concurrent.interpreters exposes multiple interpreters through a standard library API.",
          "code": ""
        },
        {
          "title": "Zstandard support",
          "type": "added",
          "notes": "compression.zstd provides compression and decompression support.",
          "code": "from compression import zstd\nprint(zstd.decompress(zstd.compress(b\"hello\")))"
        },
        {
          "title": "Path copying and moving",
          "type": "added",
          "notes": "Path now offers copy, copy_into, move and move_into methods for files and directory trees.",
          "code": "from pathlib import Path\n# Copy an existing file to a new destination.\nPath(\"notes.txt\").copy(\"notes-copy.txt\")"
        },
        {
          "title": "Path information cache",
          "type": "added",
          "notes": "The info attribute exposes cached file type information, especially for paths returned by iterdir.",
          "code": "from pathlib import Path\nfor item in Path(\".\").iterdir():\n    print(item.name, item.info.is_dir())"
        }
      ],
      "sources": [
        "https://docs.python.org/3/whatsnew/3.14.html"
      ]
    },
    {
      "version": "3.15",
      "versionOrder": 16,
      "date": "2026-10-09",
      "releaseMonth": "2026-10",
      "lts": false,
      "changes": [
        {
          "title": "Explicit lazy imports",
          "type": "added",
          "notes": "The lazy import form defers loading a module until its name is first used, helping large applications reduce startup work without moving imports into function bodies.",
          "code": "lazy import json\n\nprint(\"Starting up\")\npayload = json.loads('{\"ready\": true}')\nprint(payload[\"ready\"])"
        },
        {
          "title": "Built-in immutable mappings",
          "type": "added",
          "notes": "The new frozendict built-in provides an immutable mapping for values that should not be changed after construction.",
          "code": "settings = frozendict({\"retries\": 3})\nprint(settings[\"retries\"])"
        },
        {
          "title": "UTF-8 is the default text encoding",
          "type": "changed",
          "notes": "Text files now default to UTF-8 rather than the platform locale, reducing cross-platform surprises. Specify an encoding explicitly when a protocol or legacy file requires one.",
          "code": "from pathlib import Path\n\ntext = Path(\"notes.txt\").read_text()\nprint(text)"
        },
        {
          "title": "Unpack iterables in comprehensions",
          "type": "added",
          "notes": "Comprehensions support unpacking forms that make it easier to transform nested iterable data. Check the 3.15 language reference when migrating syntax-heavy code.",
          "code": ""
        },
        {
          "title": "Profiling support",
          "type": "added",
          "notes": "Python adds a dedicated profiling package and the Tachyon statistical sampling profiler for performance investigations.",
          "code": ""
        }
      ],
      "sources": [
        "https://docs.python.org/3.15/whatsnew/3.15.html",
        "https://www.python.org/downloads/"
      ]
    }
  ]
};

(function () {
  const topic = (title, notes, code) => ({ title, notes, code });
  const group = (version, changes, sources) => ({ version, changes, sources });
  const extend = (key, groups) => {
    const guide = DATA[key];
    if (!guide || guide.kind !== "guide" || !Array.isArray(guide.releases)) {
      throw new Error(`Cannot extend missing concept guide: ${key}.`);
    }
    let order = Math.max(0, ...guide.releases.map(release => release.versionOrder || 0));
    for (const item of groups) {
      order += 1;
      guide.releases.push({
        version: item.version,
        versionOrder: order,
        date: "unknown",
        releaseMonth: `${item.changes.length} topics`,
        changes: item.changes,
        sources: item.sources
      });
    }
  };

  extend("pythonGuide", [
    group("Classes and the Python object model", [
      topic("Validate values with a property", "A property keeps an invariant at the point where an attribute changes. Prefer a plain attribute when validation or derived behavior is not needed.", `class Temperature:
    def __init__(self, celsius: float) -> None:
        self.celsius = celsius

    @property
    def celsius(self) -> float:
        return self._celsius

    @celsius.setter
    def celsius(self, value: float) -> None:
        if value < -273.15:
            raise ValueError("below absolute zero")
        self._celsius = value`),
      topic("Use a class method as a named constructor", "A class method receives the class and is useful for alternate construction paths. Keep the constructor's invariant consistent across factories.", `class User:
    def __init__(self, email: str) -> None:
        self.email = email

    @classmethod
    def from_record(cls, row: dict[str, str]) -> "User":
        return cls(row["email"])`),
      topic("Prefer composition for collaborators", "Composition makes dependencies explicit and lets tests substitute a small fake. Keep the object responsible for coordinating its collaborators.", `class Checkout:
    def __init__(self, inventory, payments) -> None:
        self.inventory = inventory
        self.payments = payments

    def buy(self, sku: str) -> None:
        self.inventory.reserve(sku)
        self.payments.charge(sku)`),
      topic("Understand cooperative inheritance", "When multiple inheritance is justified, super() follows the method resolution order. Every class in the chain must use compatible method signatures.", `class Audited:
    def save(self):
        print("audit")
        return super().save()

class Repository:
    def save(self):
        return "saved"`)
    ], ["https://docs.python.org/3/tutorial/classes.html", "https://docs.python.org/3/reference/datamodel.html"]),
    group("Collections and iteration", [
      topic("Count values with Counter", "Counter is a dict subclass designed for frequency counts. Use most_common only when ranking is needed, since it sorts the results.", `from collections import Counter

counts = Counter(["red", "blue", "red"])
print(counts["red"])
print(counts.most_common(1))`),
      topic("Build grouped indexes with defaultdict", "defaultdict creates a missing value through its factory. Use it for accumulation, but use an ordinary dict when a missing key is an error.", `from collections import defaultdict

by_team = defaultdict(list)
for employee in employees:
    by_team[employee.team].append(employee.name)`),
      topic("Use deque for a work queue", "deque supports efficient appends and removals at both ends. A bounded deque discards older items when its maximum length is reached.", `from collections import deque

pending = deque(["first", "second"])
pending.append("third")
current = pending.popleft()`),
      topic("Compose iterators with itertools", "itertools provides lazy building blocks for grouping, pairing, and consuming streams. groupby groups adjacent equal keys, so sort first when global grouping is required.", `from itertools import groupby

records = sorted(records, key=lambda row: row["team"])
for team, rows in groupby(records, key=lambda row: row["team"]):
    print(team, list(rows))`)
    ], ["https://docs.python.org/3/library/collections.html", "https://docs.python.org/3/library/itertools.html"]),
    group("Typing and API contracts", [
      topic("Describe structural interfaces with Protocol", "A Protocol defines the operations a value must support without requiring inheritance. Static type checkers can verify compatible implementations.", `from typing import Protocol

class Reader(Protocol):
    def read(self, size: int = -1) -> bytes: ...

def first_byte(source: Reader) -> int:
    return source.read(1)[0]`),
      topic("Write a reusable generic function", "Type variables relate input and output types so a helper preserves useful type information instead of collapsing to object.", `from collections.abc import Sequence
from typing import TypeVar

T = TypeVar("T")
def first(values: Sequence[T]) -> T:
    return values[0]`),
      topic("Model JSON-shaped data with TypedDict", "TypedDict documents expected keys for static analysis; it does not validate data at runtime. Parse and validate untrusted input at the boundary.", `from typing import TypedDict

class UserPayload(TypedDict):
    id: int
    email: str

def welcome(user: UserPayload) -> str:
    return "Welcome " + user["email"]`),
      topic("Narrow unions with explicit checks", "A tagged union makes valid states explicit. Check the discriminator before accessing fields that exist only on one variant.", `from typing import Literal, TypedDict

class Ok(TypedDict):
    kind: Literal["ok"]
    value: int

class Failed(TypedDict):
    kind: Literal["error"]
    message: str`)
    ], ["https://docs.python.org/3/library/typing.html", "https://typing.python.org/en/latest/spec/index.html"]),
    group("Modules, environments, and packaging", [
      topic("Isolate dependencies in a virtual environment", "A virtual environment separates project packages from the interpreter's global packages. Recreate it from declared dependencies instead of copying the environment directory.", `python -m venv .venv
# Activate the environment for your shell.
python -m pip install -r requirements.txt`),
      topic("Declare project metadata in pyproject.toml", "pyproject.toml is the standard home for build-system and project metadata. Pin or constrain dependencies deliberately for the application's compatibility policy.", `[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "weather-client"
version = "0.1.0"
requires-python = ">=3.11"`),
      topic("Use a package with explicit exports", "A package separates modules by responsibility. Keep imports acyclic and expose a small public API rather than importing every internal module.", `# weather_client/__init__.py
from .client import WeatherClient

__all__ = ["WeatherClient"]`),
      topic("Build and install a wheel", "Build artifacts from the project metadata and test the wheel in a clean environment. A wheel is the installable distribution, not the development environment.", `python -m pip install build
python -m build
python -m pip install dist/weather_client-0.1.0-py3-none-any.whl`)
    ], ["https://docs.python.org/3/library/venv.html", "https://packaging.python.org/en/latest/tutorials/packaging-projects/", "https://packaging.python.org/en/latest/guides/writing-pyproject-toml/"]),
    group("Exceptions, resources, and logging", [
      topic("Define a domain-specific exception", "A narrow custom exception lets callers recover from a known domain failure without catching unrelated programming errors.", `class InsufficientFundsError(Exception):
    pass

def withdraw(balance: int, amount: int) -> int:
    if amount > balance:
        raise InsufficientFundsError("balance is too low")
    return balance - amount`),
      topic("Preserve the original cause", "Exception chaining keeps the lower-level failure available for diagnosis while presenting a meaningful domain-level error to the caller.", `try:
    config = load_config(path)
except OSError as error:
    raise RuntimeError("Could not load application config") from error`),
      topic("Manage multiple resources with ExitStack", "ExitStack registers cleanup as resources are acquired, which is useful when the number of context managers is dynamic.", `from contextlib import ExitStack

with ExitStack() as stack:
    files = [stack.enter_context(path.open()) for path in paths]
    contents = [file.read() for file in files]`),
      topic("Log structured context without printing secrets", "Use the logging module so deployments can control levels and handlers. Keep credentials and sensitive personal data out of log fields.", `import logging

logger = logging.getLogger(__name__)
logger.info("payment completed", extra={"order_id": order_id})
logger.warning("retrying request", extra={"attempt": attempt})`)
    ], ["https://docs.python.org/3/library/exceptions.html", "https://docs.python.org/3/library/contextlib.html", "https://docs.python.org/3/library/logging.html"]),
    group("Testing and code quality", [
      topic("Parameterize behavior tests with pytest", "Parameterized cases exercise the same contract against several inputs. Keep each case readable and include boundary values.", `import pytest

@pytest.mark.parametrize(("value", "expected"), [(0, 0), (5, 10), (-2, -4)])
def test_double(value, expected):
    assert double(value) == expected`),
      topic("Use fixtures for controlled setup", "Fixtures centralize repeatable setup and teardown. Keep them narrowly scoped so a test's dependencies remain obvious.", `import pytest

@pytest.fixture
def temporary_store(tmp_path):
    return Store(tmp_path / "items.json")

def test_store_starts_empty(temporary_store):
    assert temporary_store.list_items() == []`),
      topic("Mock an external boundary, not core behavior", "Patch the name where the code under test looks it up. Use a spec or autospec so the mock follows the real interface.", `from unittest.mock import patch

@patch("app.service.fetch_profile", autospec=True)
def test_service_formats_profile(fetch_profile):
    fetch_profile.return_value = {"name": "Ada"}
    assert ProfileService().label("42") == "Ada"`),
      topic("Check invariants with property-based tests", "Property-based tools generate many inputs from a strategy. Assert a stable rule rather than repeating a few hand-picked examples.", `from hypothesis import given
from hypothesis import strategies as st

@given(st.integers())
def test_encode_decode_round_trip(value):
    assert decode(encode(value)) == value`)
    ], ["https://docs.pytest.org/en/stable/how-to/parametrize.html", "https://docs.pytest.org/en/stable/how-to/fixtures.html", "https://docs.python.org/3/library/unittest.mock.html", "https://hypothesis.readthedocs.io/en/latest/"]),
    group("Async I/O and concurrency", [
      topic("Run related coroutines in a TaskGroup", "TaskGroup gives child tasks a structured lifetime: leaving the block waits for them and propagates failures. It requires Python 3.11 or newer.", `import asyncio

async def main():
    async with asyncio.TaskGroup() as tasks:
        tasks.create_task(fetch("catalog"))
        tasks.create_task(fetch("inventory"))

asyncio.run(main())`),
      topic("Bound an asynchronous operation with a timeout", "Timeouts prevent a stalled operation from holding resources indefinitely. Handle TimeoutError at a boundary that can provide a useful fallback or report failure.", `import asyncio

async def load_dashboard():
    try:
        async with asyncio.timeout(2):
            return await fetch_dashboard()
    except TimeoutError:
        return {"status": "temporarily unavailable"}`),
      topic("Move blocking I/O off the event loop", "asyncio.to_thread is suitable for blocking I/O libraries that do not provide async APIs. It does not make CPU-heavy Python code faster under the usual GIL.", `import asyncio

async def read_report(path):
    return await asyncio.to_thread(Path(path).read_text, encoding="utf-8")`),
      topic("Use a process pool for CPU-bound work", "A process pool can run CPU-bound Python functions in separate processes. Keep arguments serializable and protect the program entry point on platforms that spawn processes.", `from concurrent.futures import ProcessPoolExecutor

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        results = list(pool.map(expensive_transform, chunks))`)
    ], ["https://docs.python.org/3/library/asyncio-task.html", "https://docs.python.org/3/library/asyncio-dev.html", "https://docs.python.org/3/library/concurrent.futures.html"]),
    group("Web APIs and services", [
      topic("Declare a typed FastAPI endpoint", "FastAPI uses type declarations to parse and validate request data and to describe the API schema. Validate business rules separately from basic shape checks.", `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()
class Item(BaseModel):
    name: str
    quantity: int

@app.post("/items")
def create_item(item: Item):
    return {"name": item.name, "quantity": item.quantity}`),
      topic("Inject a service dependency", "Dependency injection keeps endpoint wiring separate from business logic and makes the service replaceable in tests.", `from fastapi import Depends

def get_catalog():
    return CatalogService()

@app.get("/items/{item_id}")
def read_item(item_id: str, catalog=Depends(get_catalog)):
    return catalog.get(item_id)`),
      topic("Set timeouts on outbound HTTP calls", "A timeout makes network failure bounded. Reuse an HTTP client where appropriate and handle status failures explicitly.", `import httpx

with httpx.Client(timeout=5.0) as client:
    response = client.get("https://api.example.test/status")
    response.raise_for_status()
    status = response.json()`),
      topic("Test an endpoint through its public interface", "TestClient exercises routing and request validation without starting a network server. Include failure cases as well as successful responses.", `from fastapi.testclient import TestClient

client = TestClient(app)
def test_create_item():
    response = client.post("/items", json={"name": "tea", "quantity": 2})
    assert response.status_code == 200
    assert response.json()["quantity"] == 2`)
    ], ["https://fastapi.tiangolo.com/tutorial/", "https://fastapi.tiangolo.com/tutorial/testing/", "https://www.python-httpx.org/advanced/timeouts/"]),
    group("Databases and persistence", [
      topic("Commit related writes atomically", "A transaction groups writes so they commit together or roll back on failure. Keep transactions short and avoid doing network calls while holding database locks.", `import sqlite3

with sqlite3.connect("app.db") as db:
    db.execute("UPDATE inventory SET quantity = quantity - 1 WHERE sku = ?", (sku,))
    db.execute("INSERT INTO orders (sku) VALUES (?)", (sku,))`),
      topic("Map rows by column name", "A row factory can make query results easier to read and less error-prone than positional indexing.", `import sqlite3

with sqlite3.connect("app.db") as db:
    db.row_factory = sqlite3.Row
    row = db.execute("SELECT id, email FROM users WHERE id = ?", (user_id,)).fetchone()
    print(row["email"])`),
      topic("Scope an SQLAlchemy session", "A session tracks a unit of work; close it at the end of that unit and commit only after all required changes succeed.", `from sqlalchemy.orm import Session

with Session(engine) as session:
    with session.begin():
        session.add(Order(customer_id=customer_id, total=total))`),
      topic("Evolve schemas with migrations", "Versioned migrations make schema changes reviewable and repeatable. Test both upgrade paths and any supported rollback strategy.", `# Create a migration from model metadata, then review it.
alembic revision --autogenerate -m "add order status"
alembic upgrade head`)
    ], ["https://docs.python.org/3/library/sqlite3.html", "https://docs.sqlalchemy.org/en/20/orm/session_basics.html", "https://alembic.sqlalchemy.org/en/latest/tutorial.html"]),
    group("Data science and numerical computing", [
      topic("Vectorize numeric operations with NumPy", "Array operations run over whole collections and avoid many Python-level loops. Check shape and dtype before combining arrays.", `import numpy as np

temperatures = np.array([18.0, 20.5, 23.0])
fahrenheit = temperatures * 9 / 5 + 32
print(fahrenheit.mean())`),
      topic("Inspect and filter tabular data with pandas", "Use explicit column selection and boolean masks to keep transformations readable and avoid processing unnecessary data.", `import pandas as pd

orders = pd.read_csv("orders.csv")
recent = orders.loc[orders["status"].eq("paid"), ["customer_id", "total"]]
print(recent.head())`),
      topic("Aggregate data with groupby", "groupby applies a function per key and returns a new result. Name output columns so downstream code has a clear schema.", `summary = (
    orders.groupby("customer_id", as_index=False)
    .agg(order_count=("id", "count"), revenue=("total", "sum"))
)`),
      topic("Handle missing values deliberately", "Missingness can mean different things; inspect it and choose an explicit policy rather than silently replacing all nulls.", `missing = frame.isna().sum()
clean = frame.dropna(subset=["customer_id"])
print(missing[missing > 0])`)
    ], ["https://numpy.org/doc/stable/user/absolute_beginners.html", "https://pandas.pydata.org/docs/user_guide/10min.html", "https://pandas.pydata.org/docs/user_guide/groupby.html"]),
    group("Command-line tools and automation", [
      topic("Parse command-line options with argparse", "argparse provides help and type conversion for a command-line interface. Validate cross-option rules after parsing.", `import argparse

parser = argparse.ArgumentParser()
parser.add_argument("--limit", type=int, default=100)
args = parser.parse_args()
if args.limit < 1:
    parser.error("--limit must be positive")`),
      topic("Create a reusable command entry point", "Keep command parsing separate from the main function so tests can call the application logic without simulating a shell.", `def main() -> int:
    args = parse_args()
    return run_import(args.source)

if __name__ == "__main__":
    raise SystemExit(main())`),
      topic("Run subprocesses without a shell", "Pass an argument list and check the exit status. Avoid shell=True for data that may contain user-controlled values.", `import subprocess

result = subprocess.run(
    ["git", "rev-parse", "--short", "HEAD"],
    check=True, capture_output=True, text=True
)
print(result.stdout.strip())`),
      topic("Stream large CSV files in chunks", "Chunked reads bound memory use for large tabular files. Make sure aggregation logic can combine partial results correctly.", `import pandas as pd

for chunk in pd.read_csv("events.csv", chunksize=10_000):
    process_batch(chunk)`)
    ], ["https://docs.python.org/3/library/argparse.html", "https://docs.python.org/3/library/subprocess.html", "https://pandas.pydata.org/docs/user_guide/io.html#io-chunking"]),
    group("Security, performance, and deployment", [
      topic("Generate secrets with the secrets module", "Use cryptographically secure randomness for tokens. The random module is intended for simulation, not security-sensitive identifiers.", `import secrets

reset_token = secrets.token_urlsafe(32)
print(len(reset_token))`),
      topic("Profile before optimizing", "cProfile identifies where a program spends time. Profile representative workloads before changing algorithms or adding caching.", `import cProfile

with cProfile.Profile() as profile:
    build_report(sample_data)
profile.print_stats(sort="cumtime")`),
      topic("Cache a pure expensive calculation", "lru_cache is suitable only when the function's result depends entirely on its arguments and the cache has a reasonable bound.", `from functools import lru_cache

@lru_cache(maxsize=256)
def parse_schema(schema_version: str):
    return load_schema_file(schema_version)`),
      topic("Keep configuration separate from code", "Read deployment-specific settings from the runtime environment or a secrets manager, validate required values at startup, and never commit production credentials.", `import os

database_url = os.environ.get("DATABASE_URL")
if not database_url:
    raise RuntimeError("DATABASE_URL is required")`)
    ], ["https://docs.python.org/3/library/secrets.html", "https://docs.python.org/3/library/profile.html", "https://docs.python.org/3/library/functools.html"])
  ]);

  extend("reactGuide", [
    group("Component composition and architecture", [
      topic("Compose components through children", "Composition lets a parent control layout while callers provide content. Prefer this to a large component with many boolean mode props.", `function Panel({ title, children }) {
  return <section aria-labelledby="panel-title">
    <h2 id="panel-title">{title}</h2>
    {children}
  </section>;
}

<Panel title="Recent activity"><ActivityList /></Panel>`),
      topic("Use a fragment for adjacent elements", "Fragments group sibling elements without adding an unnecessary DOM node. Use a keyed Fragment when mapping multiple siblings.", `import { Fragment } from 'react';

function Rows({ rows }) {
  return rows.map(row =>
    <Fragment key={row.id}>
      <dt>{row.label}</dt><dd>{row.value}</dd>
    </Fragment>
  );
}`),
      topic("Keep state near the component that owns it", "Colocate state with its owner and lift it only when multiple components must coordinate. This reduces unnecessary coupling across the tree.", `function SearchPage() {
  const [query, setQuery] = useState('');
  return <><SearchBox value={query} onChange={setQuery} />
    <Results query={query} /></>;
}`),
      topic("Represent mutually exclusive UI states explicitly", "A discriminated state makes loading, success, and error cases distinct, avoiding combinations of booleans that can contradict one another.", `const [state, setState] = useState({ status: 'loading' });

if (state.status === 'error') return <ErrorMessage />;
if (state.status === 'loading') return <Spinner />;
return <Results items={state.items} />;`)
    ], ["https://react.dev/learn/passing-props-to-a-component", "https://react.dev/learn/conditional-rendering", "https://react.dev/learn/choosing-the-state-structure"]),
    group("Reducers and complex state", [
      topic("Model transitions with useReducer", "A reducer centralizes state transitions and returns a new value. Keep it pure so React can safely evaluate it more than once in development.", `import { useReducer } from 'react';

function reducer(state, action) {
  if (action.type === 'increment') return { count: state.count + 1 };
  return state;
}
const [state, dispatch] = useReducer(reducer, { count: 0 });`),
      topic("Keep reducer actions specific", "Specific action names communicate user intent and make invalid transitions easier to detect and test.", `function cartReducer(state, action) {
  switch (action.type) {
    case 'item/added': return [...state, action.item];
    case 'item/removed': return state.filter(item => item.id !== action.id);
    default: return state;
  }
}`),
      topic("Avoid redundant state", "Store the minimum state needed to describe the UI. Derive totals, filtered values, and labels from current props and state during rendering.", `function CartSummary({ items }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const count = items.length;
  return <p>{count} items · \${total.toFixed(2)}</p>;
}`),
      topic("Reset state when identity changes", "Use a stable key when a new entity should start with a fresh local state. Avoid effect-based resets that briefly render stale state.", `function ProfilePage({ user }) {
  return <ProfileEditor key={user.id} user={user} />;
}`)
    ], ["https://react.dev/reference/react/useReducer", "https://react.dev/learn/choosing-the-state-structure", "https://react.dev/learn/preserving-and-resetting-state"]),
    group("Forms, validation, and feedback", [
      topic("Handle submission at the form boundary", "Use the form submit event so keyboard submission works. Prevent the browser navigation only when the application handles the submission.", `function InviteForm({ onInvite }) {
  function submit(event) {
    event.preventDefault();
    onInvite(new FormData(event.currentTarget).get('email'));
  }
  return <form onSubmit={submit}>
    <input name="email" type="email" required />
    <button type="submit">Invite</button>
  </form>;
}`),
      topic("Show field errors accessibly", "Associate an error message with its input and expose invalid state. Do not rely on color alone to communicate validation.", `function EmailField({ error }) {
  return <>
    <label htmlFor="email">Email</label>
    <input id="email" type="email" aria-invalid={Boolean(error)}
      aria-describedby={error ? 'email-error' : undefined} />
    {error && <p id="email-error">{error}</p>}
  </>;
}`),
      topic("Disable duplicate submissions", "Track pending work in state and disable the submit action while the request is in flight. Report failure and allow a safe retry.", `const [pending, setPending] = useState(false);

async function submit() {
  if (pending) return;
  setPending(true);
  try { await saveProfile(); }
  finally { setPending(false); }
}`),
      topic("Use a reducer for multi-step forms", "A reducer can keep related field, step, and validation state together. Validate on the boundary before advancing or sending data.", `function formReducer(state, action) {
  if (action.type === 'field/changed') {
    return { ...state, values: { ...state.values, [action.name]: action.value } };
  }
  return state;
}`)
    ], ["https://react.dev/reference/react-dom/components/form", "https://react.dev/learn/responding-to-events", "https://www.w3.org/WAI/tutorials/forms/"]),
    group("Network requests and async state", [
      topic("Cancel stale fetches during cleanup", "AbortController prevents an obsolete request from updating a component after its inputs change or it unmounts.", `useEffect(() => {
  const controller = new AbortController();
  fetch('/api/items', { signal: controller.signal })
    .then(response => response.json())
    .then(setItems)
    .catch(error => { if (error.name !== 'AbortError') setError(error); });
  return () => controller.abort();
}, [query]);`),
      topic("Check HTTP status before parsing", "fetch resolves for HTTP error responses; inspect response.ok and convert failures into an explicit UI state.", `async function loadItem(id) {
  const response = await fetch('/api/items/' + encodeURIComponent(id));
  if (!response.ok) throw new Error('Request failed: ' + response.status);
  return response.json();
}`),
      topic("Keep request state separate from data", "Represent loading and error states explicitly so an empty result is not confused with a failed request.", `const [result, setResult] = useState({ status: 'loading' });

async function refresh() {
  setResult({ status: 'loading' });
  try { setResult({ status: 'ready', data: await loadItems() }); }
  catch (error) { setResult({ status: 'error', error }); }
}`),
      topic("Use a query cache for shared server state", "A query library can coordinate caching, retries, and refetching across components. Keep query keys complete so distinct requests do not share stale results.", `const query = useQuery({
  queryKey: ['items', filters],
  queryFn: () => api.items.list(filters)
});`)
    ], ["https://react.dev/reference/react/useEffect", "https://react.dev/learn/synchronizing-with-effects", "https://tanstack.com/query/latest/docs/framework/react/overview"]),
    group("Routing and URL state", [
      topic("Declare routes with React Router", "A router maps URL paths to UI. Keep route definitions near the application shell and show a not-found route for unmatched paths.", `import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/items/:itemId', element: <ItemPage /> }
]);
root.render(<RouterProvider router={router} />);`),
      topic("Read and validate route parameters", "Route parameters are strings from the URL. Validate and handle malformed identifiers before making a data request.", `function ItemPage() {
  const { itemId } = useParams();
  if (!itemId || !/^[a-z0-9-]+$/i.test(itemId)) return <NotFound />;
  return <ItemDetails id={itemId} />;
}`),
      topic("Keep shareable filters in the URL", "Search parameters make filters bookmarkable and support browser navigation. Parse and validate values instead of assuming URL input is well formed.", `const [params, setParams] = useSearchParams();
const page = Math.max(1, Number(params.get('page') || 1));

function goToPage(nextPage) {
  setParams({ page: String(Math.max(1, nextPage)) });
}`),
      topic("Load route-level code lazily", "Lazy route modules reduce the initial bundle for large applications. Provide a visible loading state and an error recovery path around deferred UI.", `const Reports = lazy(() => import('./Reports'));

function ReportsRoute() {
  return <Suspense fallback={<p>Loading reports…</p>}>
    <Reports />
  </Suspense>;
}`)
    ], ["https://reactrouter.com/start/library/routing", "https://reactrouter.com/api/hooks/useSearchParams", "https://react.dev/reference/react/lazy"]),
    group("Context and external state", [
      topic("Share stable app-wide context", "Context is useful for values such as a theme or current locale that many descendants need. Avoid putting rapidly changing, unrelated state into one provider.", `const ThemeContext = createContext('light');

function App() {
  return <ThemeContext.Provider value="dark"><Page /></ThemeContext.Provider>;
}
function Toolbar() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Save</button>;
}`),
      topic("Combine context with a reducer", "Reducer plus context can expose a state transition API to a subtree. Split state and dispatch contexts when consumers need different updates.", `const TasksContext = createContext(null);
const TasksDispatch = createContext(null);

function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  return <TasksContext.Provider value={tasks}>
    <TasksDispatch.Provider value={dispatch}>{children}</TasksDispatch.Provider>
  </TasksContext.Provider>;
}`),
      topic("Subscribe to an external store safely", "useSyncExternalStore is the React API for reading a store that lives outside React. The store must provide a stable snapshot and unsubscribe function.", `function useOnlineStatus() {
  return useSyncExternalStore(
    subscribeToOnlineStatus,
    () => navigator.onLine,
    () => true
  );
}`),
      topic("Avoid duplicating server state in context", "Server data has cache and freshness semantics. Prefer a query cache for remote data rather than copying every response into a global context.", `const { data, isPending, error } = useQuery({
  queryKey: ['account', accountId],
  queryFn: () => getAccount(accountId)
});`)
    ], ["https://react.dev/learn/passing-data-deeply-with-context", "https://react.dev/learn/scaling-up-with-reducer-and-context", "https://react.dev/reference/react/useSyncExternalStore"]),
    group("Performance and code splitting", [
      topic("Memoize a component only after measuring", "memo can skip a render when props are unchanged, but it adds comparison work and does not prevent updates from the component's own state or context.", `const ExpensiveRow = memo(function ExpensiveRow({ item }) {
  return <li>{item.name}</li>;
});`),
      topic("Memoize expensive derived work selectively", "useMemo is a performance optimization, not a correctness guarantee. Measure the calculation before adding memoization.", `const visible = useMemo(
  () => items.filter(item => item.name.includes(query)),
  [items, query]
);`),
      topic("Defer non-urgent updates", "useTransition marks updates that may render in the background so urgent input remains responsive. Show the pending state where users need feedback.", `const [pending, startTransition] = useTransition();

function chooseTab(nextTab) {
  startTransition(() => setTab(nextTab));
}`),
      topic("Inspect renders with the Profiler", "Profiler records render timings for a subtree. Use representative interactions to find expensive updates before changing component boundaries.", `<Profiler id="Results" onRender={recordRender}>
  <Results items={items} />
</Profiler>`)
    ], ["https://react.dev/reference/react/memo", "https://react.dev/reference/react/useMemo", "https://react.dev/reference/react/useTransition", "https://react.dev/reference/react/Profiler"]),
    group("Testing and quality", [
      topic("Assert behavior through accessible roles", "Testing Library encourages queries based on what users can perceive. Prefer role and label queries over component internals or CSS selectors.", `render(<SaveButton onSave={save} />);
await user.click(screen.getByRole('button', { name: 'Save' }));
expect(save).toHaveBeenCalledTimes(1);`),
      topic("Test asynchronous UI transitions", "Wait for the observable result instead of adding arbitrary delays. Verify loading and error states as well as successful output.", `render(<ItemList />);
expect(screen.getByText('Loading items')).toBeInTheDocument();
expect(await screen.findByText('First item')).toBeInTheDocument();`),
      topic("Mock network responses at the boundary", "A request-level mock keeps component behavior under test while avoiding live network dependencies. Reset handlers between tests.", `server.use(
  http.get('/api/items', () =>
    HttpResponse.json([{ id: '1', name: 'Tea' }])
  )
);`),
      topic("Add a browser-level interaction test", "Browser tests verify routing, keyboard interaction, and integration across the rendered application. Keep them focused on critical user flows.", `test('user can open an item', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Tea' }).click();
  await expect(page.getByRole('heading', { name: 'Tea' })).toBeVisible();
});`)
    ], ["https://testing-library.com/docs/react-testing-library/intro/", "https://mswjs.io/docs/", "https://playwright.dev/docs/writing-tests"]),
    group("TypeScript and component contracts", [
      topic("Type component props explicitly", "Props types document the component's public contract and catch incompatible use at build time. Use a named type when it is shared.", `type UserCardProps = {
  user: { id: string; name: string };
  onOpen: (id: string) => void;
};

function UserCard({ user, onOpen }: UserCardProps) {
  return <button onClick={() => onOpen(user.id)}>{user.name}</button>;
}`),
      topic("Use discriminated unions for UI state", "A tagged union prevents impossible combinations of loading, data, and error fields. Narrow on the tag before reading variant-specific values.", `type LoadState<T> =
  | { status: 'loading' }
  | { status: 'ready'; data: T }
  | { status: 'error'; message: string };`),
      topic("Type DOM events at the boundary", "Use React's event types so handlers receive the correct target and event semantics. Parse string input before using it as a number.", `function QuantityField() {
  const [quantity, setQuantity] = useState(1);
  function change(event: ChangeEvent<HTMLInputElement>) {
    setQuantity(Number(event.currentTarget.value));
  }
  return <input type="number" value={quantity} onChange={change} />;
}`),
      topic("Type reusable data-driven components", "Generic props preserve the relationship between an item collection and its render callback instead of falling back to untyped values.", `type ListProps<T> = {
  items: readonly T[];
  keyOf: (item: T) => string;
  renderItem: (item: T) => ReactNode;
};`)
    ], ["https://react.dev/learn/typescript", "https://www.typescriptlang.org/docs/"]),
    group("Accessibility and interaction", [
      topic("Use semantic controls before ARIA", "Native buttons, links, labels, and form elements already provide keyboard and accessibility behavior. Add ARIA only when native semantics are insufficient.", `<button type="button" onClick={save}>
  Save changes
</button>
<a href="/reports">View reports</a>`),
      topic("Connect descriptions and errors to controls", "useId creates stable IDs for relationships within a component. Keep labels visible and associate help and error text with the input.", `function SearchField() {
  const id = useId();
  return <>
    <label htmlFor={id}>Search</label>
    <input id={id} aria-describedby={id + '-help'} />
    <small id={id + '-help'}>Search by name or email.</small>
  </>;
}`),
      topic("Restore focus after a dialog closes", "When an interaction moves focus into a dialog, return focus to the invoking control when it closes. Prefer a native dialog or a tested accessible primitive.", `const trigger = useRef(null);
const dialog = useRef(null);

function closeDialog() {
  dialog.current?.close();
  trigger.current?.focus();
}`),
      topic("Support keyboard operation", "Every action available by pointer should have a keyboard path. Do not attach click behavior to a generic div when a button expresses the intent.", `function ExpandButton({ expanded, onToggle }) {
  return <button aria-expanded={expanded} onClick={onToggle}>
    {expanded ? 'Collapse details' : 'Expand details'}
  </button>;
}`)
    ], ["https://react.dev/reference/react/useId", "https://www.w3.org/WAI/ARIA/apg/", "https://react.dev/learn/responding-to-events"]),
    group("Server rendering and hydration", [
      topic("Render HTML on the server", "Server rendering can improve initial content availability. Keep server-only data access out of browser bundles and escape user-controlled output.", `import { renderToString } from 'react-dom/server';

const html = renderToString(<App />);
response.send('<div id="root">' + html + '</div>');`),
      topic("Hydrate server-rendered markup", "hydrateRoot attaches React to HTML rendered on the server. The first client render must match the server output to avoid hydration mismatches.", `import { hydrateRoot } from 'react-dom/client';

hydrateRoot(document.getElementById('root'), <App />);`),
      topic("Avoid browser-only values during server render", "Access to window, localStorage, or time-dependent values can differ between server and browser. Read browser-only state after hydration or pass a consistent value.", `function ViewportLabel() {
  const [width, setWidth] = useState(null);
  useEffect(() => setWidth(window.innerWidth), []);
  return <span>{width ?? 'Loading viewport'}</span>;
}`),
      topic("Use a framework for production SSR", "A React framework coordinates routing, data loading, code splitting, and server rendering. Keep deployment behavior aligned with the framework's server and caching model.", `// Framework route modules define server data loading and UI.
export async function loader({ params }) {
  return getPublicRecord(params.recordId);
}`)
    ], ["https://react.dev/reference/react-dom/server/renderToString", "https://react.dev/reference/react-dom/client/hydrateRoot", "https://react.dev/learn/creating-a-react-app"]),
    group("Security and production delivery", [
      topic("Do not render untrusted HTML", "React escapes text by default. dangerouslySetInnerHTML bypasses that protection; sanitize trusted rich text with a reviewed sanitizer before rendering.", `function Comment({ text }) {
  return <p>{text}</p>;
}`),
      topic("Keep secrets on the server", "Environment variables exposed to a browser bundle are public configuration, not secrets. Proxy privileged API calls through an authenticated server.", `// Browser configuration may contain a public API origin only.
const apiOrigin = import.meta.env.VITE_PUBLIC_API_ORIGIN;
// Never place a private API key in a VITE_ variable.`),
      topic("Handle rendering failures with an error boundary", "Error boundaries provide a recovery UI for rendering failures in descendants. They do not catch errors from event handlers or arbitrary asynchronous work.", `class SectionBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <p>Section unavailable</p> : this.props.children;
  }
}`),
      topic("Ship an optimized production build", "Build with the production toolchain and test the built artifact, including routing fallback, asset paths, and environment-specific configuration.", `npm run build
npm run preview
# Exercise deep links and the critical flows against the built output.`)
    ], ["https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html", "https://react.dev/reference/react/Component", "https://vite.dev/guide/build.html"])
  ]);

  extend("angularGuide", [
    group("Component composition and APIs", [
      topic("Project content into a component", "Content projection lets a reusable component own layout while callers provide content. Use select when a component has distinct content regions.", `@Component({
  selector: 'app-card',
  standalone: true,
  template: '<article><ng-content /></article>'
})
export class CardComponent {}`),
      topic("Use required inputs for component contracts", "Required inputs make missing data visible at compile time and document the component's minimum contract.", `@Component({ selector: 'app-user', standalone: true, template: '{{ user().name }}' })
export class UserComponent {
  user = input.required<User>();
}`),
      topic("Keep component classes focused", "Components coordinate view state and events; move reusable business logic and data access into services with explicit dependencies.", `@Component({ selector: 'app-orders', standalone: true, template: '...' })
export class OrdersComponent {
  private orders = inject(OrderService);
  readonly items = this.orders.items;
}`),
      topic("Use host bindings for element state", "Host bindings expose component state as attributes or classes on the host element. Prefer template bindings for content and use host metadata for host-level behavior.", `@Component({
  selector: 'app-status',
  host: { '[attr.aria-busy]': 'loading()' },
  template: '<ng-content />'
})
export class StatusComponent {
  loading = input(false);
}`)
    ], ["https://angular.dev/guide/components/content-projection", "https://angular.dev/guide/components/inputs", "https://angular.dev/guide/components/host-elements"]),
    group("Signals and state architecture", [
      topic("Update a signal immutably", "Signal updates should produce a new object or array when its contents change. Mutating a nested value in place may not notify dependent computations.", `const users = signal<User[]>([]);

function addUser(user: User) {
  users.update(current => [...current, user]);
}`),
      topic("Use computed for derived state", "computed is lazy and memoized based on the signals it reads. Keep derivation pure rather than copying its value into another writable signal.", `const subtotal = computed(() =>
  cart().reduce((sum, item) => sum + item.price * item.quantity, 0)
);
const tax = computed(() => subtotal() * taxRate());`),
      topic("Use effects for external synchronization", "Effects are for synchronizing with imperative APIs or external systems, not for mirroring one signal into another. Clean up listeners and timers.", `effect(onCleanup => {
  const handler = () => console.log(selectedId());
  window.addEventListener('focus', handler);
  onCleanup(() => window.removeEventListener('focus', handler));
});`),
      topic("Keep state local until it must be shared", "Component-local signals are simple for local UI state. Move shared domain state into a service when multiple routes or features need the same source of truth.", `@Injectable({ providedIn: 'root' })
export class CartState {
  readonly items = signal<CartItem[]>([]);
  readonly count = computed(() => this.items().length);
}`)
    ], ["https://angular.dev/guide/signals", "https://angular.dev/guide/signals/effect"]),
    group("RxJS and asynchronous flows", [
      topic("Cancel stale searches with switchMap", "switchMap unsubscribes from the previous inner observable when a new value arrives, which is useful for latest-query-wins search.", `readonly results$ = this.query.valueChanges.pipe(
  debounceTime(250),
  distinctUntilChanged(),
  switchMap(query => this.api.search(query))
);`),
      topic("Combine independent streams", "combineLatest emits when any input changes after each has emitted once. Use it when a view depends on the latest value from several sources.", `readonly viewModel$ = combineLatest({
  user: this.user$,
  permissions: this.permissions$
}).pipe(
  map(({ user, permissions }) => ({ user, canEdit: permissions.includes('edit') }))
);`),
      topic("Handle observable errors at the right boundary", "catchError can map a transport failure into a user-visible state, but avoid returning a success-shaped empty result that hides the failure.", `readonly items$ = this.api.items().pipe(
  catchError(error => {
    this.error.set('Could not load items');
    return throwError(() => error);
  })
);`),
      topic("Choose flattening operators deliberately", "switchMap cancels stale work, concatMap queues work, mergeMap allows concurrency, and exhaustMap ignores overlaps. Choose from the operation's side-effect and ordering requirements.", `this.saveClicks.pipe(
  exhaustMap(() => this.api.save(this.form.getRawValue()))
).subscribe();`)
    ], ["https://angular.dev/guide/rxjs-interop", "https://rxjs.dev/guide/operators"]),
    group("Dependency injection and services", [
      topic("Provide a feature-specific service", "A component-level provider creates an instance scoped to that component subtree. Use a root provider for shared singleton services.", `@Component({
  selector: 'app-editor',
  providers: [DraftService],
  template: '...'
})
export class EditorComponent {}`),
      topic("Define a typed injection token", "InjectionToken provides a typed boundary for values that do not have a class token, such as URLs or configuration objects.", `export const API_BASE_URL =
  new InjectionToken<string>('API_BASE_URL');

providers: [{ provide: API_BASE_URL, useValue: '/api' }]`),
      topic("Use a factory provider for derived configuration", "Factory providers make initialization dependencies explicit. Validate configuration early and fail visibly when required values are missing.", `{
  provide: REPORT_CLIENT,
  useFactory: (baseUrl: string) => new ReportClient(baseUrl),
  deps: [API_BASE_URL]
}`),
      topic("Keep services at a clear responsibility boundary", "A service should own a focused capability such as data access or domain behavior. Avoid a single global service that accumulates unrelated mutable state.", `@Injectable({ providedIn: 'root' })
export class InventoryService {
  constructor(private readonly http: HttpClient) {}
  getItem(id: string) {
    return this.http.get<Item>('/api/items/' + encodeURIComponent(id));
  }
}`)
    ], ["https://angular.dev/guide/di", "https://angular.dev/guide/di/dependency-injection-providers"]),
    group("Routing, navigation, and access", [
      topic("Lazy-load a route component", "Lazy routes keep feature code out of the initial bundle until it is needed. Use standalone route components for a simple feature boundary.", `export const routes: Routes = [
  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/reports.component').then(m => m.ReportsComponent)
  }
];`),
      topic("Read route parameters reactively", "Route parameters can change while a component remains active. Subscribe to the parameter stream or use the route input binding rather than assuming one-time initialization.", `readonly reportId$ = this.route.paramMap.pipe(
  map(params => params.get('reportId')),
  filter((id): id is string => id !== null)
);`),
      topic("Protect navigation with a guard", "A guard controls client navigation but is not an authorization boundary. Enforce access on the server for every protected resource.", `export const signedInGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isSignedIn() || router.createUrlTree(['/sign-in']);
};`),
      topic("Add a not-found route", "A wildcard route makes unknown URLs an intentional state. Keep it after more specific routes so it does not shadow valid paths.", `export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: '**', component: NotFoundComponent }
];`)
    ], ["https://angular.dev/guide/routing", "https://angular.dev/guide/routing/route-guards", "https://angular.dev/guide/routing/common-router-tasks"]),
    group("Forms and validation", [
      topic("Create a typed reactive form", "Typed reactive forms make control values explicit and catch invalid form access at build time. Keep validation rules close to the relevant controls.", `const form = new FormGroup({
  email: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email]
  })
});`),
      topic("Write a cross-field validator", "A group validator can enforce a rule involving multiple controls. Return a validation error object rather than mutating control state directly.", `const matchingPasswords: ValidatorFn = control => {
  const group = control as FormGroup;
  return group.get('password')?.value === group.get('confirm')?.value
    ? null : { passwordMismatch: true };
};`),
      topic("Create a reusable validator", "A validator returns null for valid input and an error map for invalid input. Keep it deterministic and avoid network calls inside a synchronous validator.", `function maxWords(limit: number): ValidatorFn {
  return control => {
    const count = String(control.value ?? '').trim().split(/\\s+/).filter(Boolean).length;
    return count <= limit ? null : { maxWords: { limit, count } };
  };
}`),
      topic("Build dynamic controls with FormArray", "FormArray models a variable-length collection of controls. Validate each item and remove controls by index through the form API.", `const tags = new FormArray<FormControl<string>>([]);

function addTag() {
  tags.push(new FormControl('', { nonNullable: true, validators: [Validators.required] }));
}`)
    ], ["https://angular.dev/guide/forms", "https://angular.dev/guide/forms/form-validation"]),
    group("HTTP clients and resilient APIs", [
      topic("Configure HttpClient at bootstrap", "Register HttpClient once using application providers. Keep the base URL and environment-specific configuration out of individual components.", `bootstrapApplication(AppComponent, {
  providers: [provideHttpClient()]
});`),
      topic("Add cross-cutting headers with an interceptor", "Interceptors are suitable for shared concerns such as correlation IDs. Add credentials only through the approved authentication flow.", `export const requestIdInterceptor: HttpInterceptorFn = (request, next) => {
  const id = crypto.randomUUID();
  return next(request.clone({ setHeaders: { 'X-Request-Id': id } }));
};`),
      topic("Map HTTP failures to explicit UI state", "Convert known transport failures into a useful presentation state and preserve unknown errors for diagnostics. Do not silently substitute an empty success.", `this.http.get<Item[]>('/api/items').pipe(
  catchError(error => {
    this.loadState.set({ kind: 'error', message: 'Items could not be loaded' });
    return throwError(() => error);
  })
);`),
      topic("Set request timeouts deliberately", "A timeout bounds how long the UI waits for a response. Choose values from the product's latency expectations and expose a retry path where safe.", `this.http.get<Item[]>('/api/items', {
  timeout: 5000
}).subscribe({
  next: items => this.items.set(items),
  error: error => this.showLoadError(error)
});`)
    ], ["https://angular.dev/guide/http", "https://angular.dev/guide/http/interceptors", "https://angular.dev/guide/http/making-requests"]),
    group("Testing components and services", [
      topic("Test a standalone component", "Configure TestBed with a standalone component in imports, then assert rendered behavior rather than private implementation details.", `await TestBed.configureTestingModule({
  imports: [GreetingComponent]
}).compileComponents();

const fixture = TestBed.createComponent(GreetingComponent);
fixture.detectChanges();
expect(fixture.nativeElement.textContent).toContain('Hello');`),
      topic("Replace a service with a test double", "Provider overrides isolate the unit under test from network and persistence dependencies. Keep the double faithful to the service contract.", `providers: [
  { provide: UserService, useValue: { getUser: () => of({ name: 'Ada' }) } }
]`),
      topic("Test HTTP requests without a live server", "HttpTestingController captures requests so tests can assert method and URL, then flush controlled responses.", `const request = httpTesting.expectOne('/api/items');
expect(request.request.method).toBe('GET');
request.flush([{ id: '1', name: 'Tea' }]);
httpTesting.verify();`),
      topic("Test navigation with a router harness", "A router test harness exercises route activation and parameters through the router. Include unknown and denied paths in route-level tests.", `const harness = await RouterTestingHarness.create();
const component = await harness.navigateByUrl('/reports/42', ReportComponent);
expect(component.reportId()).toBe('42');`)
    ], ["https://angular.dev/guide/testing", "https://angular.dev/guide/http/testing", "https://angular.dev/guide/routing/testing"]),
    group("Performance and rendering", [
      topic("Use OnPush for explicit update boundaries", "OnPush reduces unnecessary checks when inputs and events are predictable. Signals and template events still notify Angular of relevant changes.", `@Component({
  selector: 'app-row',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '{{ item().name }}'
})
export class RowComponent {
  item = input.required<Item>();
}`),
      topic("Track repeated content by identity", "Stable tracking keys let Angular reuse DOM nodes when a collection changes. Avoid tracking by index when items can be inserted or reordered.", `@for (item of items(); track item.id) {
  <app-item-row [item]="item" />
}`),
      topic("Defer expensive UI until it is needed", "The @defer block can split eligible dependencies and load them when a trigger occurs. Provide a placeholder and test the chosen trigger.", `@defer (on viewport) {
  <app-large-chart [data]="chartData()" />
} @placeholder {
  <p>Chart loads when visible.</p>
}`),
      topic("Measure change detection and bundle cost", "Use Angular DevTools and build statistics to locate actual bottlenecks before optimizing. Recheck user-visible behavior after changing detection or loading boundaries.", `ng build --configuration production
# Inspect the emitted bundle sizes and profile the interaction in Angular DevTools.`)
    ], ["https://angular.dev/best-practices/performance", "https://angular.dev/guide/templates/defer"]),
    group("Accessibility and user interaction", [
      topic("Use native controls and visible labels", "Native elements provide keyboard behavior and accessibility semantics. Every input needs a programmatic label and a visible focus state.", `<label for="search">Search items</label>
<input id="search" type="search" [formControl]="searchControl">`),
      topic("Announce asynchronous status changes", "Live regions can announce meaningful status changes to assistive technology. Keep announcements concise and avoid repeatedly speaking every update.", `<p role="status" aria-live="polite">
  {{ loading() ? 'Loading results' : resultCount() + ' results found' }}
</p>`),
      topic("Make validation errors discoverable", "Connect an error message to its field and expose invalid state. Do not clear a user's input when validation fails.", `<input id="email" type="email" [formControl]="email">
<p id="email-error" *ngIf="email.invalid && email.touched">
  Enter a valid email address.
</p>`),
      topic("Support keyboard access for custom controls", "Custom widgets need documented keyboard interaction and correct roles, states, and focus management. Prefer a native control when it meets the requirement.", `<button type="button"
  [attr.aria-expanded]="expanded()"
  (click)="expanded.update(value => !value)">
  {{ expanded() ? 'Hide details' : 'Show details' }}
</button>`)
    ], ["https://angular.dev/best-practices/a11y", "https://www.w3.org/WAI/ARIA/apg/"]),
    group("Security and production readiness", [
      topic("Rely on template escaping for untrusted text", "Angular escapes interpolated text and sanitizes supported URL and HTML contexts. Do not bypass sanitization for user-controlled data.", `<p>{{ commentText() }}</p>
<a [href]="profileUrl()">View profile</a>`),
      topic("Avoid trusting arbitrary HTML", "bypassSecurityTrust methods disable Angular's safety checks and are not sanitizers. Use a reviewed sanitization boundary only for a demonstrated requirement.", `// Keep rich content as plain text unless a reviewed sanitizer is used.
this.previewText.set(untrustedComment);`),
      topic("Enforce authorization on the server", "Route guards improve navigation but cannot secure APIs. Check authorization for each server-side operation and resource.", `// The API must verify the caller can access this record.
return this.http.get<Record>('/api/records/' + encodeURIComponent(id));`),
      topic("Use production builds and runtime configuration", "Production builds enable optimizations but environment-specific configuration still needs validation. Never place private credentials in browser-delivered configuration.", `ng build --configuration production
# Verify the deployment's API origin, CSP, routing fallback, and error reporting.`)
    ], ["https://angular.dev/best-practices/security", "https://angular.dev/tools/cli/build"]),
    group("Server rendering and localization", [
      topic("Add server rendering to an application", "Angular SSR can render the initial route on the server. Keep server-only dependencies out of browser code and verify each route's data and caching behavior.", `ng add @angular/ssr
ng build`),
      topic("Guard browser-only APIs", "Code that reads window or document must not execute during server rendering. Inject the platform ID and run browser-only work only in the browser.", `const platformId = inject(PLATFORM_ID);

if (isPlatformBrowser(platformId)) {
  window.addEventListener('resize', updateLayout);
}`),
      topic("Hydrate server-rendered pages", "Client hydration reuses server-rendered DOM instead of recreating it. Keep the initial client state consistent with the HTML sent by the server.", `bootstrapApplication(AppComponent, {
  providers: [provideClientHydration()]
});`),
      topic("Mark and extract translatable text", "Mark template strings for translation, extract the catalog, and build each supported locale. Review translated layouts for longer text and locale-specific formats.", `<h1 i18n>Welcome back</h1>
<p>{{ total | currency }}</p>

ng extract-i18n --output-path=src/locale
ng build --localize`)
    ], ["https://angular.dev/guide/ssr", "https://angular.dev/guide/hydration", "https://angular.dev/guide/i18n"])
  ]);
})();

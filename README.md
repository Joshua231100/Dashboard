# PlantOps — Manufacturing Operations Console

A frontend-only React 19.2 learning project modeled after a small industrial MES dashboard. All machine readings and historical production data are illustrative. The application has no backend, database, authentication, or real equipment connection.

## Quick start

Install Node.js 20.19+ (within Node 20) or 22.12+ (Node 22 LTS recommended). Open this folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173). Use `npm run build` to produce `dist/`, `npm run preview` to preview that build, and `npm test` for the dependency-free unit tests. The initial npm install requires internet access. Versions are semver ranges; npm generates the lockfile on your first installation.

## Application workflow

1. **Overview**: monitor KPI cards, switch between three and seven days, inspect grouped bars, OEE line and status donut charts. The clock refreshes every five seconds when enabled; no live telemetry is simulated.
2. **Equipment**: type into search, filter by status, sort by OEE, clear filters, click Inspect for a details panel. Resize the window to see the table measurement behavior.
3. **Analytics**: lazy-loaded route, weekly totals and a quality-loss area chart. A simulated report promise is consumed with `use` inside Suspense.
4. **Incidents**: create an incident with title, machine and severity. Acknowledge an open incident and observe the immediate optimistic status. Enable “Simulate acknowledgement failure” before acknowledging another incident to see rollback. Pending buttons prevent overlapping acknowledgements.
5. **Settings**: change theme, enable/disable the clock, reset demo incidents. Preferences and incidents survive refresh via localStorage. Browser online/offline events update the header; this is not an API connectivity test.

## Project structure

```text
plantops-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── src/
│   ├── main.jsx                  # StrictMode and providers
│   ├── App.jsx                   # Layout, hash navigation, lazy route
│   ├── styles.css                # Responsive light/dark theme
│   ├── components/
│   │   ├── Charts.jsx            # Four reusable Recharts visualizations
│   │   └── Shared.jsx            # UI primitives, error boundary, refs
│   ├── context/
│   │   └── AppContext.jsx        # Split settings and incident providers
│   ├── data/
│   │   ├── mock.js               # Demo datasets and fake API functions
│   │   └── selectors.js          # Pure filter, aggregate and reducer logic
│   ├── hooks/
│   │   ├── useLocalStorage.js    # Read and persist browser state
│   │   ├── useOnlineStatus.js    # Subscribe to network status
│   │   └── useInterval.js        # Interval with effect-event callback
│   └── pages/
│       ├── Dashboard.jsx
│       ├── Machines.jsx
│       ├── Analytics.jsx
│       ├── Incidents.jsx
│       └── Settings.jsx
└── tests/
    └── selectors.test.js
```

## Built-in hook coverage (React 19.2)

| Hook | Where | What to study |
| --- | --- | --- |
| useState | `Machines.jsx`, `Dashboard.jsx`, `App.jsx` | Controlled search, selection, time range, route and theme state |
| useReducer | `AppContext.jsx` | Immutable incident actions: add, acknowledge, reset |
| useContext | `AppContext.jsx` | Shared settings and incident data without prop drilling |
| useEffect | `App.jsx`, `useLocalStorage.js`, `useInterval.js` | Synchronize browser state, subscriptions, cleanup |
| useRef | `Machines.jsx`, `Shared.jsx`, `Incidents.jsx` | DOM references and calling child methods |
| useMemo | `Machines.jsx`, `Dashboard.jsx`, `Charts.jsx` | Memoized filtered rows, derived KPIs and chart datasets |
| useCallback | `AppContext.jsx`, `Machines.jsx` | Stable commands and handlers |
| useLayoutEffect | `Shared.jsx` | Measure table width before paint and observe resizes |
| useImperativeHandle | `Shared.jsx` | Expose focus/select from the search input |
| useInsertionEffect | `Shared.jsx` | Library-style insertion of static focus CSS before layout effects |
| useId | `Shared.jsx`, `Incidents.jsx` | Unique form-control IDs |
| useTransition | `Dashboard.jsx`, `Incidents.jsx` | Non-urgent chart rendering and asynchronous acknowledgement |
| useDeferredValue | `Machines.jsx` | Keep typing responsive while updating filtered results |
| useSyncExternalStore | `useOnlineStatus.js` | Subscribe to browser online/offline state |
| useDebugValue | `useLocalStorage.js`, `useOnlineStatus.js` | Labels in React DevTools |
| useActionState | `Incidents.jsx` | Async form action, pending state and validation result |
| useOptimistic | `Incidents.jsx` | Immediate acknowledgement and automatic rollback on failure |
| useEffectEvent | `useInterval.js` | Latest callback values without recreating interval |
| useFormStatus (react-dom) | `Incidents.jsx` | Read ancestor form submission status |
| use (React API, not a conventional hook) | `Analytics.jsx` | Read cached promise with Suspense |

Additional concepts: `memo`, `lazy`, `Suspense`, class error boundary, pure reducers, separate contexts, controlled/uncontrolled fields, responsive charts, route code splitting, accessibility, and unit tests.

## Learning sequence

Start with `main.jsx` and `App.jsx` to see the entry point and component hierarchy. Follow `AppProvider` to see the contexts and persistence. Next study `Dashboard` and `Charts`, then `Machines` for search and optimization. Finally study the incident form and optimistic acknowledgement, and then custom hooks. Use React Developer Tools to inspect props, context and custom hook debug labels. `useInsertionEffect`, `useLayoutEffect`, and `useImperativeHandle` are intentionally included for learning; most everyday components should not need them. Memoization and concurrency examples use a small dataset for demonstration; benchmark before using them as optimizations in real code.

## Architecture notes

- UI components consume context or props; pure selectors and mock API code remain separate.
- Hash navigation avoids server rewrite configuration, but is not a full router with nested routes or authorization.
- Incidents are browser-local and mock API delays are in-memory, not server persistence. The incident register is not designed for concurrent users or tabs.
- The OEE summary is an unweighted illustrative machine average, not an actual production-weighted plant OEE calculation. Historical production and equipment snapshot metrics are separate illustrative datasets.
- No production-grade authentication, security, real-time ingestion, or backend validation is provided.
- Four pure logic tests passed. Package installation and browser/build verification could not be completed in the authoring environment because npm registry access was unavailable. Run `npm install` and `npm run build` locally to verify integration.

## References

- React hooks: https://react.dev/reference/react/hooks
- React DOM hooks: https://react.dev/reference/react-dom/hooks
- React use API: https://react.dev/reference/react/use
- Recharts: https://recharts.org/

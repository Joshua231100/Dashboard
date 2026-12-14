import { useState, useMemo, useTransition } from "react";
import { machines, production } from "../data/mock";
import { summarizeMachines } from "../data/selectors";
import { useIncidents, useSettings } from "../context/AppContext";
import { useInterval } from "../hooks/useInterval";
import { Kpi, PageHeading, Badge } from "../components/Shared";
import { ProductionChart, StatusChart, OeeChart } from "../components/Charts";
export default function Dashboard({ navigate }) {
  const { incidents } = useIncidents();
  const { refresh } = useSettings();
  const [lastCheck, setLastCheck] = useState(() => new Date());
  const [range, setRange] = useState(7);
  const [pending, startTransition] = useTransition();
  useInterval(() => setLastCheck(new Date()), refresh ? 5000 : null);
  const metrics = useMemo(() => summarizeMachines(machines), []);
  const data = useMemo(() => production.slice(-range), [range]);
  const open = incidents.filter((i) => i.status === "Open");
  return (
    <>
      <PageHeading
        title="Operations overview"
        description="Monitor production and equipment across three manufacturing lines."
      >
        <span className="pill">
          {refresh ? "Clock refresh on" : "Clock refresh off"} ·{" "}
          {lastCheck.toLocaleTimeString()}
        </span>
      </PageHeading>
      <div className="kpi-grid">
        <Kpi
          label="Average machine OEE"
          value={`${metrics.averageOee}%`}
          detail="Unweighted demo average"
        />
        <Kpi
          label="Units produced"
          value={metrics.output.toLocaleString()}
          detail="Current equipment snapshot"
        />
        <Kpi
          label="Running machines"
          value={`${metrics.running} / ${metrics.total}`}
          detail="Across all lines"
        />
        <Kpi
          label="Open incidents"
          value={open.length}
          detail="Requires operator review"
        />
      </div>
      <div className="section-heading">
        <h2>Production performance</h2>
        <div className="segmented" aria-label="Chart time range">
          {[3, 7].map((n) => (
            <button
              key={n}
              aria-pressed={range === n}
              onClick={() => startTransition(() => setRange(n))}
            >
              {n} days
            </button>
          ))}
          <span role="status" className="muted">
            {pending ? "Updating…" : ""}
          </span>
        </div>
      </div>
      <div className="chart-grid" aria-busy={pending}>
        <ProductionChart data={data} />
        <StatusChart machines={machines} />
        <OeeChart data={data} />
        <section className="panel">
          <div className="section-heading">
            <h2>Open incidents</h2>
            <button
              className="link-button"
              onClick={() => navigate("incidents")}
            >
              View all
            </button>
          </div>
          {open.length ? (
            open.slice(0, 4).map((i) => (
              <div className="incident-preview" key={i.id}>
                <div>
                  <strong>{i.title}</strong>
                  <p className="muted">
                    {i.machineId} · {i.id}
                  </p>
                </div>
                <Badge value={i.severity} />
              </div>
            ))
          ) : (
            <p className="muted">No open incidents.</p>
          )}
        </section>
      </div>
    </>
  );
}

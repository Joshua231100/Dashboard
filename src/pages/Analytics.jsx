import { use, Suspense, useMemo } from "react";
import { production, loadReport } from "../data/mock";
import { PageHeading, Kpi } from "../components/Shared";
import { ProductionChart, OeeChart, RejectChart } from "../components/Charts";
// A cached promise created outside rendering, loaded when this lazy page imports.
const reportPromise = loadReport();
function Report() {
  const report = use(reportPromise);
  return (
    <section className="panel">
      <p className="eyebrow">SHIFT REPORT · {report.shift}</p>
      <h2>Supervisor summary</h2>
      <p>{report.note}</p>
      <small className="muted">Source: {report.author}</small>
    </section>
  );
}
export default function Analytics() {
  const stats = useMemo(
    () =>
      production.reduce(
        (s, d) => ({
          actual: s.actual + d.actual,
          target: s.target + d.target,
          rejects: s.rejects + d.rejects,
        }),
        { actual: 0, target: 0, rejects: 0 },
      ),
    [],
  );
  return (
    <>
      <PageHeading
        title="Production analytics"
        description="Seven-day historical demo dataset and quality trends."
      />
      <div className="kpi-grid three">
        <Kpi
          label="Weekly production"
          value={stats.actual.toLocaleString()}
          detail="Units produced"
        />
        <Kpi
          label="Target attainment"
          value={`${((stats.actual / stats.target) * 100).toFixed(1)}%`}
          detail="Actual / target"
        />
        <Kpi
          label="Quality rejects"
          value={stats.rejects.toLocaleString()}
          detail="Rejected units"
        />
      </div>
      <div className="chart-grid">
        <ProductionChart data={production} />
        <OeeChart data={production} />
        <RejectChart data={production} />
        <Suspense
          fallback={
            <section className="panel" role="status">
              Loading shift report…
            </section>
          }
        >
          <Report />
        </Suspense>
      </div>
    </>
  );
}

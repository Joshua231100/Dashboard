import {
  useState,
  useDeferredValue,
  useMemo,
  useRef,
  useCallback,
} from "react";
import { machines } from "../data/mock";
import { filterMachines } from "../data/selectors";
import {
  PageHeading,
  SearchBox,
  Field,
  MeasuredTable,
  Badge,
} from "../components/Shared";
export default function Machines() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("id");
  const [selected, setSelected] = useState(null);
  const searchRef = useRef(null);
  const visible = useMemo(
    () =>
      filterMachines(machines, deferredQuery, status).sort((a, b) =>
        sort === "oee" ? b.oee - a.oee : a.id.localeCompare(b.id),
      ),
    [deferredQuery, status, sort],
  );
  const clear = useCallback(() => {
    setQuery("");
    setStatus("All");
    searchRef.current?.focus();
  }, []);
  const stale = query !== deferredQuery;
  return (
    <>
      <PageHeading
        title="Equipment management"
        description="Search assets, filter by status and inspect machine details."
      >
        <button onClick={() => searchRef.current?.focus()}>Focus search</button>
      </PageHeading>
      <section className="panel">
        <div className="toolbar">
          <SearchBox ref={searchRef} value={query} onChange={setQuery} />
          <Field
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {["All", "Running", "Stopped", "Maintenance"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Field>
          <Field
            label="Sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="id">Machine ID</option>
            <option value="oee">Highest OEE</option>
          </Field>
          <button onClick={clear}>Clear filters</button>
        </div>
        <p className="muted" role="status">
          {stale ? "Updating results…" : `${visible.length} machines found`}
        </p>
        <div style={{ opacity: stale ? 0.6 : 1 }} aria-busy={stale}>
          <MeasuredTable>
            <table>
              <thead>
                <tr>
                  {[
                    "Asset",
                    "Line",
                    "Status",
                    "OEE",
                    "Temperature",
                    "Output",
                    "Details",
                  ].map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <strong>{m.name}</strong>
                      <small className="block muted">{m.id}</small>
                    </td>
                    <td>{m.line}</td>
                    <td>
                      <Badge value={m.status} />
                    </td>
                    <td>{m.oee}%</td>
                    <td>{m.temperature} °C</td>
                    <td>{m.output.toLocaleString()}</td>
                    <td>
                      <button
                        className="link-button"
                        onClick={() => setSelected(m)}
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
                {!visible.length && (
                  <tr>
                    <td colSpan={7}>No equipment matches your filters.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </MeasuredTable>
        </div>
      </section>
      {selected && (
        <section className="panel detail-panel">
          <div className="section-heading">
            <h2>
              {selected.name} · {selected.id}
            </h2>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
          <p>
            {selected.line} · <Badge value={selected.status} />
          </p>
          <div className="detail-stats">
            <span>
              OEE <strong>{selected.oee}%</strong>
            </span>
            <span>
              Temperature <strong>{selected.temperature} °C</strong>
            </span>
            <span>
              Output <strong>{selected.output}</strong>
            </span>
          </div>
        </section>
      )}
    </>
  );
}

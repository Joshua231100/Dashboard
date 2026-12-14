import {
  useActionState,
  useOptimistic,
  useState,
  useTransition,
  useRef,
  useId,
} from "react";
import { useFormStatus } from "react-dom";
import { useIncidents } from "../context/AppContext";
import { machines, saveIncident, acknowledgeIncident } from "../data/mock";
import { PageHeading, Field, Badge } from "../components/Shared";
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="primary" disabled={pending} type="submit">
      {pending ? "Saving…" : "Create incident"}
    </button>
  );
}
function IncidentForm() {
  const { addIncident } = useIncidents();
  const form = useRef(null);
  const [result, action, pending] = useActionState(
    async (_previous, formData) => {
      const title = String(formData.get("title") || "").trim();
      const machineId = String(formData.get("machineId"));
      const severity = String(formData.get("severity"));
      if (
        title.length < 4 ||
        !machines.some((m) => m.id === machineId) ||
        !["Low", "Medium", "High"].includes(severity)
      )
        return {
          error: true,
          message: "Enter a valid title, machine and severity.",
        };
      try {
        const item = await saveIncident({
          id: "INC-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
          title,
          machineId,
          severity,
          status: "Open",
          createdAt: new Date().toISOString(),
        });
        addIncident(item);
        form.current?.reset();
        return { message: `Created ${item.id}`, error: false };
      } catch {
        return { message: "Could not save incident.", error: true };
      }
    },
    { message: "", error: false },
  );
  return (
    <section className="panel">
      <h2>Log an incident</h2>
      <form ref={form} action={action} className="incident-form">
        <fieldset disabled={pending}>
          <Field
            label="Incident title"
            name="title"
            required
            minLength={4}
            maxLength={100}
            placeholder="e.g. Conveyor motor fault"
          />
          <Field label="Machine" name="machineId" required>
            {machines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.name}
              </option>
            ))}
          </Field>
          <Field label="Severity" name="severity" defaultValue="Medium">
            {["Low", "Medium", "High"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Field>
          <SubmitButton />
        </fieldset>
      </form>
      <p
        role={result.error ? "alert" : "status"}
        className={result.error ? "error" : "muted"}
      >
        {result.message}
      </p>
    </section>
  );
}
export default function Incidents() {
  const { incidents, acknowledge } = useIncidents();
  const [optimistic, setOptimistic] = useOptimistic(incidents, (current, id) =>
    current.map((i) =>
      i.id === id ? { ...i, status: "Acknowledged", saving: true } : i,
    ),
  );
  const [pending, startTransition] = useTransition();
  const [simulateError, setSimulateError] = useState(false);
  const [error, setError] = useState("");
  const errorId = useId();
  function handleAck(id) {
    setError("");
    startTransition(async () => {
      setOptimistic(id);
      try {
        await acknowledgeIncident(id, simulateError);
        startTransition(() => acknowledge(id));
      } catch (e) {
        setError(e.message);
      }
    });
  }
  return (
    <>
      <PageHeading
        title="Incident management"
        description="Create records and acknowledge equipment issues with simulated API calls."
      />
      <div className="incident-grid">
        <IncidentForm />
        <section className="panel">
          <div className="section-heading">
            <h2>Incident register</h2>
            <span className="pill">
              {optimistic.filter((i) => i.status === "Open").length} open
            </span>
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={simulateError}
              disabled={pending}
              onChange={(e) => setSimulateError(e.target.checked)}
            />{" "}
            Simulate acknowledgement failure
          </label>
          <p className="error" id={errorId} role="alert">
            {error}
          </p>
          {optimistic.map((i) => (
            <article key={i.id} className="incident-row">
              <div>
                <small className="muted">
                  {i.id} · {i.machineId}
                </small>
                <h3>{i.title}</h3>
                <small className="muted">
                  {new Date(i.createdAt).toLocaleString()}
                </small>
                <div className="badges">
                  <Badge value={i.severity} />
                  <Badge value={i.status} />
                  {i.saving && <span className="muted">Saving…</span>}
                </div>
              </div>
              {i.status === "Open" && (
                <button
                  disabled={pending}
                  aria-describedby={errorId}
                  onClick={() => handleAck(i.id)}
                >
                  Acknowledge
                </button>
              )}
            </article>
          ))}
          {!optimistic.length && <p>No incidents recorded.</p>}
        </section>
      </div>
    </>
  );
}

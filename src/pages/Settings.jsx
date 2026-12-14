import { useSettings, useIncidents } from "../context/AppContext";
import { PageHeading, Field } from "../components/Shared";
export default function Settings() {
  const { theme, setTheme, refresh, setRefresh } = useSettings();
  const { reset } = useIncidents();
  return (
    <>
      <PageHeading
        title="Settings"
        description="Preferences are saved locally in your browser."
      />
      <section className="panel settings">
        <h2>Display and monitoring</h2>
        <Field
          label="Theme"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </Field>
        <label className="check">
          <input
            type="checkbox"
            checked={refresh}
            onChange={(e) => setRefresh(e.target.checked)}
          />{" "}
          Refresh dashboard clock every five seconds
        </label>
        <hr />
        <h2>Demo data</h2>
        <p className="muted">
          Reset the incident register to its original sample data. Machine
          readings are static.
        </p>
        <button
          onClick={() => {
            if (window.confirm("Reset all incident changes?")) reset();
          }}
        >
          Reset incidents
        </button>
      </section>
    </>
  );
}

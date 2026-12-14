import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useCallback,
} from "react";
import { initialIncidents } from "../data/mock";
import { incidentReducer } from "../data/selectors";
import {
  readStorage,
  useLocalStorage,
  usePersistValue,
} from "../hooks/useLocalStorage";
const SettingsContext = createContext(null);
const IncidentsContext = createContext(null);
export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("plantops.theme", "light");
  const [refresh, setRefresh] = useLocalStorage("plantops.refresh", true);
  const [incidents, dispatch] = useReducer(
    incidentReducer,
    initialIncidents,
    (fallback) => {
      const stored = readStorage("plantops.incidents", fallback);
      return Array.isArray(stored) ? stored : fallback;
    },
  );
  usePersistValue("plantops.incidents", incidents);
  const addIncident = useCallback(
    (incident) => dispatch({ type: "add", incident }),
    [],
  );
  const acknowledge = useCallback((id) => dispatch({ type: "ack", id }), []);
  const reset = useCallback(
    () => dispatch({ type: "reset", incidents: initialIncidents }),
    [],
  );
  const settings = useMemo(
    () => ({ theme, setTheme, refresh, setRefresh }),
    [theme, setTheme, refresh, setRefresh],
  );
  const incidentStore = useMemo(
    () => ({ incidents, addIncident, acknowledge, reset }),
    [incidents, addIncident, acknowledge, reset],
  );
  return (
    <SettingsContext.Provider value={settings}>
      <IncidentsContext.Provider value={incidentStore}>
        {children}
      </IncidentsContext.Provider>
    </SettingsContext.Provider>
  );
}
export function useSettings() {
  const value = useContext(SettingsContext);
  if (!value) throw new Error("Missing AppProvider");
  return value;
}
export function useIncidents() {
  const value = useContext(IncidentsContext);
  if (!value) throw new Error("Missing AppProvider");
  return value;
}

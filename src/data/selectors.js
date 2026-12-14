export function filterMachines(items, query, status) {
  const term = query.trim().toLowerCase();
  return items.filter(
    (m) =>
      (status === "All" || m.status === status) &&
      `${m.id} ${m.name} ${m.line}`.toLowerCase().includes(term),
  );
}
export function summarizeMachines(items) {
  return {
    total: items.length,
    running: items.filter((m) => m.status === "Running").length,
    output: items.reduce((sum, m) => sum + m.output, 0),
    averageOee: items.length
      ? Math.round(items.reduce((sum, m) => sum + m.oee, 0) / items.length)
      : 0,
  };
}
export function incidentReducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.incident, ...state];
    case "ack":
      return state.map((i) =>
        i.id === action.id ? { ...i, status: "Acknowledged" } : i,
      );
    case "reset":
      return action.incidents;
    default:
      throw new Error(`Unknown incident action: ${action.type}`);
  }
}

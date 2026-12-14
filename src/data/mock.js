export const machines = [
  {
    id: "M-101",
    name: "Filling station",
    line: "Line A",
    status: "Running",
    oee: 91,
    temperature: 64,
    output: 1260,
  },
  {
    id: "M-102",
    name: "Capping unit",
    line: "Line A",
    status: "Running",
    oee: 88,
    temperature: 58,
    output: 1190,
  },
  {
    id: "M-103",
    name: "Label applicator",
    line: "Line A",
    status: "Stopped",
    oee: 63,
    temperature: 42,
    output: 840,
  },
  {
    id: "M-201",
    name: "Packaging unit",
    line: "Line B",
    status: "Running",
    oee: 94,
    temperature: 61,
    output: 1380,
  },
  {
    id: "M-202",
    name: "Conveyor drive",
    line: "Line B",
    status: "Maintenance",
    oee: 72,
    temperature: 49,
    output: 920,
  },
  {
    id: "M-203",
    name: "Palletizer",
    line: "Line B",
    status: "Running",
    oee: 87,
    temperature: 67,
    output: 1150,
  },
  {
    id: "M-301",
    name: "Inspection camera",
    line: "Line C",
    status: "Running",
    oee: 96,
    temperature: 39,
    output: 1420,
  },
  {
    id: "M-302",
    name: "Case sealer",
    line: "Line C",
    status: "Running",
    oee: 85,
    temperature: 55,
    output: 1080,
  },
];
export const production = [
  { day: "Mon", actual: 7280, target: 8000, rejects: 120, oee: 81 },
  { day: "Tue", actual: 7850, target: 8000, rejects: 98, oee: 84 },
  { day: "Wed", actual: 7560, target: 8000, rejects: 140, oee: 82 },
  { day: "Thu", actual: 8210, target: 8000, rejects: 76, oee: 89 },
  { day: "Fri", actual: 8050, target: 8000, rejects: 88, oee: 87 },
  { day: "Sat", actual: 8350, target: 8000, rejects: 64, oee: 92 },
  { day: "Sun", actual: 9240, target: 9000, rejects: 71, oee: 85 },
];
export const initialIncidents = [
  {
    id: "INC-1001",
    machineId: "M-103",
    title: "Label alignment fault",
    severity: "High",
    status: "Open",
    createdAt: "2026-12-14T07:30:00Z",
  },
  {
    id: "INC-1002",
    machineId: "M-202",
    title: "Preventive maintenance",
    severity: "Medium",
    status: "Open",
    createdAt: "2026-12-14T06:10:00Z",
  },
  {
    id: "INC-1003",
    machineId: "M-101",
    title: "Temperature threshold warning",
    severity: "Low",
    status: "Acknowledged",
    createdAt: "2026-12-13T15:20:00Z",
  },
];
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export async function saveIncident(data) {
  await delay(650);
  return data;
}
export async function acknowledgeIncident(id, simulateError) {
  await delay(850);
  if (simulateError)
    throw new Error("Simulated network failure. Changes rolled back.");
  return id;
}
export function loadReport() {
  return delay(700).then(() => ({
    shift: "Day shift",
    author: "PlantOps demo",
    note: "Production exceeded the target on the last three days. Inspect label alignment and conveyor downtime before the next shift.",
  }));
}

import test from "node:test";
import assert from "node:assert/strict";
import {
  filterMachines,
  summarizeMachines,
  incidentReducer,
} from "../src/data/selectors.js";
import { machines, initialIncidents } from "../src/data/mock.js";
test("search is case insensitive and can filter by status", () => {
  assert.deepEqual(
    filterMachines(machines, "  line a ", "Running").map((m) => m.id),
    ["M-101", "M-102"],
  );
  assert.equal(filterMachines(machines, "invalid", "All").length, 0);
});
test("summary counts and aggregates machines", () => {
  assert.deepEqual(summarizeMachines(machines), {
    total: 8,
    running: 6,
    output: 9240,
    averageOee: 85,
  });
  assert.equal(summarizeMachines([]).averageOee, 0);
});
test("acknowledge does not mutate original incidents", () => {
  const id = initialIncidents[0].id;
  const next = incidentReducer(initialIncidents, { type: "ack", id });
  assert.equal(next[0].status, "Acknowledged");
  assert.equal(initialIncidents[0].status, "Open");
});
test("add and reset", () => {
  const incident = { id: "new", status: "Open" };
  const next = incidentReducer(initialIncidents, { type: "add", incident });
  assert.equal(next[0], incident);
  assert.equal(
    incidentReducer(next, { type: "reset", incidents: initialIncidents }),
    initialIncidents,
  );
});

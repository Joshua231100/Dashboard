import { memo, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
const colors = ["#16856a", "#e06154", "#df9a32"];
const grid = { strokeDasharray: "3 3", stroke: "var(--line)" };
const axis = { fontSize: 12, fill: "var(--muted)" };
const tip = {
  contentStyle: {
    background: "var(--panel)",
    border: "1px solid var(--line)",
    borderRadius: 8,
    color: "var(--text)",
  },
  itemStyle: { color: "var(--text)" },
  labelStyle: { color: "var(--text)" },
};
function Frame({ title, subtitle, children }) {
  return (
    <section className="panel chart-panel">
      <h2>{title}</h2>
      <p className="muted">{subtitle}</p>
      <div className="chart">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </section>
  );
}
export const ProductionChart = memo(function ProductionChart({ data }) {
  return (
    <Frame title="Production vs target" subtitle="Units produced per day">
      <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid {...grid} vertical={false} />
        <XAxis dataKey="day" tick={axis} />
        <YAxis tick={axis} />
        <Tooltip {...tip} />
        <Legend />
        <Bar
          dataKey="actual"
          name="Actual"
          fill="#3979d9"
          radius={[5, 5, 0, 0]}
        />
        <Bar
          dataKey="target"
          name="Target"
          fill="#95a9c1"
          radius={[5, 5, 0, 0]}
        />
      </BarChart>
    </Frame>
  );
});
export function OeeChart({ data }) {
  return (
    <Frame
      title="OEE trend"
      subtitle="Illustrative daily overall equipment effectiveness"
    >
      <LineChart data={data}>
        <CartesianGrid {...grid} vertical={false} />
        <XAxis dataKey="day" tick={axis} />
        <YAxis domain={[0, 100]} tick={axis} unit="%" />
        <Tooltip {...tip} />
        <Line
          dataKey="oee"
          name="OEE (%)"
          type="monotone"
          stroke="#16856a"
          strokeWidth={3}
          dot={{ r: 3 }}
        />
      </LineChart>
    </Frame>
  );
}
export function StatusChart({ machines }) {
  const data = useMemo(
    () =>
      ["Running", "Stopped", "Maintenance"].map((name) => ({
        name,
        value: machines.filter((m) => m.status === name).length,
      })),
    [machines],
  );
  return (
    <Frame title="Equipment status" subtitle="Machine count by operating state">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius="54%"
          outerRadius="78%"
          paddingAngle={3}
        >
          {data.map((d, i) => (
            <Cell key={d.name} fill={colors[i]} />
          ))}
        </Pie>
        <Legend />
        <Tooltip {...tip} />
      </PieChart>
    </Frame>
  );
}
export function RejectChart({ data }) {
  return (
    <Frame title="Quality losses" subtitle="Daily rejected units">
      <AreaChart data={data}>
        <CartesianGrid {...grid} vertical={false} />
        <XAxis dataKey="day" tick={axis} />
        <YAxis tick={axis} />
        <Tooltip {...tip} />
        <Area
          dataKey="rejects"
          name="Rejected units"
          type="monotone"
          stroke="#c66a38"
          fill="#e5a47c"
          fillOpacity={0.35}
        />
      </AreaChart>
    </Frame>
  );
}

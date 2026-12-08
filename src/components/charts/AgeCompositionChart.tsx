import type { WorldBankAgeComposition } from "@/types/worldBank.types";
import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#d4143a", "#3b82f6", "#8b5cf6"];
const GROUPS = [
  { key: "ages0To14", label: "Ages 0–14" },
  { key: "ages15To64", label: "Ages 15–64" },
  { key: "ages65Plus", label: "Ages 65+" },
] as const;

export default function AgeCompositionChart({
  composition,
}: {
  composition: WorldBankAgeComposition;
}) {
  const data = GROUPS.map(({ key, label }, index) => ({
    label,
    value: composition[key]?.value ?? 0,
    year: composition[key]?.year ?? null,
    fill: COLORS[index],
  }));
  const available = data.some(({ year }) => year !== null);

  if (!available)
    return (
      <p className="flex h-64 items-center justify-center text-sm text-slate-500">
        Age composition data is not available.
      </p>
    );

  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
      <div className="age-composition-pie relative h-56 w-56 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={92}
              stroke="#fff"
              strokeWidth={2}
            />
            <Tooltip
              formatter={(value) => `${Number(value).toFixed(1)}%`}
              contentStyle={{
                border: "1px solid #e2e8f0",
                borderRadius: 10,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="w-full max-w-xs space-y-3">
        {data.map(({ label, value, year, fill }) => (
          <li
            key={label}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span className="flex items-center gap-2 text-slate-600">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: fill }}
              />
              {label}
            </span>
            <span className="text-right font-semibold tabular-nums text-slate-800">
              {year === null ? "—" : `${value.toFixed(1)}% · ${year}`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

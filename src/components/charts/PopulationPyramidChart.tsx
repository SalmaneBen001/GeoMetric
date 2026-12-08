import type { WorldBankPopulationPyramidBand } from "@/types/worldBank.types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function PopulationPyramidChart({
  bands,
}: {
  bands: WorldBankPopulationPyramidBand[];
}) {
  const populationTotal = bands.reduce(
    (total, { female, male }) =>
      total + (female?.value ?? 0) + (male?.value ?? 0),
    0,
  );
  const data = bands.map(({ ageGroup, female, male }) => ({
    ageGroup,
    female:
      female?.value == null || populationTotal <= 0
        ? null
        : -(female.value / populationTotal) * 100,
    male:
      male?.value == null || populationTotal <= 0
        ? null
        : (male.value / populationTotal) * 100,
  }));
  const available = data.some(
    ({ female, male }) => female !== null || male !== null,
  );
  if (!available)
    return (
      <p className="flex h-80 items-center justify-center text-sm text-slate-500">
        Population pyramid data is not available.
      </p>
    );

  return (
    <div>
      <div className="mb-3 flex justify-center gap-5 text-xs text-slate-600">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-violet-500" />
          Female
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-brand" />
          Male
        </span>
      </div>
      <ResponsiveContainer width="100%" height={440}>
        <BarChart
          data={data}
          layout="vertical"
          stackOffset="sign"
          margin={{ top: 4, right: 12, bottom: 4, left: 4 }}
          barCategoryGap="14%"
        >
          <CartesianGrid horizontal={false} stroke="#e2e8f0" />
          <XAxis
            type="number"
            domain={[-10, 10]}
            ticks={[-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10]}
            tickFormatter={(value) => `${Math.abs(Number(value))}%`}
            tick={{ fill: "#64748b", fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: "#cbd5e1" }}
          />
          <YAxis
            type="category"
            dataKey="ageGroup"
            reversed
            interval={0}
            width={44}
            tick={{ fill: "#475569", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            formatter={(value, name) => [
              value == null
                ? "No data"
                : `${Math.abs(Number(value)).toFixed(2)}%`,
              name === "Female" ? "Female" : "Male",
            ]}
            labelFormatter={(label) => `Age ${label}`}
            contentStyle={{
              border: "1px solid #e2e8f0",
              borderRadius: 10,
              fontSize: 12,
            }}
          />
          <Bar
            dataKey="female"
            name="Female"
            stackId="population"
            fill="#8b5cf6"
            radius={[0, 4, 4, 0]}
          />
          <Bar
            dataKey="male"
            name="Male"
            stackId="population"
            fill="#d4143a"
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

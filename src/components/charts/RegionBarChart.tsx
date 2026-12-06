import type { DashboardRegion } from "@/types/region";
import {
  formatCompactNumber,
  formatPercent,
  formatRegion,
} from "@/utils/format";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface RegionBarChartProps {
  regions: {
    region: DashboardRegion;
    population: number;
    globalShare: number;
  }[];
}

export default function RegionBarChart({ regions }: RegionBarChartProps) {
  const sortedRegions = regions.toSorted((a, b) => b.population - a.population);

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={sortedRegions}
        layout="vertical"
        margin={{ top: 4, right: 36, bottom: 0, left: 0 }}
        barCategoryGap="30%"
      >
        <CartesianGrid
          horizontal={false}
          stroke="#e2e8f0"
          strokeDasharray="0"
        />
        <XAxis
          type="number"
          domain={[0, 0.6]}
          ticks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]}
          tickFormatter={(value) => formatPercent(value, 0)}
          tick={{ fill: "#64748b", fontSize: 11 }}
          tickLine={false}
          axisLine={{ stroke: "#cbd5e1" }}
        />
        <YAxis
          type="category"
          dataKey="region"
          tickFormatter={formatRegion}
          width={78}
          tick={{ fill: "#475569", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;

            const region = payload[0].payload as (typeof sortedRegions)[number];

            return (
              <div className="rounded-lg border border-slate-200 bg-white p-2 text-xs shadow-sm">
                <p className="mb-1 text-slate-700">
                  {formatRegion(String(label))}
                </p>
                <p className="text-brand">
                  Population: {formatCompactNumber(region.population)} (
                  {formatPercent(region.globalShare)})
                </p>
              </div>
            );
          }}
          cursor={{ fill: "#f1f5f9" }}
          contentStyle={{
            backgroundColor: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: 10,
            boxShadow: "0 4px 12px rgb(15 23 42 / 0.08)",
            fontSize: 12,
            opacity: 1,
          }}
        />
        <Bar
          dataKey="globalShare"
          fill="#d4143a"
          radius={[0, 5, 5, 0]}
          maxBarSize={18}
        >
          <LabelList
            dataKey="globalShare"
            position="right"
            formatter={formatPercent}
            fill="#334155"
            fontSize={11}
            fontWeight={600}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

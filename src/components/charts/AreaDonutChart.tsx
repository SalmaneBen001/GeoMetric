import type { DashboardRegion } from "@/types/region";
import { REGION_COLORS } from "@/utils/constants";
import {
  formatArea,
  formatCompactNumber,
  formatPercent,
  formatRegion,
} from "@/utils/format";
import { Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from "recharts";

interface AreaDonutChartProps {
  regions: {
    region: DashboardRegion;
    landArea: number;
    globalShare: number;
  }[];
}

export default function AreaDonutChart({ regions }: AreaDonutChartProps) {
  const sortedRegions = regions.toSorted((a, b) => b.landArea - a.landArea);
  const totalLandArea = regions.reduce(
    (total, region) => total + region.landArea,
    0,
  );

  return (
    <div className="flex min-h-52 flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
      <div className="relative h-48 w-48 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sortedRegions}
              dataKey="landArea"
              nameKey="region"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={76}
              paddingAngle={2}
              stroke="none"
              shape={(props) => (
                <Sector
                  {...props}
                  fill={REGION_COLORS[props.payload.region as DashboardRegion]}
                />
              )}
            ></Pie>
            <Tooltip
              wrapperStyle={{
                backgroundColor: "#fff",
                opacity: 1,
                zIndex: 20,
              }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;

                const region = payload[0]
                  .payload as (typeof sortedRegions)[number];

                return (
                  <div className="w-max rounded-lg border border-slate-200 bg-white p-2 text-xs shadow-sm">
                    <p className="mb-1 text-slate-700">
                      {formatRegion(region.region)}
                    </p>
                    <p
                      className="whitespace-nowrap"
                      style={{ color: REGION_COLORS[region.region] }}
                    >
                      Land area: {formatArea(region.landArea)} (
                      {formatPercent(region.globalShare)})
                    </p>
                  </div>
                );
              }}
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: 10,
                boxShadow: "0 4px 12px rgb(15 23 42 / 0.08)",
                fontSize: 12,
                opacity: 1,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-slate-800">
            {formatCompactNumber(totalLandArea)}
          </span>
          <span className="text-xs text-slate-500">Total km²</span>
        </div>
      </div>

      <ul className="w-full max-w-sm space-y-2">
        {sortedRegions.map(({ region, landArea, globalShare }) => (
          <li
            key={region}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 text-xs"
          >
            <span className="flex min-w-0 items-center gap-2 text-slate-600">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: REGION_COLORS[region] }}
                aria-hidden="true"
              />
              {formatRegion(region)}
            </span>
            <span className="text-right font-semibold tabular-nums text-slate-700">
              {formatPercent(globalShare)} — {formatArea(landArea)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

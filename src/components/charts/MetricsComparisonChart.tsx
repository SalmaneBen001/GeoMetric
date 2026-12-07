import type { Country } from "@/types/country";
import type { CountryWorldBankStats } from "@/types/worldBank.types";
import { formatArea, formatCompactNumber } from "@/utils/format";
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

interface MetricsComparisonChartProps {
  firstCountry: Country;
  secondCountry: Country;
  firstStats: CountryWorldBankStats | null | undefined;
  secondStats: CountryWorldBankStats | null | undefined;
}

type MetricKey = "population" | "area" | "gdp" | "lifeExpectancy";

interface ComparisonChartDatum {
  metric: string;
  metricKey: MetricKey;
  firstValue: number | null;
  secondValue: number | null;
  firstPercent: number | null;
  secondPercent: number | null;
  firstLabel: string;
  secondLabel: string;
}

function normalizePair(first: number | null, second: number | null) {
  const maximum = Math.max(first ?? 0, second ?? 0);
  return {
    firstPercent:
      first === null || maximum === 0 ? null : (first / maximum) * 100,
    secondPercent:
      second === null || maximum === 0 ? null : (second / maximum) * 100,
  };
}

function formatMetricValue(metric: MetricKey, value: number): string {
  switch (metric) {
    case "population":
      return formatCompactNumber(value);
    case "area":
      return formatArea(value);
    case "gdp":
      return `$${formatCompactNumber(value)}`;
    case "lifeExpectancy":
      return `${value.toFixed(1)} years`;
  }
}

function formatBarLabel(metric: MetricKey, value: number | null): string {
  if (value === null) return "";

  switch (metric) {
    case "population":
    case "area":
      return formatCompactNumber(value);
    case "gdp":
      return `$${formatCompactNumber(value)}`;
    case "lifeExpectancy":
      return value.toFixed(1);
  }
}

export default function MetricsComparisonChart({
  firstCountry,
  secondCountry,
  firstStats,
  secondStats,
}: MetricsComparisonChartProps) {
  const metrics: {
    label: string;
    key: MetricKey;
    first: number | null;
    second: number | null;
  }[] = [
    {
      label: "Population",
      key: "population",
      first: firstCountry.population,
      second: secondCountry.population,
    },
    {
      label: "Area",
      key: "area",
      first: firstCountry.area,
      second: secondCountry.area,
    },
    {
      label: "GDP (USD)",
      key: "gdp",
      first: firstStats?.gdp?.value ?? null,
      second: secondStats?.gdp?.value ?? null,
    },
    {
      label: "Life expectancy",
      key: "lifeExpectancy",
      first: firstStats?.lifeExpectancy?.value ?? null,
      second: secondStats?.lifeExpectancy?.value ?? null,
    },
  ];
  const data: ComparisonChartDatum[] = metrics.map((metric) => ({
    metric: metric.label,
    metricKey: metric.key,
    firstValue: metric.first,
    secondValue: metric.second,
    firstLabel: formatBarLabel(metric.key, metric.first),
    secondLabel: formatBarLabel(metric.key, metric.second),
    ...normalizePair(metric.first, metric.second),
  }));
  const hasUnavailableMetrics = data.some(
    (item) => item.firstValue === null || item.secondValue === null,
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
        {[
          { name: firstCountry.commonName, color: "#d4143a" },
          { name: secondCountry.commonName, color: "#475569" },
        ].map(({ name, color }) => (
          <span key={name} className="inline-flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            {name}
          </span>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart
          data={data}
          margin={{ top: 16, right: 12, bottom: 4, left: 0 }}
          barGap={12}
        >
          <CartesianGrid vertical={false} stroke="#e2e8f0" />
          <XAxis
            dataKey="metric"
            tick={{ fill: "#475569", fontSize: 11, fontWeight: 600 }}
            tickLine={false}
            axisLine={{ stroke: "#cbd5e1" }}
            interval={0}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={(value) => `${value}%`}
            tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600, dx: 6 }}
            tickLine={false}
            axisLine={false}
            tickMargin={2}
            width={38}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const item = payload[0].payload as ComparisonChartDatum;
              return (
                <div className="min-w-44 rounded-lg border border-slate-200 bg-white p-3 text-xs shadow-lg">
                  <p className="mb-2 font-semibold text-slate-800">
                    {item.metric}
                  </p>
                  <p className="mb-1 text-brand">
                    {firstCountry.commonName}:{" "}
                    {item.firstValue === null
                      ? "Unavailable"
                      : formatMetricValue(item.metricKey, item.firstValue)}
                  </p>
                  <p className="text-slate-600">
                    {secondCountry.commonName}:{" "}
                    {item.secondValue === null
                      ? "Unavailable"
                      : formatMetricValue(item.metricKey, item.secondValue)}
                  </p>
                </div>
              );
            }}
            cursor={{ fill: "#f1f5f9" }}
          />
          <Bar
            dataKey="firstPercent"
            name={firstCountry.commonName}
            fill="#d4143a"
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
          >
            <LabelList
              dataKey="firstLabel"
              position="top"
              fill="#334155"
              fontSize={10}
              fontWeight={600}
            />
          </Bar>
          <Bar
            dataKey="secondPercent"
            name={secondCountry.commonName}
            fill="#475569"
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
          >
            <LabelList
              dataKey="secondLabel"
              position="top"
              fill="#334155"
              fontSize={10}
              fontWeight={600}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-center text-xs text-slate-500">
        Bars show each country as a proportion of the higher value for that
        metric. Hover for actual values.
      </p>
      {hasUnavailableMetrics && (
        <p className="text-center text-xs text-slate-500">
          Some indicators are unavailable for one or both countries. Their bars
          are omitted.
        </p>
      )}
    </div>
  );
}

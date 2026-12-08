import Badge from "@/components/ui/Badge";
import type { Country } from "@/types/country";
import { formatFullNumber } from "@/utils/format";

interface ComparisonTableProps {
  firstCountry: Country;
  secondCountry: Country;
}

interface ComparisonRow {
  metric: string;
  firstValue: string;
  secondValue: string;
  difference: number | null;
}

function getPercentageDifference(first: number, second: number): number | null {
  if (first === 0) return null;
  return ((second - first) / first) * 100;
}

function getDensity(country: Country): number | null {
  return country.area > 0 ? country.population / country.area : null;
}

function formatDensity(value: number | null): string {
  return value === null ? "—" : `${value.toFixed(1)} / km²`;
}

function getCurrency(country: Country): string {
  const currency = country.currencies[0];
  if (!currency) return "—";
  return currency.code ? `${currency.name} (${currency.code})` : currency.name;
}

function formatDifference(value: number): string {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

export default function ComparisonTable({
  firstCountry,
  secondCountry,
}: ComparisonTableProps) {
  const firstDensity = getDensity(firstCountry);
  const secondDensity = getDensity(secondCountry);
  const rows: ComparisonRow[] = [
    {
      metric: "Population",
      firstValue: formatFullNumber(firstCountry.population),
      secondValue: formatFullNumber(secondCountry.population),
      difference: getPercentageDifference(
        firstCountry.population,
        secondCountry.population,
      ),
    },
    {
      metric: "Land Area",
      firstValue: `${formatFullNumber(firstCountry.area)} km²`,
      secondValue: `${formatFullNumber(secondCountry.area)} km²`,
      difference: getPercentageDifference(
        firstCountry.area,
        secondCountry.area,
      ),
    },
    {
      metric: "Population Density",
      firstValue: formatDensity(firstDensity),
      secondValue: formatDensity(secondDensity),
      difference:
        firstDensity === null || secondDensity === null
          ? null
          : getPercentageDifference(firstDensity, secondDensity),
    },
    {
      metric: "Capital City",
      firstValue: firstCountry.capitals[0] ?? "—",
      secondValue: secondCountry.capitals[0] ?? "—",
      difference: null,
    },
    {
      metric: "Currency",
      firstValue: getCurrency(firstCountry),
      secondValue: getCurrency(secondCountry),
      difference: null,
    },
    {
      metric: "Languages",
      firstValue: firstCountry.languages.length
        ? firstCountry.languages.join(", ")
        : "—",
      secondValue: secondCountry.languages.length
        ? secondCountry.languages.join(", ")
        : "—",
      difference: null,
    },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-slate-50 text-slate-600">
            <th scope="col" className="rounded-l-lg px-3 py-2.5 font-semibold">
              Metric
            </th>
            <th scope="col" className="px-3 py-2.5 font-semibold">
              {firstCountry.commonName}
            </th>
            <th scope="col" className="px-3 py-2.5 font-semibold">
              {secondCountry.commonName}
            </th>
            <th scope="col" className="rounded-r-lg px-3 py-2.5 font-semibold">
              Difference
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.metric}
              className="border-b border-slate-200 last:border-0"
            >
              <th
                scope="row"
                className="px-3 py-2.5 font-medium text-slate-600"
              >
                {row.metric}
              </th>
              <td className="px-3 py-2.5 font-semibold tabular-nums text-slate-700">
                {row.firstValue}
              </td>
              <td className="px-3 py-2.5 font-semibold tabular-nums text-slate-700">
                {row.secondValue}
              </td>
              <td className="px-3 py-2.5">
                {row.difference === null ? (
                  <span className="font-semibold text-slate-700">—</span>
                ) : (
                  <Badge
                    tone={
                      row.difference > 0
                        ? "positive"
                        : row.difference < 0
                          ? "negative"
                          : "neutral"
                    }
                  >
                    {formatDifference(row.difference)}
                  </Badge>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

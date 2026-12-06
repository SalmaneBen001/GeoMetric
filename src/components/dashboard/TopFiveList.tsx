import type { Country } from "@/types/country";
import { formatArea, formatCompactNumber } from "@/utils/format";
import { ArrowRight, Globe2, type LucideIcon } from "lucide-react";
import { Link } from "react-router";
import DashboardSection from "./DashboardSection";

interface TopFiveListProps {
  icon: LucideIcon;
  heading: string;
  viewDetailsTo: string;
  metric: "population" | "area";
  data: Country[];
}

export default function TopFiveList({
  icon,
  heading,
  viewDetailsTo,
  metric,
  data,
}: TopFiveListProps) {
  const maxValue = data[0]
    ? metric === "population"
      ? data[0].population
      : data[0].area
    : 0;

  return (
    <DashboardSection
      icon={icon}
      heading={heading}
      action={
        <Link
          to={viewDetailsTo}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      }
    >
      {data.length > 0 ? (
        <ol className="space-y-3">
          {data.map((country, index) => {
            const value =
              metric === "population" ? country.population : country.area;
            const barWidth = maxValue === 0 ? 0 : (value / maxValue) * 100;

            return (
              <li
                key={country.uuid}
                className="grid grid-cols-[1.25rem_minmax(0,1fr)_minmax(4rem,0.8fr)_5.5rem] items-center gap-2 text-sm sm:gap-3"
              >
                <span className="text-center text-xs font-semibold text-slate-400">
                  {index + 1}
                </span>
                <span className="flex min-w-0 items-center gap-2 font-medium text-slate-700">
                  {country.flag ? (
                    <img
                      src={country.flag}
                      alt=""
                      className="h-4 w-6 shrink-0 rounded-sm object-cover shadow-sm"
                    />
                  ) : (
                    <Globe2
                      className="h-4 w-6 shrink-0 text-slate-300"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">{country.commonName}</span>
                </span>
                <div
                  className="h-2 overflow-hidden rounded-full bg-slate-100"
                  aria-hidden="true"
                >
                  <span
                    className="block h-full rounded-full bg-brand transition-[width]"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
                <span className="whitespace-nowrap text-right text-xs font-semibold tabular-nums text-slate-700 sm:text-sm">
                  {metric === "population"
                    ? formatCompactNumber(country.population)
                    : formatArea(country.area)}
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="py-8 text-center text-sm text-slate-500">
          No country data available.
        </p>
      )}
    </DashboardSection>
  );
}

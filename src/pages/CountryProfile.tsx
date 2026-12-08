import AgeCompositionChart from "@/components/charts/AgeCompositionChart";
import PopulationPyramidChart from "@/components/charts/PopulationPyramidChart";
import CountryProfileOverview from "@/components/country-profile/CountryProfileOverview";
import Header from "@/components/layout/Header";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import SectionCard from "@/components/ui/SectionCard";
import useCountries from "@/hooks/useCountries";
import useWorldBankStats from "@/hooks/useWorldBankStats";
import { formatCompactNumber, formatPercent } from "@/utils/format";
import {
  ArrowLeft,
  ChartNoAxesCombined,
  Globe2,
  UserRoundClock,
  VenusAndMars,
} from "lucide-react";
import { Link, useParams } from "react-router";

function metricValue(
  value: number | null | undefined,
  kind: "currency" | "percent" | "years" = "currency",
) {
  if (value == null || !Number.isFinite(value)) return "—";
  if (kind === "percent") return formatPercent(value / 100);
  if (kind === "years") return `${value.toFixed(1)} years`;
  return `$${formatCompactNumber(value)}`;
}

function WorldBankMetric({
  label,
  value,
  year,
}: {
  label: string;
  value: string;
  year?: number;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-base font-bold tabular-nums text-slate-900">
        {value}
      </p>
      {year && (
        <p className="mt-0.5 text-[11px] text-slate-400">World Bank · {year}</p>
      )}
    </div>
  );
}

export default function CountryProfile() {
  const { countryName } = useParams();
  const { data: countries, isPending, isError, error } = useCountries();
  const country = countries?.find(
    ({ commonName }) => commonName.toLowerCase() === countryName?.toLowerCase(),
  );
  const worldBank = useWorldBankStats(country);

  if (isPending) return <LoadingState />;
  if (isError) return <ErrorState error={error} />;
  if (!country) {
    return (
      <div className="space-y-5">
        <Header>
          <div className="flex items-center gap-3">
            <Globe2 className="h-6 w-6 text-brand" />
            <h1>Country not found</h1>
          </div>
        </Header>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm text-slate-600">
            This country may have been removed or the profile link is invalid.
          </p>
          <Link
            to="/countries"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to countries
          </Link>
        </div>
      </div>
    );
  }

  const stats = worldBank.data;
  const metrics = stats
    ? [
        { label: "GDP", observation: stats.gdp },
        { label: "GDP per capita (PPP)", observation: stats.gdpPerCapitaPpp },
        {
          label: "GDP growth",
          observation: stats.gdpGrowth,
          kind: "percent" as const,
        },
        {
          label: "Life expectancy",
          observation: stats.lifeExpectancy,
          kind: "years" as const,
        },
        {
          label: "Unemployment",
          observation: stats.unemployment,
          kind: "percent" as const,
        },
        {
          label: "Inflation",
          observation: stats.inflation,
          kind: "percent" as const,
        },
        {
          label: "Literacy",
          observation: stats.literacy,
          kind: "percent" as const,
        },
        {
          label: "Exports (% of GDP)",
          observation: stats.exports,
          kind: "percent" as const,
        },
        {
          label: "Imports (% of GDP)",
          observation: stats.imports,
          kind: "percent" as const,
        },
      ]
    : [];

  return (
    <div className="min-w-0 space-y-5">
      <Header>
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/countries"
            aria-label="Back to countries"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-brand"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex min-w-0 items-center gap-3">
            <Globe2
              className="h-6 w-6 shrink-0 text-brand"
              aria-hidden="true"
            />
            <h1 className="truncate">Country Profile</h1>
          </div>
        </div>
      </Header>
      <CountryProfileOverview country={country} />

      <SectionCard
        icon={ChartNoAxesCombined}
        heading="Economic & Social Indicators"
      >
        {worldBank.isPending ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="h-20 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
        ) : worldBank.isError ? (
          <p className="text-sm text-amber-700">
            World Bank indicators could not be loaded. Country information is
            still available.
          </p>
        ) : !stats ? (
          <p className="text-sm text-slate-500">
            World Bank indicators are unavailable for this country.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {metrics.map(({ label, observation, kind }) => (
              <WorldBankMetric
                key={label}
                label={label}
                value={metricValue(observation?.value, kind)}
                year={observation?.year}
              />
            ))}
          </div>
        )}
      </SectionCard>

      {stats && (
        <>
          <SectionCard icon={UserRoundClock} heading="Population by Age">
            <AgeCompositionChart composition={stats.ageComposition} />
          </SectionCard>
          <SectionCard icon={VenusAndMars} heading="Population Pyramid">
            <PopulationPyramidChart bands={stats.populationPyramid} />
          </SectionCard>
        </>
      )}
      {!stats && !worldBank.isPending && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
          Population charts are unavailable because this country has no World
          Bank data.
        </div>
      )}
      {stats && (
        <p className="px-1 text-xs text-slate-400">
          World Bank Development Indicators · latest available observations per
          indicator.
        </p>
      )}
    </div>
  );
}

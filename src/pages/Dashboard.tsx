import RegionBarChart from "@/components/charts/RegionBarChart";
import AreaDonutChart from "@/components/charts/AreaDonutChart";
import DashboardSection from "@/components/dashboard/DashboardSection";
import StatsRow from "@/components/dashboard/StatsRow";
import TopFiveList from "@/components/dashboard/TopFiveList";
import Header from "@/components/layout/Header";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import useCountries from "@/hooks/useCountries";
import {
  landAreaByRegion,
  populationByRegion,
  topCurrency,
  topFiveByLandArea,
  topFiveByPopulation,
} from "@/utils/aggregate";
import { formatArea, formatCompactNumber, formatRegion } from "@/utils/format";
import {
  ChartNoAxesColumn,
  ChartNoAxesColumnIncreasing,
  ChartPie,
  Mountain,
  Trophy,
} from "lucide-react";

export default function Dashboard() {
  const { data: countries, isPending, isError, error } = useCountries();

  const regionsPopulation = populationByRegion(countries ?? []);
  const regionsLandArea = landAreaByRegion(countries ?? []);
  const topFivePopulation = topFiveByPopulation(countries ?? []);
  const topFiveArea = topFiveByLandArea(countries ?? []);
  const globalPopulation = formatCompactNumber(
    regionsPopulation.reduce((total, region) => total + region.population, 0),
  );
  const totalArea = formatArea(
    regionsLandArea.reduce((total, region) => total + region.landArea, 0),
  );
  const topRegion = regionsPopulation.toSorted(
    (a, b) => b.population - a.population,
  )[0]?.region;
  const formattedTopRegion = topRegion ? formatRegion(topRegion) : "—";

  if (isPending) return <LoadingState />;
  if (isError) return <ErrorState error={error} />;

  return (
    <div className="min-w-0 space-y-5">
      <Header>
        <div className="flex items-center gap-3">
          <ChartNoAxesColumnIncreasing
            className="h-6 w-6 text-brand"
            aria-hidden="true"
          />
          <h1>Dashboard (Overview)</h1>
        </div>
      </Header>
      <StatsRow
        totalCountries={String(countries.length)}
        globalPopulation={globalPopulation}
        totalArea={totalArea}
        topRegion={formattedTopRegion}
        topCurrency={topCurrency(countries) || "—"}
      />
      <DashboardSection icon={ChartNoAxesColumn} heading="Population By Region">
        <RegionBarChart regions={regionsPopulation} />
      </DashboardSection>
      <DashboardSection icon={ChartPie} heading="Land Area By Region">
        <AreaDonutChart regions={regionsLandArea} />
      </DashboardSection>
      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
        <TopFiveList
          icon={Trophy}
          heading="Top 5 by Population"
          viewDetailsTo="/countries?sortBy=population&order=desc"
          metric="population"
          data={topFivePopulation}
        />
        <TopFiveList
          icon={Mountain}
          heading="Top 5 by Area"
          viewDetailsTo="/countries?sortBy=area&order=desc"
          metric="area"
          data={topFiveArea}
        />
      </div>
    </div>
  );
}

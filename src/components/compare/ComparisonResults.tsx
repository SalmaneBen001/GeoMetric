import MetricsComparisonChart from "@/components/charts/MetricsComparisonChart";
import ErrorState from "@/components/ui/ErrorState";
import SectionCard from "@/components/ui/SectionCard";
import useWorldBankStats from "@/hooks/useWorldBankStats";
import type { Country } from "@/types/country";
import { ChartNoAxesColumn, Grid2x2Plus, LoaderCircle } from "lucide-react";
import ComparisonTable from "./ComparisonTable";

interface ComparisonResultsProps {
  firstCountry: Country;
  secondCountry: Country;
}

export default function ComparisonResults({
  firstCountry,
  secondCountry,
}: ComparisonResultsProps) {
  const firstQuery = useWorldBankStats(firstCountry);
  const secondQuery = useWorldBankStats(secondCountry);
  const error = firstQuery.error ?? secondQuery.error;
  const isLoading = firstQuery.isFetching || secondQuery.isFetching;

  return (
    <div className="space-y-4">
      <SectionCard icon={ChartNoAxesColumn} heading="Key Metrics Comparison">
        {error ? (
          <ErrorState error={error} />
        ) : isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-center gap-3 p-8 text-sm font-medium text-slate-600"
          >
            <LoaderCircle
              className="h-5 w-5 animate-spin text-brand"
              aria-hidden="true"
            />
            Loading comparison data...
          </div>
        ) : (
          <MetricsComparisonChart
            firstCountry={firstCountry}
            secondCountry={secondCountry}
            firstStats={firstQuery.data}
            secondStats={secondQuery.data}
          />
        )}
      </SectionCard>
      <SectionCard icon={Grid2x2Plus} heading="Detailed Comparison">
        <ComparisonTable
          firstCountry={firstCountry}
          secondCountry={secondCountry}
        />
      </SectionCard>
    </div>
  );
}

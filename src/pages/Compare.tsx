import CountrySelectionRow from "@/components/compare/CountrySelectionRow";
import Header from "@/components/layout/Header";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import useCountries from "@/hooks/useCountries";
import useCompare from "@/hooks/useCompare";
import { Scale } from "lucide-react";
import ComparisonResults from "@/components/compare/ComparisonResults";

export default function Compare() {
  const { data: countries, isPending, isError, error } = useCountries();
  const comparison = useCompare(countries ?? []);

  if (isPending) return <LoadingState />;
  if (isError) return <ErrorState error={error} />;

  return (
    <div className="min-w-0 space-y-5">
      <Header>
        <div className="flex items-center gap-3">
          <Scale className="h-6 w-6 text-brand" aria-hidden="true" />
          <h1>Compare Countries</h1>
        </div>
      </Header>
      <CountrySelectionRow
        countries={countries}
        firstCountryName={comparison.firstCountryName}
        secondCountryName={comparison.secondCountryName}
        onFirstCountryChange={(name) =>
          comparison.set(name, comparison.secondCountryName)
        }
        onSecondCountryChange={(name) =>
          comparison.set(comparison.firstCountryName, name)
        }
      />
      {comparison.firstCountry && comparison.secondCountry && (
        <ComparisonResults
          firstCountry={comparison.firstCountry}
          secondCountry={comparison.secondCountry}
        />
      )}
    </div>
  );
}

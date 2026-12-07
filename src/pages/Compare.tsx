import CountrySelectionRow from "@/components/compare/CountrySelectionRow";
import Header from "@/components/layout/Header";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import useCountries from "@/hooks/useCountries";
import { Scale } from "lucide-react";

export default function Compare() {
  const { data: countries, isPending, isError, error } = useCountries();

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
      <CountrySelectionRow countries={countries} />
    </div>
  );
}

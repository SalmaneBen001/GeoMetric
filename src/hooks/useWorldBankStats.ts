import { fetchCountryWorldBankStats, getWorldBankCountryCode } from "@/api/worldBank";
import type { Country } from "@/types/country";
import { useQuery } from "@tanstack/react-query";

export default function useWorldBankStats(country: Country) {
  const countryCode = getWorldBankCountryCode(country);

  return useQuery({
    queryKey: ["worldBankStats", countryCode],
    queryFn: () => fetchCountryWorldBankStats(country),
    enabled: countryCode !== null,
    staleTime: 24 * 60 * 60 * 1000,
  });
}

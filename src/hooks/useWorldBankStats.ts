import { fetchCountryWorldBankStats, getWorldBankCountryCode } from "@/api/worldBank";
import type { Country } from "@/types/country";
import { useQuery } from "@tanstack/react-query";

export default function useWorldBankStats(country: Country | undefined) {
  const countryCode = country ? getWorldBankCountryCode(country) : null;

  return useQuery({
    queryKey: ["worldBankStats", countryCode],
    queryFn: () => {
      if (!country) throw new Error("Country is required to load World Bank statistics");
      return fetchCountryWorldBankStats(country);
    },
    enabled: country !== undefined,
    staleTime: 24 * 60 * 60 * 1000,
  });
}

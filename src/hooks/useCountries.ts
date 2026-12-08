import { fetchAllCountries } from "@/api/countries";
import { useQuery } from "@tanstack/react-query";

const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;
const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;

export default function useCountries() {
  return useQuery({
    queryKey: ["countries"],
    queryFn: fetchAllCountries,
    staleTime: TWO_DAYS,
    gcTime: THREE_DAYS,
    retry: false,
    refetchOnWindowFocus: false,
  });
}
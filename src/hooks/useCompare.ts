import type { Country } from "@/types/country";
import { useAppSettings } from "@/contexts/useAppSettings";
import { useSearchParams } from "react-router";

export default function useCompare(countries: Country[]) {
    const { settings } = useAppSettings();
    const [countryParams, setCountryParams] = useSearchParams();

    const firstCountryName = countryParams.has("a")
        ? countryParams.get("a") ?? ""
        : settings.defaultComparisonPair.first;
    const secondCountryName = countryParams.has("b")
        ? countryParams.get("b") ?? ""
        : settings.defaultComparisonPair.second;
    const firstCountry = countries.find(({ commonName }) => commonName === firstCountryName) ?? null;
    const secondCountry = countries.find(({ commonName }) => commonName === secondCountryName) ?? null;

    function set(first: string, second: string): void {
        const params = new URLSearchParams(countryParams);

        params.set("a", first);

        params.set("b", second);

        setCountryParams(params);
    }

    return {
        firstCountryName,
        secondCountryName,
        firstCountry,
        secondCountry,
        set,
    };
}

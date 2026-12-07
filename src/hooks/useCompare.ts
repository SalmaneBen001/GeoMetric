import type { Country } from "@/types/country";
import { useSearchParams } from "react-router";

export default function useCompare(countries: Country[]) {
    const [countryParams, setCountryParams] = useSearchParams();

    const firstCountryName = countryParams.get("a") ?? "";
    const secondCountryName = countryParams.get("b") ?? "";
    const firstCountry = countries.find(({ commonName }) => commonName === firstCountryName) ?? null;
    const secondCountry = countries.find(({ commonName }) => commonName === secondCountryName) ?? null;

    function set(first: string, second: string): void {
        const params = new URLSearchParams(countryParams);

        if (first) params.set("a", first);
        else params.delete("a");

        if (second) params.set("b", second);
        else params.delete("b");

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

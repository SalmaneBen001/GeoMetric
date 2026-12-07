import { useSearchParams } from "react-router";

export default function useCompare() {
    const [countryParams, setCountryParams] = useSearchParams();

    const firstCountry = countryParams.get("a") ?? "";
    const secondCountry = countryParams.get("b") ?? "";

    function set(first: string, second: string): void {
        const params = new URLSearchParams(countryParams);

        if (first) params.set("a", first);
        else params.delete("a");

        if (second) params.set("b", second);
        else params.delete("b");

        setCountryParams(params);
    }

    return { firstCountry, secondCountry, set };
}
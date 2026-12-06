import { DASHBOARD_REGIONS } from "@/utils/constants";
import { REGIONS, type DashboardRegion } from "@/types/region";
import type { Country } from "@/types/country";

interface CurrenciesUsage {
    currency: string;
    usage: number;
}

function totalForRegion(
    countries: Country[],
    region: DashboardRegion,
    metric: "population" | "area",
): number {
    return countries
        .filter((country) => {
            const countryRegion = country.region.trim().toLowerCase();

            return region === "other"
                ? !REGIONS.some(({ value }) => value === countryRegion)
                : countryRegion === region;
        })
        .reduce((total, country) => total + country[metric], 0);
}

export function populationByRegion(countries: Country[]) {
    const worldPopulation = countries.reduce(
        (total, country) => total + country.population,
        0,
    );

    return DASHBOARD_REGIONS.map((region) => {
        const population = totalForRegion(countries, region, "population");

        return {
            region,
            population,
            globalShare:
                worldPopulation === 0 ? 0 : population / worldPopulation,
        };
    });
}

export function landAreaByRegion(countries: Country[]) {
    const worldLandArea = countries.reduce(
        (total, country) => total + country.area,
        0,
    );

    return DASHBOARD_REGIONS.map((region) => {
        const landArea = totalForRegion(countries, region, "area");

        return {
            region,
            landArea,
            globalShare: worldLandArea === 0 ? 0 : landArea / worldLandArea,
        };
    });
}

export function topFiveByPopulation(countries: Country[]): Country[] {
    return topFiveBy(countries, "population");
}

export function topFiveByLandArea(countries: Country[]): Country[] {
    return topFiveBy(countries, "area");
}

function topFiveBy(countries: Country[], metric: "population" | "area"): Country[] {
    return countries.toSorted((a, b) => b[metric] - a[metric]).slice(0, 5);
}

export function topCurrency(countries: Country[]): string {
    const currenciesUsage: CurrenciesUsage[] = [];

    countries.forEach((country) => {
        country.currencies.forEach((currency) => {
            const existingCurrency = currenciesUsage.find(
                (usage) => usage.currency === currency.name,
            );

            if (existingCurrency) {
                existingCurrency.usage += 1;
            } else {
                currenciesUsage.push({ currency: currency.name, usage: 1 });
            }
        });
    });

    return currenciesUsage.toSorted((a, b) => b.usage - a.usage)[0]?.currency ?? "";
}

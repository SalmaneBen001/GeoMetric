import type { Country } from "@/types/country";
import type {
    CountryWorldBankStats,
    WorldBankAgeComposition,
    WorldBankApiResponse,
    WorldBankFiveYearAgeGroup,
    WorldBankObservation,
    WorldBankPopulationPyramidBand,
    WorldBankRawObservation,
} from "@/types/worldBank.types";
import { getJson } from "./client";

export const WORLD_BANK_SOURCE_IDS = {
    worldDevelopmentIndicators: 2,
} as const;

export const WORLD_BANK_INDICATORS = {
    gdp: "NY.GDP.MKTP.CD",
    gdpPerCapitaPpp: "NY.GDP.PCAP.PP.CD",
    gdpGrowth: "NY.GDP.MKTP.KD.ZG",
    unemployment: "SL.UEM.TOTL.ZS",
    lifeExpectancy: "SP.DYN.LE00.IN",
    inflation: "FP.CPI.TOTL.ZG",
    literacy: "SE.ADT.LITR.ZS",
    exports: "NE.EXP.GNFS.ZS",
    imports: "NE.IMP.GNFS.ZS",
} as const;

type WorldBankMetric = keyof typeof WORLD_BANK_INDICATORS;

export const WORLD_BANK_AGE_COMPOSITION_INDICATORS = {
    ages0To14: "SP.POP.0014.TO.ZS",
    ages15To64: "SP.POP.1564.TO.ZS",
    ages65Plus: "SP.POP.65UP.TO.ZS",
} as const;

export const WORLD_BANK_POPULATION_PYRAMID_INDICATORS = [
    { ageGroup: "0-4", female: "SP.POP.0004.FE.5Y", male: "SP.POP.0004.MA.5Y" },
    { ageGroup: "5-9", female: "SP.POP.0509.FE.5Y", male: "SP.POP.0509.MA.5Y" },
    { ageGroup: "10-14", female: "SP.POP.1014.FE.5Y", male: "SP.POP.1014.MA.5Y" },
    { ageGroup: "15-19", female: "SP.POP.1519.FE.5Y", male: "SP.POP.1519.MA.5Y" },
    { ageGroup: "20-24", female: "SP.POP.2024.FE.5Y", male: "SP.POP.2024.MA.5Y" },
    { ageGroup: "25-29", female: "SP.POP.2529.FE.5Y", male: "SP.POP.2529.MA.5Y" },
    { ageGroup: "30-34", female: "SP.POP.3034.FE.5Y", male: "SP.POP.3034.MA.5Y" },
    { ageGroup: "35-39", female: "SP.POP.3539.FE.5Y", male: "SP.POP.3539.MA.5Y" },
    { ageGroup: "40-44", female: "SP.POP.4044.FE.5Y", male: "SP.POP.4044.MA.5Y" },
    { ageGroup: "45-49", female: "SP.POP.4549.FE.5Y", male: "SP.POP.4549.MA.5Y" },
    { ageGroup: "50-54", female: "SP.POP.5054.FE.5Y", male: "SP.POP.5054.MA.5Y" },
    { ageGroup: "55-59", female: "SP.POP.5559.FE.5Y", male: "SP.POP.5559.MA.5Y" },
    { ageGroup: "60-64", female: "SP.POP.6064.FE.5Y", male: "SP.POP.6064.MA.5Y" },
    { ageGroup: "65-69", female: "SP.POP.6569.FE.5Y", male: "SP.POP.6569.MA.5Y" },
    { ageGroup: "70-74", female: "SP.POP.7074.FE.5Y", male: "SP.POP.7074.MA.5Y" },
    { ageGroup: "75-79", female: "SP.POP.7579.FE.5Y", male: "SP.POP.7579.MA.5Y" },
    { ageGroup: "80+", female: "SP.POP.80UP.FE.5Y", male: "SP.POP.80UP.MA.5Y" },
] as const satisfies ReadonlyArray<{
    ageGroup: WorldBankFiveYearAgeGroup;
    female: string;
    male: string;
}>;

export function getWorldBankCountryCode(country: Country): string | null {
    if (country.codeA2 === "XK") return "XKX";

    if (!country.codeA3 || country.codeA3 === "UNK") return null;

    return country.codeA3;
}

function emptyCountryStats(countryCode: string): CountryWorldBankStats {
    const ageComposition: WorldBankAgeComposition = {
        ages0To14: null,
        ages15To64: null,
        ages65Plus: null,
    };

    const populationPyramid: WorldBankPopulationPyramidBand[] =
        WORLD_BANK_POPULATION_PYRAMID_INDICATORS.map(({ ageGroup }) => ({
            ageGroup,
            female: null,
            male: null,
        }));

    return {
        countryCode,
        gdp: null,
        gdpPerCapitaPpp: null,
        gdpGrowth: null,
        unemployment: null,
        lifeExpectancy: null,
        inflation: null,
        literacy: null,
        exports: null,
        imports: null,
        ageComposition,
        populationPyramid,
    };
}

function normalizeObservation(
    observation: WorldBankRawObservation,
): WorldBankObservation | null {
    const year = Number(observation.date);

    if (observation.value === null || !Number.isFinite(year)) return null;

    return { value: observation.value, year };
}

export async function fetchCountryWorldBankStats(
    country: Country,
): Promise<CountryWorldBankStats | null> {
    const countryCode = getWorldBankCountryCode(country);
    if (!countryCode) return null;

    const indicatorCodes = [
        ...Object.values(WORLD_BANK_INDICATORS),
        ...Object.values(WORLD_BANK_AGE_COMPOSITION_INDICATORS),
        ...WORLD_BANK_POPULATION_PYRAMID_INDICATORS.flatMap(({ female, male }) => [female, male]),
    ].join(";");
    const url = new URL(
        `https://api.worldbank.org/v2/country/${countryCode}/indicator/${indicatorCodes}`,
    );
    url.searchParams.set("source", String(WORLD_BANK_SOURCE_IDS.worldDevelopmentIndicators));
    url.searchParams.set("format", "json");
    url.searchParams.set("mrnev", "1");
    url.searchParams.set("per_page", "100");

    const response = await getJson<WorldBankApiResponse<WorldBankRawObservation>>(url.toString());
    const stats = emptyCountryStats(countryCode);
    const indicatorToMetric = Object.fromEntries(
        Object.entries(WORLD_BANK_INDICATORS).map(([metric, indicator]) => [indicator, metric]),
    ) as Record<string, WorldBankMetric>;
    const indicatorToAgeComposition = Object.fromEntries(
        Object.entries(WORLD_BANK_AGE_COMPOSITION_INDICATORS).map(([field, indicator]) => [indicator, field]),
    ) as Record<string, keyof WorldBankAgeComposition>;
    const indicatorToPyramidPoint = new Map<string, {
        ageGroup: WorldBankFiveYearAgeGroup;
        sex: "female" | "male";
    }>();

    for (const { ageGroup, female, male } of WORLD_BANK_POPULATION_PYRAMID_INDICATORS) {
        indicatorToPyramidPoint.set(female, { ageGroup, sex: "female" });
        indicatorToPyramidPoint.set(male, { ageGroup, sex: "male" });
    }

    for (const observation of response[1] ?? []) {
        const indicator = observation.indicator.id;
        const value = normalizeObservation(observation);
        const metric = indicatorToMetric[indicator];
        if (metric) {
            stats[metric] = value;
            continue;
        }

        const ageCompositionField = indicatorToAgeComposition[indicator];
        if (ageCompositionField) {
            stats.ageComposition[ageCompositionField] = value;
            continue;
        }

        const pyramidPoint = indicatorToPyramidPoint.get(indicator);
        if (!pyramidPoint) continue;

        const band = stats.populationPyramid.find(
            ({ ageGroup }) => ageGroup === pyramidPoint.ageGroup,
        );
        if (band) band[pyramidPoint.sex] = value;
    }

    return stats;
}

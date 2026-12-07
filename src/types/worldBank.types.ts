export interface WorldBankObservation {
    value: number;
    year: number;
}

export interface WorldBankRawObservation {
    indicator: {
        id: string;
        value: string;
    };
    country: {
        id: string;
        value: string;
    };
    countryiso3code: string;
    date: string;
    value: number | null;
    unit?: string;
    obs_status?: string;
    decimal?: number;
}

export interface WorldBankPaginationMetadata {
    page: number;
    pages: number;
    per_page: number | string;
    total: number;
    sourceid: number | string | null;
    lastupdated?: string;
}

export type WorldBankApiResponse<T> = [
    WorldBankPaginationMetadata,
    T[] | null,
];

export interface CountryWorldBankStats {
    countryCode: string;
    gdp: WorldBankObservation | null;
    gdpPerCapitaPpp: WorldBankObservation | null;
    gdpGrowth: WorldBankObservation | null;
    unemployment: WorldBankObservation | null;
    lifeExpectancy: WorldBankObservation | null;
    inflation: WorldBankObservation | null;
    literacy: WorldBankObservation | null;
    exports: WorldBankObservation | null;
    imports: WorldBankObservation | null;
    ageComposition: WorldBankAgeComposition;
    populationPyramid: WorldBankPopulationPyramidBand[];
}

export type PopulationSex = "female" | "male";

export interface WorldBankAgeComposition {
    ages0To14: WorldBankObservation | null;
    ages15To64: WorldBankObservation | null;
    ages65Plus: WorldBankObservation | null;
}

export const WORLD_BANK_FIVE_YEAR_AGE_GROUPS = [
    "0-4", "5-9", "10-14", "15-19", "20-24", "25-29", "30-34",
    "35-39", "40-44", "45-49", "50-54", "55-59", "60-64", "65-69",
    "70-74", "75-79", "80+",
] as const;

export type WorldBankFiveYearAgeGroup = (typeof WORLD_BANK_FIVE_YEAR_AGE_GROUPS)[number];

export interface WorldBankPopulationPyramidBand {
    ageGroup: WorldBankFiveYearAgeGroup;
    female: WorldBankObservation | null;
    male: WorldBankObservation | null;
}

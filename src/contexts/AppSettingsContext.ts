import { createContext } from "react";
import type { RegionFilterPills } from "@/types/region";

export type CountryViewPreference = "list" | "grid";
export const ROWS_PER_PAGE_OPTIONS = [12, 24, 48] as const;
export type RowsPerPage = (typeof ROWS_PER_PAGE_OPTIONS)[number];

export interface AppSettings {
  countryView: CountryViewPreference;
  rowsPerPage: RowsPerPage;
  defaultRegion: RegionFilterPills;
  defaultComparisonPair: {
    first: string;
    second: string;
  };
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  countryView: "list",
  rowsPerPage: 12,
  defaultRegion: "all",
  defaultComparisonPair: { first: "", second: "" },
};

export interface AppSettingsState {
  settings: AppSettings;
  storageError: string | null;
}

export interface AppSettingsContextValue extends AppSettingsState {
  saveSettings: (settings: AppSettings) => boolean;
}

export const AppSettingsContext =
  createContext<AppSettingsContextValue | null>(null);

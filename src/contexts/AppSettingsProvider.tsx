import {
  AppSettingsContext,
  DEFAULT_APP_SETTINGS,
  ROWS_PER_PAGE_OPTIONS,
  type AppSettings,
  type AppSettingsState,
  type RowsPerPage,
} from "@/contexts/AppSettingsContext";
import { REGION_FILTER_VALUES } from "@/utils/constants";
import { useCallback, useState, type ReactNode } from "react";
import type { RegionFilterPills } from "@/types/region";

const STORAGE_KEY = "geometric-settings";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRegion(value: unknown): value is RegionFilterPills {
  return (
    typeof value === "string" &&
    REGION_FILTER_VALUES.some((region) => region === value)
  );
}

function isRowsPerPage(value: unknown): value is RowsPerPage {
  return ROWS_PER_PAGE_OPTIONS.some((rows) => rows === value);
}

function parseSettings(value: unknown): AppSettings {
  if (!isRecord(value)) {
    throw new Error("Stored settings have an unsupported format.");
  }

  const countryView = value.countryView ?? DEFAULT_APP_SETTINGS.countryView;
  const rowsPerPage = value.rowsPerPage ?? DEFAULT_APP_SETTINGS.rowsPerPage;
  const defaultRegion = value.defaultRegion ?? DEFAULT_APP_SETTINGS.defaultRegion;
  const pair = value.defaultComparisonPair;
  const defaultComparisonPair =
    pair === undefined
      ? DEFAULT_APP_SETTINGS.defaultComparisonPair
      : isRecord(pair) &&
          typeof pair.first === "string" &&
          typeof pair.second === "string"
        ? { first: pair.first, second: pair.second }
        : null;

  if (
    (countryView !== "list" && countryView !== "grid") ||
    !isRowsPerPage(rowsPerPage) ||
    !isRegion(defaultRegion) ||
    defaultComparisonPair === null
  ) {
    throw new Error("Stored settings have invalid values.");
  }

  return {
    countryView,
    rowsPerPage,
    defaultRegion,
    defaultComparisonPair,
  };
}

function readInitialState(): AppSettingsState {
  try {
    const storedSettings = window.localStorage.getItem(STORAGE_KEY);
    if (!storedSettings) {
      return { settings: DEFAULT_APP_SETTINGS, storageError: null };
    }

    const parsed: unknown = JSON.parse(storedSettings);
    return { settings: parseSettings(parsed), storageError: null };
  } catch (error) {
    console.error("Unable to load saved settings.", error);
    return {
      settings: DEFAULT_APP_SETTINGS,
      storageError: "Saved settings could not be loaded. Defaults are in use.",
    };
  }
}

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(readInitialState);

  const saveSettings = useCallback((settings: AppSettings) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setState({ settings, storageError: null });
      return true;
    } catch (error) {
      console.error("Unable to save settings.", error);
      setState((current) => ({
        ...current,
        storageError: "Settings could not be saved. Please try again.",
      }));
      return false;
    }
  }, []);

  return (
    <AppSettingsContext.Provider value={{ ...state, saveSettings }}>
      {children}
    </AppSettingsContext.Provider>
  );
}

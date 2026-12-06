import type { DashboardRegion, RegionFilterPills } from "@/types/region";
import { REGIONS } from "@/types/region";

export const REGION_OPTIONS: readonly {
  label: string;
  value: RegionFilterPills;
}[] = [{ label: "All", value: "all" }, ...REGIONS];

export const REGION_FILTER_VALUES: readonly RegionFilterPills[] =
  REGION_OPTIONS.map(({ value }) => value);

export const DASHBOARD_REGIONS: readonly DashboardRegion[] = [
  ...REGIONS.map(({ value }) => value),
  "other",
];

export const REGION_COLORS: Record<DashboardRegion, string> = {
  asia: "var(--color-brand)",
  americas: "#3b82f6",
  africa: "#f59e0b",
  europe: "#10b981",
  oceania: "#8b5cf6",
  other: "#64748b",
};

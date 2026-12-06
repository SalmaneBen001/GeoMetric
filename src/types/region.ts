export const REGIONS = [
  { label: "Asia", value: "asia" },
  { label: "Africa", value: "africa" },
  { label: "Europe", value: "europe" },
  { label: "Americas", value: "americas" },
  { label: "Oceania", value: "oceania" },
] as const;

export type DataRegion = (typeof REGIONS)[number]["value"];
export type RegionFilterPills = "all" | DataRegion;
export type DashboardRegion = DataRegion | "other";

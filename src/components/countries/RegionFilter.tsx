import { REGION_OPTIONS } from "@/utils/constants";
import type { RegionFilterPills } from "@/types/region";

interface RegionFilterProps {
  selectedRegion: string;
  setSelectedRegion: (region: RegionFilterPills) => void;
}

export default function RegionFilter({
  selectedRegion,
  setSelectedRegion,
}: RegionFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter countries by region"
      className="mb-5 flex flex-wrap gap-2"
    >
      {REGION_OPTIONS.map(({ label, value }) => (
        <button
          key={value}
          type="button"
          aria-pressed={selectedRegion === value}
          onClick={() => setSelectedRegion(value)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
            selectedRegion === value
              ? "border-brand bg-brand text-white shadow-sm"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

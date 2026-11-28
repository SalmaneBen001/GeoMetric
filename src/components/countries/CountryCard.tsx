import type { Country } from "@/types/country";
import { formatArea, formatCompactNumber } from "@/utils/format";
import { Globe2, MapPin } from "lucide-react";

interface CountryCardProps {
  country: Country;
  selected: boolean;
  onSelect: () => void;
}

export default function CountryCard({
  country,
  selected,
  onSelect,
}: CountryCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex h-full w-full min-w-0 flex-col rounded-xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
        selected ? "border-brand ring-1 ring-brand/20" : "border-slate-200"
      }`}
    >
      <span className="flex items-start gap-3">
        {country.flag ? (
          <img
            src={country.flag}
            alt=""
            className="h-10 w-14 shrink-0 rounded-md object-cover shadow-sm"
          />
        ) : (
          <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-400">
            <Globe2 className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold text-slate-900">
            {country.commonName}
          </span>
          <span className="mt-1 inline-block max-w-full truncate rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
            {country.region || "Region unavailable"}
          </span>
        </span>
      </span>

      <span className="mt-3 flex min-w-0 items-center gap-1.5 truncate text-xs text-slate-500">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {country.capitals[0] || "Capital unavailable"}
      </span>

      <span className="mt-auto grid grid-cols-2 gap-2 pt-4">
        <span className="min-w-0 rounded-lg bg-slate-50 px-2.5 py-2 text-center">
          <span className="block text-[11px] font-medium text-slate-500">
            Population
          </span>
          <span className="mt-1 block truncate text-sm font-semibold tabular-nums text-slate-800">
            {formatCompactNumber(country.population)}
          </span>
        </span>
        <span className="min-w-0 rounded-lg bg-slate-50 px-2.5 py-2 text-center">
          <span className="block text-[11px] font-medium text-slate-500">
            Area
          </span>
          <span className="mt-1 block truncate text-sm font-semibold tabular-nums text-slate-800">
            {formatArea(country.area)}
          </span>
        </span>
      </span>
    </button>
  );
}

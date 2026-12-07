import type { Country } from "@/types/country";
import { ChevronDown, Flag, Globe2, X } from "lucide-react";

interface CountrySelectorProps {
  countries: Country[];
  countryName: string;
  setCountryName: (name: string) => void;
}

export default function CountrySelector({
  countries,
  countryName,
  setCountryName,
}: CountrySelectorProps) {
  const selectedCountry = countries.find(
    (country) => country.commonName === countryName,
  );

  return (
    <article className="flex min-w-0 flex-col items-center gap-5">
      <div className="relative h-12 w-full max-w-sm rounded-xl border border-slate-200 bg-white shadow-sm transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
        <select
          aria-label="Select a country"
          value={countryName}
          onChange={(event) => setCountryName(event.target.value)}
          className={`absolute inset-0 z-0 h-full w-full appearance-none rounded-xl bg-transparent pl-6 pr-20 text-sm font-semibold outline-none ${countryName ? "text-slate-800" : "text-slate-400"}`}
        >
          <option value="" disabled className="text-slate-400">
            Select a country
          </option>
          {countries.map((country) => (
            <option key={country.uuid} value={country.commonName}>
              {country.commonName}
            </option>
          ))}
        </select>
        <ChevronDown
          className={`pointer-events-none absolute top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-500 ${countryName ? "right-12" : "right-3"}`}
          aria-hidden="true"
        />
        {countryName && (
          <button
            type="button"
            aria-label={`Clear ${selectedCountry?.commonName ?? "country"} selection`}
            onClick={() => setCountryName("")}
            className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="flex h-28 w-40 items-center justify-center">
        {selectedCountry ? (
          selectedCountry.flag ? (
            <img
              src={selectedCountry.flag}
              alt={`${selectedCountry.commonName} flag`}
              className="h-20 w-28 rounded-xl object-cover shadow-sm"
            />
          ) : (
            <div className="flex h-20 w-28 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
              <Globe2 className="h-8 w-8" aria-hidden="true" />
            </div>
          )
        ) : (
          <div className="flex h-20 w-28 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400">
            <Flag className="h-6 w-6" aria-hidden="true" />
            <span className="text-[10px] font-medium">Select a country</span>
          </div>
        )}
      </div>
    </article>
  );
}

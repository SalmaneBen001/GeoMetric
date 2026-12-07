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
      <div className="relative flex h-12 w-full max-w-sm items-center gap-2 rounded-xl border border-slate-200 bg-white pl-6 pr-3 shadow-sm transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
        {selectedCountry?.flag ? (
          <img
            src={selectedCountry.flag}
            alt=""
            className="h-6 w-8 shrink-0 rounded-sm object-cover"
          />
        ) : selectedCountry ? (
          <Globe2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        ) : (
          <Flag className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        )}
        <select
          aria-label="Select a country"
          value={countryName}
          onChange={(event) => setCountryName(event.target.value)}
          className="h-full min-w-0 flex-1 appearance-none bg-transparent pr-7 text-sm font-semibold text-slate-800 outline-none"
        >
          <option value="">Select a country</option>
          {countries.map((country) => (
            <option key={country.uuid} value={country.commonName}>
              {country.commonName}
            </option>
          ))}
        </select>
        <ChevronDown
          className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 ${countryName ? "right-14" : "right-7"}`}
          aria-hidden="true"
        />
        {countryName && (
          <button
            type="button"
            aria-label={`Clear ${selectedCountry?.commonName ?? "country"} selection`}
            onClick={() => setCountryName("")}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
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

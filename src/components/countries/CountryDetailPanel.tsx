import type { Country } from "@/types/country";
import { formatArea, formatCompactNumber } from "@/utils/format";
import {
  CirclePlus,
  Globe2,
  Info,
  Map,
  UserRoundGroup,
  X,
} from "lucide-react";

interface CountryDetailPanelProps {
  countries: Country[];
  selectedCountry: string;
  setSelectedCountry: React.Dispatch<React.SetStateAction<string>>;
}

export default function CountryDetailPanel({
  countries,
  selectedCountry,
  setSelectedCountry,
}: CountryDetailPanelProps) {
  const country = countries.find((c) => c.uuid === selectedCountry);

  if (!country) {
    return (
      <aside
        aria-labelledby="country-details-heading"
        className="flex min-h-72 items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <div>
          <Globe2 className="mx-auto h-9 w-9 text-slate-300" aria-hidden="true" />
          <h2
            id="country-details-heading"
            className="mt-3 text-base font-semibold text-slate-800"
          >
            Select a country
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose a country from the list to see its details.
          </p>
        </div>
      </aside>
    );
  }

  const currency = country.currencies[0];
  const capital = country.capitals[0];

  return (
    <aside
      aria-labelledby="country-details-heading"
      className="relative rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <button
        type="button"
        aria-label="Close country details"
        onClick={() => setSelectedCountry("")}
        className="absolute right-3 top-3 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex flex-col items-center px-5 pt-4 text-center">
        {country.flag ? (
          <img
            src={country.flag}
            alt={`${country.commonName} flag`}
            className="h-20 w-32 rounded-2xl object-cover shadow-sm"
          />
        ) : (
          <div className="flex h-20 w-32 items-center justify-center rounded-2xl bg-slate-100">
            <Globe2 className="h-9 w-9 text-slate-400" aria-hidden="true" />
          </div>
        )}
        <h2
          id="country-details-heading"
          className="mt-3 text-xl font-bold text-slate-900"
        >
          {country.commonName}
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {country.officialName}
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl">
        <div className="bg-rose-100 px-3 py-3 text-center">
          <dt className="sr-only">Population</dt>
          <dd className="flex flex-col items-center">
          <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-rose-200 text-brand">
            <UserRoundGroup className="h-4 w-4" aria-hidden="true" />
          </span>
            <span className="mt-2 text-base font-bold tabular-nums text-slate-900">
              {formatCompactNumber(country.population)}
            </span>
            <span
              aria-hidden="true"
              className="text-xs text-slate-500"
            >
              Population
            </span>
          </dd>
        </div>
        <div className="bg-sky-100 px-3 py-3 text-center">
          <dt className="sr-only">Area</dt>
          <dd className="flex flex-col items-center">
          <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-sky-200 text-blue-600">
            <Map className="h-4 w-4" aria-hidden="true" />
          </span>
            <span className="mt-2 text-base font-bold tabular-nums text-slate-900">
              {formatArea(country.area)}
            </span>
            <span aria-hidden="true" className="text-xs text-slate-500">
              Area
            </span>
          </dd>
        </div>
      </dl>

      <section className="mt-5">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <Info className="h-4 w-4 text-brand" aria-hidden="true" />
          Overview
        </h3>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs">
          <dt className="font-semibold text-slate-500">Capital</dt>
          <dd className="text-right font-medium text-slate-700">
            {capital || "—"}
          </dd>
          <dt className="font-semibold text-slate-500">Region</dt>
          <dd className="text-right font-medium text-slate-700">
            {country.region || "—"}
          </dd>
          <dt className="font-semibold text-slate-500">Subregion</dt>
          <dd className="text-right font-medium text-slate-700">
            {country.subregion || "—"}
          </dd>
          <dt className="font-semibold text-slate-500">Currency</dt>
          <dd className="text-right font-medium text-slate-700">
            {currency ? `${currency.name} (${currency.code})` : "—"}
          </dd>
          <dt className="font-semibold text-slate-500">Languages</dt>
          <dd className="text-right font-medium text-slate-700">
            {country.languages.length > 0 ? country.languages.join(", ") : "—"}
          </dd>
        </dl>
      </section>

      <section className="mt-4 border-t border-slate-100 pt-4">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <CirclePlus className="h-4 w-4 text-blue-500" aria-hidden="true" />
          Additional Info
        </h3>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 text-xs">
          <dt className="font-semibold text-slate-500">Official Name</dt>
          <dd className="text-right font-medium text-slate-700">
            {country.officialName || "—"}
          </dd>
        </dl>
      </section>

      <button
        type="button"
        disabled
        title="Country profiles are not available yet"
        className="mt-5 w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark disabled:cursor-not-allowed"
      >
        View Full Profile
      </button>
    </aside>
  );
}

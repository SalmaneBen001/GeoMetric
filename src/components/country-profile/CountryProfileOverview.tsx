import type { Country } from "@/types/country";
import { formatArea, formatCompactNumber } from "@/utils/format";
import { Globe2, MapPinned } from "lucide-react";

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 px-4 py-3">
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-sm font-semibold text-slate-800">
        {value || "—"}
      </dd>
    </div>
  );
}

export default function CountryProfileOverview({
  country,
}: {
  country: Country;
}) {
  const currency = country.currencies
    .map(({ name, code }) => `${name} (${code})`)
    .join(", ");

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="flex flex-col gap-5 bg-gradient-to-r from-rose-50 via-white to-sky-50 p-5 sm:flex-row sm:items-center sm:p-7">
        {country.flag ? (
          <img
            src={country.flag}
            alt={`${country.commonName} flag`}
            className="h-20 w-32 rounded-xl border border-slate-200 bg-white object-cover shadow-sm"
          />
        ) : (
          <div className="flex h-20 w-32 items-center justify-center rounded-xl bg-slate-100">
            <Globe2 className="h-9 w-9 text-slate-400" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {country.commonName}
            </h2>
            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 shadow-sm">
              {country.codeA3 ?? "Country"}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">{country.officialName}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-600">
            <MapPinned className="h-4 w-4 text-brand" />
            {[country.subregion, country.region].filter(Boolean).join(" · ") ||
              "Region unavailable"}
          </p>
        </div>
        <dl className="grid grid-cols-[auto_auto] items-center gap-x-4 gap-y-2 self-start text-left sm:self-auto">
          <dt className="text-xs font-medium text-slate-500">Population:</dt>
          <dd className="text-sm font-bold tabular-nums text-slate-900">
            {formatCompactNumber(country.population)}
          </dd>
          <dt className="text-xs font-medium text-slate-500">Land area:</dt>
          <dd className="text-sm font-semibold text-slate-800">
            {formatArea(country.area)}
          </dd>
        </dl>
      </div>
      <dl className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-6">
        <Fact label="Capital" value={country.capitals.join(", ")} />
        <Fact label="Currency" value={currency} />
        <Fact label="Languages" value={country.languages.join(", ")} />
        <Fact label="Region" value={country.region} />
        <Fact label="Subregion" value={country.subregion ?? ""} />
        <Fact
          label="ISO codes"
          value={[country.codeA2, country.codeA3].filter(Boolean).join(" · ")}
        />
      </dl>
    </section>
  );
}

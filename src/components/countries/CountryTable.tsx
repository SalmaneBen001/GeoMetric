import type { Country } from "@/types/country";
import { formatCompactNumber } from "@/utils/format";
import { Globe2 } from "lucide-react";

interface CountryTableProps {
  countries: Country[];
  selectedCountry: string;
  setSelectedCountry: React.Dispatch<React.SetStateAction<string>>;
}

export default function CountryTable({
  countries,
  selectedCountry,
  setSelectedCountry,
}: CountryTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl bg-transparent">
      {countries.length > 0 ? (
        <table className="w-full min-w-[700px] table-fixed border-collapse text-center text-sm">
          <colgroup>
            <col className="w-20" />
            <col />
            <col />
            <col />
            <col />
            <col />
          </colgroup>
          <thead className="bg-transparent text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr className="border-b border-slate-300">
              <th scope="col" className="px-4 py-3">
                Flag
              </th>
              <th scope="col" className="px-4 py-3">
                Name
              </th>
              <th scope="col" className="px-4 py-3">
                Capital
              </th>
              <th scope="col" className="px-4 py-3">
                Region
              </th>
              <th scope="col" className="px-4 py-3">
                Population
              </th>
              <th scope="col" className="px-4 py-3">
                Area (km²)
              </th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            {countries.map((country) => (
              <tr
                key={country.uuid}
                aria-selected={selectedCountry === country.uuid}
                onClick={() => setSelectedCountry(country.uuid)}
                className={`group cursor-pointer border-b border-slate-300 last:border-b-0 transition-colors focus-visible:outline-2 focus-visible:outline-brand ${
                  selectedCountry === country.uuid
                    ? "bg-rose-100 hover:bg-rose-100"
                    : "hover:bg-slate-200/70"
                }`}
              >
                <td
                  className={`relative px-4 py-3 ${
                    selectedCountry === country.uuid
                      ? "before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-brand before:content-['']"
                      : ""
                  }`}
                >
                  {country.flag ? (
                    <img
                      src={country.flag}
                      alt=""
                      className="h-5 w-8 rounded-sm object-cover shadow-sm"
                    />
                  ) : (
                    <Globe2
                      className="h-5 w-8 text-slate-300"
                      aria-hidden="true"
                    />
                  )}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-800">
                  <span className="transition-colors group-hover:text-brand group-focus-visible:text-brand">
                    {country.commonName}
                  </span>
                </td>
                <td className="px-4 py-3">{country.capitals[0] || "—"}</td>
                <td className="px-4 py-3">{country.region || "—"}</td>
                <td className="px-4 py-3 font-medium tabular-nums">
                  {formatCompactNumber(country.population)}
                </td>
                <td className="px-4 py-3 font-medium tabular-nums">
                  {formatCompactNumber(country.area)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="px-6 py-10 text-center text-sm text-slate-500">
          No countries match your search or filters.
        </p>
      )}
    </div>
  );
}

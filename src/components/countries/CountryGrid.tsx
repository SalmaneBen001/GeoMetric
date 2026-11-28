import type { Country } from "@/types/country";
import CountryCard from "./CountryCard";

interface CountryGridProps {
  countries: Country[];
  selectedCountry: string;
  setSelectedCountry: React.Dispatch<React.SetStateAction<string>>;
}

export default function CountryGrid({
  countries,
  selectedCountry,
  setSelectedCountry,
}: CountryGridProps) {
  if (countries.length === 0) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-500 shadow-sm">
        No countries match your search or filters.
      </p>
    );
  }

  return (
    <ul
      role="list"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
    >
      {countries.map((country) => (
        <li key={country.uuid} className="min-w-0">
          <CountryCard
            country={country}
            selected={selectedCountry === country.uuid}
            onSelect={() => setSelectedCountry(country.uuid)}
          />
        </li>
      ))}
    </ul>
  );
}

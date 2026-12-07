import type { Country } from "@/types/country";
import CountrySelector from "./CountrySelector";

interface CountrySelectionRowProps {
  countries: Country[];
  firstCountryName: string;
  secondCountryName: string;
  onFirstCountryChange: (name: string) => void;
  onSecondCountryChange: (name: string) => void;
}

export default function CountrySelectionRow({
  countries,
  firstCountryName,
  secondCountryName,
  onFirstCountryChange,
  onSecondCountryChange,
}: CountrySelectionRowProps) {

  return (
    <section
      aria-label="Choose countries to compare"
      className="grid min-w-0 grid-cols-1 items-stretch gap-4 py-1 sm:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] sm:gap-5"
    >
      <CountrySelector
        countries={countries}
        countryName={firstCountryName}
        setCountryName={onFirstCountryChange}
      />
      <div className="relative flex items-center justify-center gap-3 sm:flex-col sm:gap-3">
        <span className="h-px flex-1 bg-slate-200 sm:absolute sm:inset-y-0 sm:left-1/2 sm:h-full sm:w-px sm:-translate-x-1/2" />
        <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-base font-bold text-white shadow-sm">
          VS
        </span>
        <span className="h-px flex-1 bg-slate-200 sm:hidden" />
      </div>
      <CountrySelector
        countries={countries}
        countryName={secondCountryName}
        setCountryName={onSecondCountryChange}
      />
    </section>
  );
}

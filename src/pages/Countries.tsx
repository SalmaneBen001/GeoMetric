import CountryDetailPanel from "@/components/countries/CountryDetailPanel";
import CountryGrid from "@/components/countries/CountryGrid";
import CountryTable from "@/components/countries/CountryTable";
import CountryToolbar from "@/components/countries/CountryToolbar";
import RegionFilter from "@/components/countries/RegionFilter";
import type { ViewMode } from "@/components/countries/types";
import Header from "@/components/layout/Header";
import Pagination from "@/components/ui/Pagination";
import useCountries from "@/hooks/useCountries";
import useCountryFilters from "@/hooks/useCountryFilters";
import { Globe, LoaderCircle } from "lucide-react";
import { useState } from "react";

export default function Countries() {
  const { data: countries, isPending, isError, error } = useCountries();
  const {
    search,
    region,
    sortBy,
    sortDirection,
    page,
    setSearch,
    setRegion,
    setSortBy,
    setSortDirection,
    setPage,
  } = useCountryFilters();
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedCountry, setSelectedCountry] = useState("");

  const pageSize = 12;

  const query = search.trim().toLowerCase();
  const searchedCountries = query
    ? countries?.filter(
        (country) =>
          country.commonName.toLowerCase().includes(query) ||
          country.officialName.toLowerCase().includes(query),
      )
    : countries;

  const filteredCountries =
    region !== "all"
      ? searchedCountries?.filter((country) =>
          country.region.toLowerCase().includes(region),
        )
      : searchedCountries;

  const sortedCountries =
    !sortBy || sortBy === "none"
      ? filteredCountries
      : filteredCountries?.toSorted((a, b) => {
          let comparison = 0;

          if (sortBy === "name") {
            comparison = a.commonName.localeCompare(b.commonName);
          } else if (sortBy === "population") {
            comparison = a.population - b.population;
          } else if (sortBy === "area") {
            comparison = a.area - b.area;
          }

          return sortDirection === "asc" ? comparison : -comparison;
        });

  const pagesNumber = sortedCountries
    ? Math.ceil(sortedCountries.length / pageSize)
    : 0;
  const currentPage = Math.min(page, Math.max(pagesNumber, 1));
  const currentIndex = (currentPage - 1) * pageSize;
  const pageCountries =
    sortedCountries?.slice(currentIndex, currentIndex + pageSize) ?? [];
  const countriesForDetails = sortedCountries ?? [];

  if (isPending) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <LoaderCircle
            className="h-5 w-5 motion-safe:animate-spin text-brand"
            aria-hidden="true"
          />
          <span className="text-sm font-medium">Loading countries...</span>
        </div>
      </div>
    );
  }
  if (isError) {
    return (
      <p
        role="alert"
        className="rounded-xl border border-rose-200 bg-white p-6 text-sm text-rose-700 shadow-sm"
      >
        {error.message}
      </p>
    );
  }

  return (
    <div className="min-w-0">
      <Header>
        <div className="flex items-center gap-3">
          <Globe className="h-6 w-6 text-brand" aria-hidden="true" />
          <h1>Countries Directory</h1>
        </div>
      </Header>

      <CountryToolbar
        searchQuery={search}
        setSearchQuery={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortDirection={sortDirection}
        setSortDirection={setSortDirection}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <RegionFilter selectedRegion={region} setSelectedRegion={setRegion} />

      <section
        aria-label="Country results"
        className="mt-5 grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]"
      >
        <div className="min-w-0 space-y-12">
          {viewMode === "list" ? (
            <CountryTable
              countries={pageCountries}
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
            />
          ) : (
            <CountryGrid
              countries={pageCountries}
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
            />
          )}
          {pagesNumber > 1 && (
            <Pagination
              pagesNumber={pagesNumber}
              currentPage={currentPage}
              setCurrentPage={setPage}
            />
          )}
        </div>
        <CountryDetailPanel
          countries={countriesForDetails}
          selectedCountry={selectedCountry}
          setSelectedCountry={setSelectedCountry}
        />
      </section>
    </div>
  );
}

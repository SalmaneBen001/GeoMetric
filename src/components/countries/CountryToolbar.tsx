import type { SortBy, SortDirection, ViewMode } from "./types";
import SearchInput from "../ui/SearchInput";
import {
  ChevronDown,
  LayoutGrid,
  List,
  ListSortAscending,
  ListSortDescending,
} from "lucide-react";

interface CountryToolbarProps {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  sortBy: SortBy;
  setSortBy: React.Dispatch<React.SetStateAction<SortBy>>;
  sortDirection: SortDirection;
  setSortDirection: React.Dispatch<React.SetStateAction<SortDirection>>;
  viewMode: ViewMode;
  setViewMode: React.Dispatch<React.SetStateAction<ViewMode>>;
}

export default function CountryToolbar({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  sortDirection,
  setSortDirection,
  viewMode,
  setViewMode,
}: CountryToolbarProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row">
      <SearchInput searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            aria-label="Sort countries"
            value={sortBy}
            onChange={(event) => {
              const nextSortBy = event.target.value as SortBy;
              setSortBy(nextSortBy);
              setSortDirection(
                nextSortBy === "population" || nextSortBy === "area"
                  ? "descending"
                  : "ascending",
              );
            }}
            className="h-11 w-44 appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-9 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          >
            <option value="" disabled>
              Sort By
            </option>
            <option value="none">None (original order)</option>
            <option value="name">Name</option>
            <option value="population">Population</option>
            <option value="area">Area</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
        </div>
        <button
          type="button"
          aria-label={`Current order: ${sortDirection}. Switch to ${
            sortDirection === "ascending" ? "descending" : "ascending"
          }`}
          title={`Switch to ${
            sortDirection === "ascending" ? "descending" : "ascending"
          } order`}
          disabled={sortBy === "" || sortBy === "none"}
          onClick={() =>
            setSortDirection((current) =>
              current === "ascending" ? "descending" : "ascending",
            )
          }
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40"
        >
          {sortDirection === "ascending" ? (
            <ListSortAscending className="h-5 w-5" aria-hidden="true" />
          ) : (
            <ListSortDescending className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <div
          role="group"
          aria-label="Country view"
          className="flex items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <button
            type="button"
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            onClick={() => setViewMode("list")}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              viewMode === "list"
                ? "bg-brand text-white"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            }`}
          >
            <List className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            onClick={() => setViewMode("grid")}
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              viewMode === "grid"
                ? "bg-brand text-white"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            }`}
          >
            <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

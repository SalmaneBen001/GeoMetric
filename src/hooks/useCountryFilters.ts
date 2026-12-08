import type {
  SortBy,
  SortDirection,
} from "@/components/countries/types";
import type { RegionFilterPills } from "@/types/region";
import { REGION_FILTER_VALUES } from "@/utils/constants";
import { useAppSettings } from "@/contexts/useAppSettings";
import { useSearchParams } from "react-router";

export default function useCountryFilters() {
  const { settings } = useAppSettings();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") ?? "";

  const regionParam = searchParams.get("region")?.toLowerCase();
  const region: RegionFilterPills =
    regionParam === undefined
      ? settings.defaultRegion
      : REGION_FILTER_VALUES.find((value) => value === regionParam) ?? "all";

  const sortByParam = searchParams.get("sortBy")?.toLowerCase();
  const sortBy: SortBy =
    sortByParam === "none" ||
      sortByParam === "name" ||
      sortByParam === "population" ||
      sortByParam === "area"
      ? sortByParam
      : "";

  const sortDirection: SortDirection =
    searchParams.get("order")?.toLowerCase() === "desc" ? "desc" : "asc";

  const pageParam = Number(searchParams.get("page") ?? "1");
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  function updateParams(update: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams);
    update(params);
    setSearchParams(params);
  }

  function setSearch(nextSearch: string) {
    updateParams((params) => {
      if (nextSearch) {
        params.set("q", nextSearch);
      } else {
        params.delete("q");
      }
      params.set("page", "1");
    });
  }

  function setRegion(nextRegion: RegionFilterPills) {
    updateParams((params) => {
      if (nextRegion === settings.defaultRegion) {
        params.delete("region");
      } else {
        params.set("region", nextRegion);
      }
      params.set("page", "1");
    });
  }

  function setSortBy(nextSortBy: SortBy) {
    updateParams((params) => {
      if (!nextSortBy || nextSortBy === "none") {
        params.delete("sortBy");
        params.delete("order");
      } else {
        params.set("sortBy", nextSortBy);
        params.set(
          "order",
          nextSortBy === "population" || nextSortBy === "area" ? "desc" : "asc",
        );
      }
      params.set("page", "1");
    });
  }

  function setSortDirection(nextDirection: SortDirection) {
    updateParams((params) => {
      params.set("order", nextDirection);
      params.set("page", "1");
    });
  }

  function setPage(nextPage: number) {
    if (!Number.isInteger(nextPage) || nextPage < 1) return;
    updateParams((params) => params.set("page", String(nextPage)));
  }

  return {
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
  };
}

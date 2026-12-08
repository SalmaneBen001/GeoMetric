import {
  DEFAULT_APP_SETTINGS,
  ROWS_PER_PAGE_OPTIONS,
  type AppSettings,
} from "@/contexts/AppSettingsContext";
import { useAppSettings } from "@/contexts/useAppSettings";
import useCountries from "@/hooks/useCountries";
import { REGION_OPTIONS } from "@/utils/constants";
import {
  ArrowRight,
  Database,
  RefreshCw,
  RotateCcw,
  Save,
  SlidersHorizontal,
} from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { Link } from "react-router";

export default function Settings() {
  const { settings, saveSettings, storageError } = useAppSettings();
  const {
    data: countries,
    isError,
    isFetching,
    isPending,
    refetch,
  } = useCountries();
  const [draft, setDraft] = useState(settings);
  const [saveMessage, setSaveMessage] = useState("");
  const [refreshStatus, setRefreshStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [isRefetching, setIsRefetching] = useState(false);

  function updateDraft(next: Partial<AppSettings>) {
    setDraft((current) => ({ ...current, ...next }));
    setSaveMessage("");
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveMessage(saveSettings(draft) ? "Settings saved." : "");
  }

  function handleReset() {
    const defaults: AppSettings = {
      ...DEFAULT_APP_SETTINGS,
      defaultComparisonPair: { ...DEFAULT_APP_SETTINGS.defaultComparisonPair },
    };
    setDraft(defaults);
    setSaveMessage(saveSettings(defaults) ? "Settings reset to defaults." : "");
    setRefreshStatus("idle");
  }

  async function handleRefetch() {
    setRefreshStatus("idle");
    setIsRefetching(true);
    try {
      const result = await refetch();
      setRefreshStatus(result.isError ? "error" : "success");
    } catch (error) {
      console.error("Unable to refresh country data.", error);
      setRefreshStatus("error");
    } finally {
      setIsRefetching(false);
    }
  }

  return (
    <div className="min-w-0 space-y-5">
      <div className="mx-auto flex max-w-3xl items-center gap-3">
        <SlidersHorizontal className="h-6 w-6 text-brand" aria-hidden="true" />
        <h1>Settings</h1>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <fieldset>
            <legend className="text-base font-semibold text-slate-900">
              Country directory
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-medium text-slate-700">
                Default view
                <select
                  value={draft.countryView}
                  onChange={(event) => {
                    const value = event.target.value;
                    if (value === "list" || value === "grid") {
                      updateDraft({ countryView: value });
                    }
                  }}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                >
                  <option value="list">List</option>
                  <option value="grid">Grid</option>
                </select>
              </label>
              <label className="space-y-1.5 text-sm font-medium text-slate-700">
                Rows per page
                <select
                  value={draft.rowsPerPage}
                  onChange={(event) => {
                    const rows = ROWS_PER_PAGE_OPTIONS.find(
                      (option) => option === Number(event.target.value),
                    );
                    if (rows !== undefined) updateDraft({ rowsPerPage: rows });
                  }}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                >
                  {ROWS_PER_PAGE_OPTIONS.map((rows) => (
                    <option key={rows} value={rows}>
                      {rows}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
                Default region
                <select
                  value={draft.defaultRegion}
                  onChange={(event) => {
                    const region = REGION_OPTIONS.find(
                      ({ value }) => value === event.target.value,
                    );
                    if (region) updateDraft({ defaultRegion: region.value });
                  }}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                >
                  {REGION_OPTIONS.map(({ label, value }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </fieldset>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <fieldset>
            <legend className="text-base font-semibold text-slate-900">
              Default comparison
            </legend>
            <p className="mt-1 text-sm text-slate-600">
              Choose the pair preselected on the Compare page.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {(["first", "second"] as const).map((side) => {
                const otherSide = side === "first" ? "second" : "first";
                return (
                  <label
                    key={side}
                    className="space-y-1.5 text-sm font-medium text-slate-700"
                  >
                    {side === "first" ? "First country" : "Second country"}
                    <select
                      value={draft.defaultComparisonPair[side]}
                      disabled={isPending || !countries}
                      onChange={(event) =>
                        updateDraft({
                          defaultComparisonPair: {
                            ...draft.defaultComparisonPair,
                            [side]: event.target.value,
                          },
                        })
                      }
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-60"
                    >
                      <option value="">No default</option>
                      {countries?.map((country) => (
                        <option
                          key={country.uuid}
                          value={country.commonName}
                          disabled={
                            country.commonName ===
                            draft.defaultComparisonPair[otherSide]
                          }
                        >
                          {country.commonName}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              })}
            </div>
            {isError && (
              <p role="alert" className="mt-3 text-sm text-red-700">
                Country options could not be loaded. Try refreshing the data.
              </p>
            )}
          </fieldset>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="flex items-center gap-2 font-semibold text-slate-900">
              <Database className="h-4 w-4 text-brand" aria-hidden="true" />
              Country data
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Fetch the latest country data now.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRefetch}
            disabled={isFetching}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefetching ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            {isRefetching ? "Refreshing..." : "Refetch data"}
          </button>
          {refreshStatus !== "idle" && (
            <p
              role={refreshStatus === "error" ? "alert" : "status"}
              className={`text-sm ${
                refreshStatus === "error" ? "text-red-700" : "text-green-700"
              }`}
            >
              {refreshStatus === "error"
                ? "Country data could not be refreshed."
                : "Country data refreshed."}
            </p>
          )}
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-semibold text-slate-900">About GeoMetric</h2>
            <p className="mt-1 text-sm text-slate-600">
              Learn about the app and its data sources.
            </p>
          </div>
          <Link
            to="/about-us"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            Learn more
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save settings
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset to defaults
          </button>
          {saveMessage && (
            <p role="status" className="text-sm font-medium text-green-700">
              {saveMessage}
            </p>
          )}
          {storageError && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {storageError}
            </p>
          )}
          {isPending && (
            <p role="status" className="text-sm text-slate-500">
              Loading country options...
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

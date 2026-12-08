import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  Database,
  Globe2,
  Scale,
  Settings2,
} from "lucide-react";
import { Link } from "react-router";

const features = [
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Dashboard",
    description:
      "See global country totals, population and land area by region, and the five countries with the largest populations or areas.",
  },
  {
    icon: Globe2,
    title: "Explore countries",
    description:
      "Search country names, filter by region, sort by name, population, or area, and switch between list and grid views. Select a country to open its full profile.",
  },
  {
    icon: Scale,
    title: "Compare countries",
    description:
      "Compare two countries in a chart and a detailed table. The chart includes population, area, GDP, and life expectancy when data is available.",
  },
];

export default function AboutUs() {
  return (
    <article className="mx-auto max-w-5xl space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          About GeoMetric
        </p>
        <h1>Explore countries through data</h1>
        <p className="max-w-3xl text-base leading-7 text-slate-600">
          GeoMetric brings country facts and development indicators together so
          you can explore places, understand regional patterns, and compare
          countries side by side.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="/countries"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Explore countries
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section aria-labelledby="features-heading" className="space-y-4">
        <h2 id="features-heading" className="text-lg font-bold text-slate-900">
          What you can do
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <section
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </section>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Country profiles</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            A profile brings together a country&apos;s flag, official name,
            capital, region, population, land area, currencies, and languages.
            It can also show World Bank indicators such as GDP, economic growth,
            life expectancy, unemployment, inflation, literacy, and trade, plus
            population age charts.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            How to read a comparison
          </h2>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-600">
            <li>
              Chart bars show each country relative to the higher value for that
              metric. Hover over a bar to see the actual value.
            </li>
            <li>
              Table percentage differences compare the second country with the
              first. A positive value means the second country is higher.
            </li>
            <li>
              Population density is calculated from population divided by land
              area.
            </li>
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <Settings2
            className="mt-0.5 h-5 w-5 shrink-0 text-brand"
            aria-hidden="true"
          />
          <div className="min-w-0 w-full">
            <h2 className="font-semibold text-slate-900">
              Make GeoMetric yours
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Choose your default country view, rows per page, region, and
              comparison pair in Settings. Saved preferences stay in this
              browser. You can also refresh country data or reset preferences to
              their defaults.
            </p>
          </div>
        </div>
        <Link
          to="/settings"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:underline"
        >
          Open settings
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <section
        aria-labelledby="data-heading"
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 id="data-heading" className="font-semibold text-slate-900">
            Data sources and availability
          </h2>
        </div>
        <div className="mt-3 grid gap-4 text-sm leading-6 text-slate-600 sm:grid-cols-2">
          <p>
            Country facts are provided by{" "}
            <a
              href="https://restcountries.com/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              REST Countries
            </a>
            . See its{" "}
            <a
              href="https://restcountries.com/legal/terms-of-service"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              Terms of Service
            </a>
            .
          </p>
          <p>
            <a
              href="https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              The World Bank: World Development Indicators
            </a>{" "}
            provides the development statistics used here. Its{" "}
            <a
              href="https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              WDI catalog record
            </a>{" "}
            identifies the dataset license as{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              CC BY 4.0
            </a>
            . See the{" "}
            <a
              href="https://data.worldbank.org/summary-terms-of-use"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              World Bank data terms
            </a>
            . Values may be rounded, formatted, or normalized for display.
            GeoMetric is not affiliated with or endorsed by the World Bank.
          </p>
          <p className="sm:col-span-2">
            <strong className="font-semibold text-slate-700">
              Original sources:
            </strong>{" "}
            Depending on the indicator, WDI metadata names national statistical
            organizations and central banks, the{" "}
            <a
              href="https://www.worldbank.org/en/programs/icp/data"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              International Comparison Program
            </a>
            ,{" "}
            <a
              href="https://ec.europa.eu/eurostat/data/database"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              Eurostat
            </a>
            ,{" "}
            <a
              href="https://data-explorer.oecd.org/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              OECD
            </a>
            ,{" "}
            <a
              href="https://data.imf.org/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              International Monetary Fund
            </a>
            ,{" "}
            <a
              href="https://ilostat.ilo.org/data/bulk/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              International Labour Organization
            </a>
            ,{" "}
            <a
              href="https://databrowser.uis.unesco.org/resources"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              UNESCO Institute for Statistics
            </a>
            , and the{" "}
            <a
              href="https://population.un.org/wpp/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              UN Population Division
            </a>
            . Indicator API metadata names sources but does not include separate
            indicator-level licenses; the World Bank notes that some third-party
            data may have additional terms.
          </p>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Sources may update their records, and not every indicator is available
          for every country. Missing facts or statistics are shown as
          unavailable rather than estimated. Use the Refetch data control in
          Settings to request the country catalogue again.
        </p>
      </section>
    </article>
  );
}

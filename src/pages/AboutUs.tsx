export default function AboutUs() {
  return (
    <article className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          About
        </p>
        <h1>About GeoMetric</h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">
          GeoMetric is a country data explorer designed to make geographic and
          demographic information easier to discover and compare.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Explore countries
          </h2>
          <p className="mt-2 leading-6 text-slate-600">
            Browse country profiles with details such as capital, region,
            population, area, currencies, and languages.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Compare information
          </h2>
          <p className="mt-2 leading-6 text-slate-600">
            View country data side by side to make geographic and demographic
            differences easier to understand.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Data sources and availability
        </h2>
        <p className="mt-2 leading-6 text-slate-600">
          Country records come from the REST Countries API. Some values may be
          unavailable or change as the source is updated. GeoMetric treats blank
          source values as unavailable rather than assuming a value. Indicators
          not provided by this API, such as GDP or life expectancy, require a
          separate data source.
        </p>
      </section>
    </article>
  );
}

# GeoMetric

GeoMetric is a country data explorer built with React and TypeScript. It
provides a dashboard of country and regional statistics, searchable country
profiles, and side-by-side country comparisons.

## Features

- Dashboard summaries for country count, population, land area, top region, and
  most common currency.
- Population and land-area charts by region, plus top-five country lists.
- Country directory with search, region filters, sorting, list/grid views,
  pagination, and a details panel.
- Country profiles with demographic, geographic, economic, and social data.
- Country comparisons with charts and a detailed metrics table.
- Persistent preferences for country view, rows per page, default region, and
  default comparison pair.
- Manual country-data refresh and settings reset.

## Design references and screenshots

The mockups show the visual direction used as a reference while building the
interface. The screenshots show the current app; mockup data is illustrative
and may differ from the live data.

| Page | Design mockup | Current app |
| ---- | ------------- | ----------- |
| Dashboard | [View mockup](mockups/dashboard-page.png) | [View full-page screenshot](screenshots/dashboard.png) |
| Countries | [View mockup](mockups/countries-page.png) | [View full-page screenshot](screenshots/countries.png) |
| Compare | [View mockup](mockups/compare-page.png) | [View full-page screenshot](screenshots/compare.png) |
| Country profile | — | [View full-page screenshot](screenshots/country-profile.png) |

## Requirements

- Node.js 22.22+.
- npm.
- A REST Countries API key.

## Getting started

1. Install dependencies:

   ```sh
   npm ci
   ```

2. Create an API key at [restcountries.com](https://restcountries.com/). On the
   API Keys page, add `localhost` to the key's allowed hostnames.

3. Copy `.env.example` to `.env.local` and set the API key:

   ```dotenv
   VITE_COUNTRIES_API_KEY=your_api_key
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

The `.env.local` file is ignored by Git. Vite exposes `VITE_` variables to
client-side code, so this key is available in the browser bundle. For this
local-only setup, restrict the key to the `localhost` hostname on the API Keys
page; that makes browser use from the local app appropriate. The key is still
visible in the bundle, so do not commit it or use this setup for deployment.
If the key is ever exposed, revoke it on the API Keys page and create a new one.

## Technologies

- **Core:** React, TypeScript, and Vite.
- **Application libraries:** React Router, TanStack Query, Recharts, and
  Lucide React.
- **Styling:** Tailwind CSS.

## Scripts

| Command           | Description                                            |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Start the Vite development server.                     |
| `npm run build`   | Type-check and create the production build in `dist/`. |
| `npm run lint`    | Run ESLint across the project.                         |
| `npm run preview` | Serve the production build locally.                    |

## Data sources

- **REST Countries** provides country names, flags, region, capital, population,
  land area, currencies, languages, and country codes. Requests are made to
  `https://api.restcountries.com/countries/v5` using the configured bearer
  token. See [REST Countries](https://restcountries.com/) and its
  [Terms of Service](https://restcountries.com/legal/terms-of-service).

- **The World Bank: World Development Indicators** provides the GDP, labor,
  health, education, trade, and population statistics used here. The
  [WDI catalog record](https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators)
  marks the dataset as [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/);
  see the [World Bank data terms](https://data.worldbank.org/summary-terms-of-use).

  **Original sources:** Depending on the indicator, WDI metadata names national
  statistical organizations and central banks, the
  [International Comparison Program](https://www.worldbank.org/en/programs/icp/data),
  [Eurostat](https://ec.europa.eu/eurostat/data/database),
  [OECD](https://data-explorer.oecd.org/), the
  [International Monetary Fund](https://data.imf.org/),
  [International Labour Organization](https://ilostat.ilo.org/data/bulk/),
  [UNESCO Institute for Statistics](https://databrowser.uis.unesco.org/resources),
  and the [UN Population Division](https://population.un.org/wpp/).

  Indicator API metadata names sources but does not include separate
  indicator-level licenses; the World Bank notes that some third-party data may
  have additional terms. Values may be rounded, formatted, or normalized for
  display. GeoMetric is not affiliated with or endorsed by the World Bank. The
  World Bank API is accessed without an API key.

Indicator coverage and reporting years vary by country and metric. Missing
source values are represented as unavailable; they are not inferred.

## Application structure

```text
src/
  api/          Typed API clients and country/statistics mapping
  components/   Page sections, navigation, tables, and charts
  contexts/     Shared application settings
  hooks/        Data queries and URL-backed page state
  pages/        Dashboard, Countries, Compare, Settings, About, and profiles
  types/        Country and World Bank data types
  utils/        Formatting, filtering, and aggregation helpers
```

The router is configured in `src/router.tsx`. `src/main.tsx` mounts the
application providers, and `vite.config.ts` maps `@` to `src/`.

## State and caching

- Country search, region, sort, order, and page are stored in the Countries URL
  (`q`, `region`, `sortBy`, `order`, and `page`). URL values override saved
  defaults.
- Comparison selections use the `a` and `b` URL parameters; explicit URL
  selections override the saved default pair.
- Application preferences are stored under the `geometric-settings` key in
  browser `localStorage`.
- TanStack Query treats the country catalogue as fresh for two days. Its
  three-day garbage-collection timer starts when the query becomes inactive,
  not when the response is received. Settings can manually refetch it. World
  Bank results are cached for 24 hours per country.

## Routes

- `/` — Dashboard
- `/countries` — Country directory
- `/countries/:countryName` — Country profile
- `/compare` — Country comparison
- `/settings` — Preferences and data refresh
- `/about-us` — User guide and data-source notes

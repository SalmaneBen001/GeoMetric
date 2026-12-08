import { createBrowserRouter } from "react-router";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Countries from "./pages/Countries";
import Compare from "./pages/Compare";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import AboutUs from "./pages/AboutUs";
import CountryProfile from "./pages/CountryProfile";

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "/countries", Component: Countries },
      { path: "/countries/:countryName", Component: CountryProfile },
      { path: "/compare", Component: Compare },
      { path: "/settings", Component: Settings },
      { path: "/about-us", Component: AboutUs },
      { path: "*", Component: NotFound },
    ],
  },
]);

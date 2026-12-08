import { Globe, House, Scale, Settings } from "lucide-react";
import { NavLink } from "react-router";
import ApiStatus from "./ApiStatus";

const navItems = [
  { to: "/", label: "Dashboard", icon: House, end: true },
  { to: "/countries", label: "Countries", icon: Globe, end: true },
  { to: "/compare", label: "Compare", icon: Scale },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-48 shrink-0 flex-col items-center justify-between overflow-hidden bg-sidebar px-4 py-6 text-slate-100 max-sm:w-16 max-sm:px-2">
      <div className="flex w-full flex-col items-center">
        <img
          src="/logo.png"
          alt="GeoMetric Logo"
          className="mb-6 w-[120px] object-contain max-sm:mb-8 max-sm:w-12"
        />
        <nav className="flex w-full flex-col gap-3">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-lg py-2 pl-6 pr-3 text-sm font-medium transition-colors max-sm:justify-center max-sm:px-0 ${
                  isActive
                    ? "bg-brand text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} aria-hidden="true" />
              <span className="max-sm:hidden">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="w-full">
        <img
          src="/world-map.png"
          alt="World Map"
          className="mb-4 w-full opacity-100 max-sm:hidden"
        />
        <div className="w-full rounded-lg bg-sidebar px-3 py-2 max-sm:flex max-sm:justify-center max-sm:px-0">
          <ApiStatus />
        </div>
      </div>
    </aside>
  );
}

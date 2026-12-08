import Avatar from "@/assets/avatar.png";
import { ChevronDown, Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";

export default function UserMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-label={menuOpen ? "Close user menu" : "Open user menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((current) => !current)}
        className="flex items-center gap-2 rounded-full p-1 text-slate-600 transition hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <img
          src={Avatar}
          alt=""
          className="h-8 w-8 rounded-full object-cover"
        />
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </button>
      {menuOpen && (
        <div className="absolute right-0 z-10 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
          <NavLink
            to="/about-us"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
          >
            <Info size={16} aria-hidden="true" />
            <span>About GeoMetric</span>
          </NavLink>
        </div>
      )}
    </div>
  );
}

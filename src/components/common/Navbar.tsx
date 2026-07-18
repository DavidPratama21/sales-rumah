import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { SITE_NAME } from "../../constants/config";
import { waMessageGeneral } from "../../lib/wa";
import { WAButton } from "./WAButton";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/properties", label: "Properties" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-4 py-4">
        <NavLink to="/" className="text-xl font-bold text-primary">
          {SITE_NAME}
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-dark"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <WAButton message={waMessageGeneral()} label="Hubungi Kami" />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Buka menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-dark">
            {menuOpen ? (
              <path strokeWidth={2} strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeWidth={2} strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `font-medium ${isActive ? "text-primary" : "text-dark"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <WAButton message={waMessageGeneral()} label="Hubungi Kami" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}

import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass border-b">
      <nav className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-hero text-primary-foreground shadow-soft transition-smooth group-hover:scale-105">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="font-bold text-lg tracking-tight">{siteConfig.shortName}</span>
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative px-4 py-2 text-sm font-medium rounded-md transition-smooth",
                    "after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300",
                    isActive
                      ? "text-primary after:w-6"
                      : "text-foreground/70 hover:text-primary after:w-0 hover:after:w-6"
                  )
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full gradient-hero px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:shadow-elegant hover:-translate-y-0.5"
          >
            {t.nav.cta}
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="p-2 rounded-md hover:bg-secondary transition-smooth"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <ul className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block px-4 py-3 rounded-md text-sm font-medium transition-smooth",
                      isActive ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <LanguageSwitcher />
            </li>
            <li>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="block mt-2 text-center rounded-full gradient-hero px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                {t.nav.cta}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;

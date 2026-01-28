import { Coffee } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/srs", label: "SRS" },
  { href: "/sdd", label: "SDD" },
  { href: "/uml", label: "UML" },
  { href: "/erd", label: "ERD" },
  { href: "/test-cases", label: "Test Cases" },
];

const Header = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-latte bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="flex h-10 w-10 items-center justify-center rounded-full hero-gradient">
            <Coffee className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-xl font-semibold text-coffee-dark">
            KopiKita
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname === item.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

const MobileNav = () => {
  const location = useLocation();

  return (
    <div className="relative group">
      <button className="p-2 rounded-lg hover:bg-secondary">
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-latte bg-card shadow-medium opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "block px-4 py-2 text-sm transition-colors first:rounded-t-lg last:rounded-b-lg",
              location.pathname === item.href
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Header;

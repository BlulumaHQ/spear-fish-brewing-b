import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "Home", path: "/", external: false },
  { label: "Beer", path: "/beers", external: false },
  { label: "Food", path: "/menu", external: false },
  { label: "About", path: "/about", external: false },
  { label: "Shop", path: "https://spearfish-brewing.square.site/", external: true },
  { label: "Contact Us", path: "/contact-us", external: false },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-[40px] left-0 right-0 z-50 bg-dark-surface/95 backdrop-blur-md border-b border-dark-surface">
      <div className="container-site flex items-center justify-between h-20">
        <Link to="/" className="flex-shrink-0" onClick={() => setMobileOpen(false)}>
          <img
            src="https://www.spearfishbrewing.com/wp-content/uploads/2018/02/SBC-LOGO-for-Site.png"
            alt="Spearfish Brewing Company"
            className="h-[75px] w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const active = !item.external && isActive(item.path);
            const baseClasses = "relative text-sm font-semibold uppercase tracking-wider transition-colors group flex flex-col items-center";

            if (item.external) {
              return (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${baseClasses} text-dark-surface-foreground hover:text-trust-gold`}
                >
                  <img
                    src="/images/icon-up.svg"
                    alt=""
                    className="w-4 h-3.5 mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                  <span>{item.label}</span>
                </a>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`${baseClasses} ${
                  active
                    ? "text-trust-gold border-b-2 border-trust-gold pb-0"
                    : "text-dark-surface-foreground hover:text-trust-gold"
                }`}
              >
                {!active && (
                  <img
                    src="/images/icon-up.svg"
                    alt=""
                    className="w-4 h-3.5 mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
          <a
            href="tel:605-717-6999"
            className="ml-2 inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-5 py-2.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-dark-surface-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-dark-surface border-t border-dark-surface pb-6">
          <nav className="container-site flex flex-col gap-4 pt-4">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold uppercase tracking-wider py-2 transition-colors text-dark-surface-foreground hover:text-trust-gold"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base font-semibold uppercase tracking-wider py-2 transition-colors ${
                    isActive(item.path)
                      ? "text-trust-gold border-l-2 border-trust-gold pl-3"
                      : "text-dark-surface-foreground hover:text-trust-gold"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href="tel:605-717-6999"
              className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-5 py-3 rounded text-sm font-bold uppercase tracking-wider transition-colors mt-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

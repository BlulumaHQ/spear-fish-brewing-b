import { Link } from "react-router-dom";

const pages = [
  { label: "Home", path: "/" },
  { label: "Beer", path: "/beers" },
  { label: "All Beers", path: "/all-beers" },
  { label: "Food Menu", path: "/menu" },
  { label: "About", path: "/about" },
  { label: "Contact Us", path: "/contact-us" },
  { label: "Terms and Conditions", path: "/terms" },
  { label: "Privacy Policy", path: "/privacy" },
];

const SitemapPage = () => (
  <main className="pt-20 pb-16 md:pb-0">
    <section className="py-16 md:py-20 bg-dark-surface">
      <div className="container-site text-center">
        <h1 className="text-3xl md:text-4xl font-black text-dark-surface-foreground">Sitemap</h1>
      </div>
    </section>
    <section className="section-padding bg-background">
      <div className="container-site max-w-2xl">
        <ul className="space-y-3">
          {pages.map((p) => (
            <li key={p.path}>
              <Link to={p.path} className="text-secondary hover:underline font-semibold">{p.label}</Link>
            </li>
          ))}
          <li>
            <a href="https://spearfish-brewing.square.site/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline font-semibold">Shop (External)</a>
          </li>
        </ul>
      </div>
    </section>
  </main>
);

export default SitemapPage;

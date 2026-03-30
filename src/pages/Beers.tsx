import { Link } from "react-router-dom";
import { Award, ArrowRight } from "lucide-react";
import beerFlightImg from "@/assets/beer-flight.jpg";

const flagshipBeers = [
  { name: "Copper Midge Amber Lager", style: "Amber Lager", description: "A clean, award-winning amber lager brewed with South Dakota's first horizontal lagering tanks.", award: "2023 GABF Gold" },
  { name: "Aggressive Goat Bock Lager", style: "Bock Lager", description: "A rich, malty bock lager with smooth character and traditional German-inspired brewing.", award: null },
  { name: "Venner Beer Premium Light Lager", style: "Light Lager", description: "Nathan's favorite — a crisp, clean premium light lager for everyday enjoyment.", award: null },
  { name: "The Hills Have Ryes", style: "Rye Beer", description: "A bold rye beer that has earned multiple world-class awards at national and international competitions.", award: "2024 US Beer Open Gold" },
  { name: "Termes Beer American Wheat", style: "American Wheat", description: "A refreshing and clean wheat ale, perfect for warm Black Hills afternoons.", award: null },
  { name: "Thoen Stone Stout", style: "Stout", description: "A dark, roasted stout with depth and character for those who enjoy robust flavors.", award: null },
  { name: "Bobcat Logic Kettle Sour", style: "Kettle Sour", description: "A unique gold medal winning kettle sour with bright, tangy character.", award: "2020 US Beer Open Gold" },
  { name: "Adventurepants!", style: "Specialty", description: "A creative brew that earned gold at the 2020 US Beer Open Championships.", award: "2020 US Beer Open Gold" },
];

const Beers = () => {
  return (
    <main className="pt-20 pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-dark-surface overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={beerFlightImg} alt="" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="relative z-10 container-site text-center">
          <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-3">What's On Tap?</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-dark-surface-foreground mb-4">
            Our Craft Beers
          </h1>
          <p className="text-dark-surface-foreground/70 text-lg max-w-2xl mx-auto">
            Rotating selection of sixteen modern and classic American craft beers.
          </p>
        </div>
      </section>

      {/* Beer Grid */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flagshipBeers.map((beer) => (
              <div key={beer.name} className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary">{beer.style}</span>
                  {beer.award && <Award className="w-4 h-4 text-trust-gold" />}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{beer.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{beer.description}</p>
                {beer.award && (
                  <p className="text-xs text-trust-gold font-semibold">{beer.award}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-section-alt">
        <div className="container-site text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Ready to Taste?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Visit our taproom to enjoy all sixteen beers on tap. Indoor and outdoor seating available.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:605-717-6999" className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              Call Now
            </a>
            <Link to="/menu" className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              View Food Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Beers;

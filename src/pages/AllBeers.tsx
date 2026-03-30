import { Link } from "react-router-dom";

const AllBeers = () => {
  return (
    <main className="pt-20 pb-16 md:pb-0">
      <section className="section-padding bg-dark-surface">
        <div className="container-site text-center">
          <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-3">Complete Selection</p>
          <h1 className="text-4xl md:text-5xl font-black text-dark-surface-foreground mb-4">All Beers</h1>
          <p className="text-dark-surface-foreground/70 max-w-2xl mx-auto mb-8">
            Our full rotating lineup of sixteen craft beers brewed on-site in downtown Spearfish, South Dakota.
          </p>
          <Link
            to="/beers"
            className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
          >
            View Featured Beers
          </Link>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-site max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Our Brewing Philosophy</h2>
          <div className="prose max-w-none text-muted-foreground space-y-4">
            <p>The vision of Spearfish Brewing is to brew American beer styles that appeal to all beer drinkers. We want to create beers for those who appreciate the clean, crisp flavor of domestic light lagers and hop-head craft fanatics alike.</p>
            <p>Our brewery features South Dakota's first horizontal lagering tanks and a three-stage reverse osmosis water filtration system that allow us to create clean award-winning lagers like the Copper Midge Amber Lager, the Aggressive Goat Bock Lager, and Nathan's favorite beer, the Venner Beer Premium Light Lager.</p>
            <p>In addition to the lagers that we are known for, we also have a selection of ale styles. From the refreshing and clean Termes Beer American Wheat, to the dark roasted Thoen Stone Stout, or even our unique gold medal winning Bobcat Logic Kettle Sour, there is something for every beer drinker to enjoy.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AllBeers;

import { Link } from "react-router-dom";
import { Award, ArrowRight, Phone } from "lucide-react";

const beersOnTap = [
  {
    name: "Chinook Water",
    style: "Sparkling Hop Water",
    abv: "0%",
    description: "Our house-made sparkling hop water w/ Chinook & other rotating hops. 0% ABV & available to any age.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2025/08/IMG_2559-768x1024.jpg",
    award: null,
  },
  {
    name: "Alapin Apple Ale",
    style: "Apple Ale",
    abv: "7.3%",
    description: "Alapin Apple Ale w/ Rotating Flavors. Dry & not-too-sweet, this ale was curated for cider lovers. This ale is gluten-free.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2025/08/IMG_2307-768x1024.jpg",
    award: null,
  },
  {
    name: "The Inferno",
    style: "Chili Ale",
    abv: "5.7%",
    description: "Inspired by Terry Peak's Historic Inferno Bar, this Chili Ale will offer a mouthful of blackberry sweetness followed by a delightful heat from Habanero, Serrano & Poblano Peppers.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2025/08/Your-paragraph-text-1-1024x1024.png",
    award: null,
  },
  {
    name: "Thiol By Combat",
    style: "Hazy IPA",
    abv: "6%",
    description: "Hazy IPA with thiolized yeast (thiols are flavor compounds) bringing tropical fruit flavors & aromas to this hop-heavy beer.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2023/01/20230112_140208-169x300.jpg",
    award: null,
  },
  {
    name: "Big Bird Bones Barrel-Aged Bottle",
    style: "Barrel-Aged Imperial Stout",
    abv: "16.5%",
    description: "Batch #1 of our Barrel-Aged Series. Our Bird Bones Imperial Stout was aged in malted whiskey barrels for 6 months then blended. Smooth, lightly carbonated, & bold. 500ml bottle $16 To-go only.",
    image: null,
    award: null,
  },
  {
    name: "Half a Horse",
    style: "IPA",
    abv: "6.4%",
    description: "Our seasonal IPA pairs perfectly with downtown Spearfish vibes — easy, familiar, & the right amount of fun. A perfect balance of citrus and just a little bitterness.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/08/halfhorsecrop-300x200.jpg",
    award: null,
  },
  {
    name: "Lemon Bar",
    style: "Tart Ale",
    abv: "5.1%",
    description: "Tart! Zesty! Sweet! Made with real lemons. The Lemon Bar is an ode to tart pastry, have fun with this modern take on beer.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2019/01/proudestmoments-300x200.jpg",
    award: null,
  },
  {
    name: "Festbier",
    style: "German Strong Lager",
    abv: "7.1%",
    description: "This classic German strong lager is brewed with traditional German grains and hops. 2021 NABA Silver Medal winner. 2021 US Beer Open Silver Medal winner. 2020 US Beer Open Gold Medal winner.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2020/10/IMG_0709-300x200.jpg",
    award: "Multiple Medal Winner",
  },
  {
    name: "The Schwa",
    style: "Blonde Ale",
    abv: "5%",
    description: "A classic blonde ale with a tropical twist! Additions of pink guava puree add sweetness, haziness, and body.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/04/IMG_7708-300x200.jpg",
    award: null,
  },
  {
    name: "Bobcat Logic",
    style: "Kettle Sour",
    abv: "6.4%",
    description: "Fermented with lactobacillus, dry with strong lemon tartness, flavors of lemon, alcohol, and champagne.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/bobcat-medal-300x200.jpg",
    award: "2020 US Beer Open Gold",
  },
  {
    name: "Venner Beer",
    style: "Premium Light Lager",
    abv: "4.2%",
    description: "Light golden color, sweet malty aroma, and subtle herbal notes. Crisp, clean, and complex.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/IMG_7781-300x200.jpg",
    award: null,
  },
  {
    name: "Copper Midge",
    style: "Amber Lager",
    abv: "5.4%",
    description: "2019 NABA silver medal winner in the American Amber Lager category. Glowing copper color, toasted malt and caramel sweetness on the palate, gentle floral hop finish.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/copper-silver-medal-300x200.jpg",
    award: "2023 GABF Gold",
  },
  {
    name: "Termes Beer",
    style: "American Wheat",
    abv: "5.7%",
    description: "Hazy pale gold with white head, sweet malt and bread flavors, medium body, soft mouthfeel.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/IMG_8285-300x200.jpg",
    award: null,
  },
  {
    name: "ADVENTUREPANTS!",
    style: "Double IPA",
    abv: "10.2%",
    description: "Huge American hop additions! Golden with hop haze, funky pineapple and tropical fruit hop aroma, boozy.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/adventurepants-300x200.jpg",
    award: "2020 US Beer Open Gold",
  },
];

const Beers = () => {
  return (
    <main className="pt-20 pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-dark-surface overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://www.spearfishbrewing.com/wp-content/uploads/2018/03/Spearfish-Brewing-26-e1518210730510-min-1024x684.jpg"
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beersOnTap.map((beer) => (
              <div key={beer.name} className="bg-card rounded-lg border border-border hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
                {beer.image && (
                  <div className="w-full h-48 bg-muted overflow-hidden">
                    <img
                      src={beer.image}
                      alt={beer.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary">{beer.style}</span>
                    {beer.award && <Award className="w-4 h-4 text-trust-gold flex-shrink-0" />}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{beer.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-2">ABV {beer.abv}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3 flex-1">{beer.description}</p>
                  {beer.award && (
                    <p className="text-xs text-trust-gold font-semibold">{beer.award}</p>
                  )}
                </div>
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
              <Phone className="w-4 h-4" /> Call Now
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

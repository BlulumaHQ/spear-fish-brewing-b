import { Link } from "react-router-dom";
import { Phone, MapPin, Award, Beer, UtensilsCrossed, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-brewery.jpg";
import beerFlightImg from "@/assets/beer-flight.jpg";
import foodSpreadImg from "@/assets/food-spread.jpg";
import brewingTanksImg from "@/assets/brewing-tanks.jpg";

const awards = [
  { beer: "The Hills Have Ryes", award: "2024 US Beer Open Championship Gold" },
  { beer: "The Hills Have Ryes", award: "2024 World Beer Cup Silver" },
  { beer: "The Hills Have Ryes", award: "2023 World Beer Cup Gold" },
  { beer: "Copper Midge", award: "2023 Great American Beer Festival Gold" },
  { beer: "Adventurepants!", award: "2020 US Beer Open Championships Gold" },
];

const Index = () => {
  return (
    <main className="pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Spearfish Brewing taproom" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.85)] to-[hsl(var(--hero-overlay)/0.6)]" />
        </div>
        <div className="relative z-10 container-site text-center md:text-left max-w-4xl">
          <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-4">Downtown Spearfish, South Dakota</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] text-dark-surface-foreground mb-6">
            Award-Winning<br />Black Hills<br />Craft Beer
          </h1>
          <p className="text-dark-surface-foreground/80 text-lg md:text-xl max-w-xl mb-8 mx-auto md:mx-0">
            A modern brewery and taproom with indoor and outdoor seating. Enjoy locally crafted beers and a flavorful pub menu built for sharing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/beers"
              className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <Beer className="w-5 h-5" />
              View Our Beer
            </Link>
            <a
              href="tel:605-717-6999"
              className="inline-flex items-center justify-center gap-2 border-2 border-dark-surface-foreground/30 text-dark-surface-foreground hover:border-trust-gold hover:text-trust-gold px-8 py-4 rounded text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call 605-717-6999
            </a>
          </div>
        </div>
      </section>

      {/* Trust / Awards */}
      <section className="bg-dark-surface section-padding-sm">
        <div className="container-site">
          <div className="text-center mb-10">
            <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-2">Award-Winning Brewery</p>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-surface-foreground">
              Brewery of the Year Top Ten — 2020 US Beer Open Championships
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {awards.map((a, i) => (
              <div key={i} className="flex items-start gap-3 bg-dark-surface-foreground/5 p-4 rounded">
                <Award className="w-5 h-5 text-trust-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-dark-surface-foreground">{a.beer}</p>
                  <p className="text-xs text-dark-surface-foreground/60">{a.award}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's On Tap */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-secondary text-sm font-bold uppercase tracking-[0.2em] mb-3">What's On Tap?</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Sixteen Craft Beers on Rotating Tap
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The vision of Spearfish Brewing is to brew American beer styles that appeal to all beer drinkers. We want to create beers for those who appreciate the clean, crisp flavor of domestic light lagers and hop-head craft fanatics alike.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our brewery features South Dakota's first horizontal lagering tanks and a three-stage reverse osmosis water filtration system that allow us to create clean award-winning lagers.
              </p>
              <Link
                to="/beers"
                className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
              >
                View Our Beer
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img src={beerFlightImg} alt="Craft beer flight" className="w-full h-auto" width={1024} height={768} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Food Section */}
      <section className="section-padding bg-section-alt">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative rounded-lg overflow-hidden shadow-xl">
              <img src={foodSpreadImg} alt="Brewery food menu" className="w-full h-auto" width={1024} height={768} loading="lazy" />
            </div>
            <div className="order-1 md:order-2">
              <p className="text-secondary text-sm font-bold uppercase tracking-[0.2em] mb-3">Taproom Food Menu</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Paninis, Flatbreads, Wings, Nachos & More
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our pub menu is built for sharing with friends and family. Pair your favorite craft beer with our flavorful selection of fresh-made dishes in our comfortable taproom.
              </p>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
              >
                View Our Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About / Brewmaster */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-secondary text-sm font-bold uppercase tracking-[0.2em] mb-3">Our Brewmaster</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                13 Years of Brewing Excellence
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our brewmaster, Nathan Venner, is a Pierre native who draws on his 13 years as a commercial brewmaster to create a wide variety of craft beer styles. Nathan started his professional brewing career in Laramie, Wyoming at the Altitude Chophouse.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                During his seven years as the brewmaster at Altitude, Nathan was able to experiment with dozens of creative and experimental beer styles. He then took on the brewmaster position at the Lander Brewing Company where he honed his skills brewing a small number of award-winning flagship beers consistently from one batch to the next.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                In addition to the lagers that we are known for, we also have a selection of ale styles. From the refreshing Termes Beer American Wheat, to the dark roasted Thoen Stone Stout, or even our unique gold medal winning Bobcat Logic Kettle Sour, there is something for every beer drinker to enjoy.
              </p>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img src={brewingTanksImg} alt="Brewing equipment" className="w-full h-auto" width={1024} height={768} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section className="section-padding bg-dark-surface">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-3">Visit Us Today</p>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-surface-foreground mb-6">
                Come Experience Black Hills Craft Beer
              </h2>
              <p className="text-dark-surface-foreground/70 leading-relaxed mb-8">
                We're located in downtown Spearfish, South Dakota with both indoor and outdoor seating. Come enjoy our award-winning craft beers and delicious pub menu.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-trust-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-dark-surface-foreground font-semibold">741 N Main St Suite 130</p>
                    <p className="text-dark-surface-foreground/60 text-sm">Spearfish, SD 57783</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-trust-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <a href="tel:605-717-6999" className="text-dark-surface-foreground font-semibold hover:text-trust-gold transition-colors">
                      605-717-6999
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:605-717-6999"
                  className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href="https://maps.google.com/?q=741+N+Main+St+Suite+130+Spearfish+SD+57783"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-dark-surface-foreground/30 text-dark-surface-foreground hover:border-trust-gold hover:text-trust-gold px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl h-80 md:h-96">
              <iframe
                title="Spearfish Brewing Company Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2822.3!2d-103.8593!3d44.4942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x533214fe43d7c28f%3A0x6ea5c1c9f67346e6!2s741%20N%20Main%20St%20Suite%20130%2C%20Spearfish%2C%20SD%2057783!5e0!3m2!1sen!2sus!4v1"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;

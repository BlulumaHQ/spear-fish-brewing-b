import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, MapPin, Award, Beer, ArrowRight, Clock } from "lucide-react";

const homepageAwards = [
  { beer: "Brewery of the Year", award: "Top Ten — 2020 US Beer Open Championships" },
  { beer: "The Hills Have Ryes", award: "2024 US Beer Open Championship Gold (Rye Beer)" },
  { beer: "The Hills Have Ryes", award: "2024 World Beer Cup Silver (Rye Beer)" },
  { beer: "Copper Midge", award: "2023 Great American Beer Festival Gold (Kellerbier or Zwickelbier)" },
  { beer: "Thiol by Combat", award: "2024 International Beer Awards Silver (Hazy or Juicy Strong Pale Ale)" },
];

const featuredBeers = [
  { name: "Copper Midge", style: "Amber Lager", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/copper-silver-medal-300x200.jpg" },
  { name: "Thiol By Combat", style: "Hazy IPA", image: "/images/thiol-by-combat.jpg" },
  { name: "Festbier", style: "German Strong Lager", image: "https://www.spearfishbrewing.com/wp-content/uploads/2020/10/IMG_0709-300x200.jpg" },
  { name: "ADVENTUREPANTS!", style: "Double IPA", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/adventurepants-300x200.jpg" },
  { name: "Bobcat Logic", style: "Kettle Sour", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/bobcat-medal-300x200.jpg" },
  { name: "Venner Beer", style: "Premium Light Lager", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/IMG_7781-300x200.jpg" },
  { name: "Lemon Bar", style: "Tart Ale", image: "https://www.spearfishbrewing.com/wp-content/uploads/2019/01/proudestmoments-300x200.jpg" },
  { name: "Half a Horse", style: "IPA", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/08/halfhorsecrop-300x200.jpg" },
];

function getRandomBeers(count: number) {
  const shuffled = [...featuredBeers].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

const Index = () => {
  const [displayedBeers] = useState(() => getRandomBeers(4));

  return (
    <main className="pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/spearfish-hero.png" alt="Spearfish Brewing taproom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.85)] to-[hsl(var(--hero-overlay)/0.6)]" />
        </div>
        <div className="relative z-10 container-site text-center md:text-left max-w-4xl pt-20 md:pt-0">
          <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-4">Downtown Spearfish, South Dakota</p>
          <h1 className="text-[38px] sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] text-dark-surface-foreground mb-6">
            Award-Winning<br className="hidden sm:block" /> Black Hills<br className="hidden sm:block" /> Craft Beer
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

      {/* Hours */}
      <section className="bg-dark-surface py-6 border-b border-dark-surface-foreground/10">
        <div className="container-site flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-center">
          <div className="flex items-center gap-2 text-trust-gold">
            <Clock className="w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-wider">Hours</span>
          </div>
          <p className="text-dark-surface-foreground text-sm font-semibold">
            Sunday–Thursday 11am – 10pm
          </p>
          <p className="text-dark-surface-foreground text-sm font-semibold">
            Friday–Saturday 11am – 11pm
          </p>
        </div>
      </section>

      {/* Awards — Top 5 */}
      <section className="bg-dark-surface section-padding-sm">
        <div className="container-site">
          <div className="text-center mb-10">
            <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-2">Award-Winning Brewery</p>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-surface-foreground">
              Recognized for Excellence
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {homepageAwards.map((a, i) => (
              <div key={i} className="flex items-start gap-3 bg-dark-surface-foreground/5 p-4 rounded">
                <Award className="w-5 h-5 text-trust-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-dark-surface-foreground">{a.beer}</p>
                  <p className="text-xs text-dark-surface-foreground/60">{a.award}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/about" className="text-trust-gold text-sm font-semibold hover:underline">
              View All Awards →
            </Link>
          </div>
        </div>
      </section>

      {/* What's On Tap — 4 Random Beer Cards */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="text-center mb-10">
            <p className="text-secondary text-sm font-bold uppercase tracking-[0.2em] mb-3">What's On Tap?</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Sixteen Craft Beers on Rotating Tap
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {displayedBeers.map((beer) => (
              <Link to="/beers" key={beer.name} className="group">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-3 shadow-md">
                  <img
                    src={beer.image}
                    alt={beer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-base font-bold text-foreground group-hover:text-secondary transition-colors">{beer.name}</h3>
                <p className="text-xs text-muted-foreground">{beer.style}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/beers"
              className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
            >
              View All Beer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Food Section */}
      <section className="section-padding bg-section-alt">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://www.spearfishbrewing.com/wp-content/uploads/2023/09/Snapchat-420050819-1024x768.jpg"
                alt="SBC Kitchen food"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            <div className="order-1 md:order-2">
              <p className="text-secondary text-sm font-bold uppercase tracking-[0.2em] mb-3">SBC Kitchen Now Open!</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Paninis, Flatbreads, Wings, Nachos & More
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our pub menu is built for sharing with friends and family. Pair your favorite craft beer with our flavorful selection of fresh-made dishes.
              </p>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
              >
                View Our Menu <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About / Brewmaster Teaser */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-secondary text-sm font-bold uppercase tracking-[0.2em] mb-3">Our Story</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                13 Years of Brewing Excellence
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The vision of Spearfish Brewing is to brew American beer styles that appeal to all beer drinkers. We want to create beers for those who appreciate the clean, crisp flavor of domestic light lagers and hop-head craft fanatics alike.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our brewery features South Dakota's first horizontal lagering tanks and a three-stage reverse osmosis water filtration system that allow us to create clean award-winning lagers.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://www.spearfishbrewing.com/wp-content/uploads/2019/10/GABF19-8-1-1024x683.jpg"
                alt="Spearfish Brewing team at Great American Beer Festival"
                className="w-full h-auto"
                loading="lazy"
              />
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
                  <a href="tel:605-717-6999" className="text-dark-surface-foreground font-semibold hover:text-trust-gold transition-colors">
                    605-717-6999
                  </a>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:605-717-6999"
                  className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href="https://maps.google.com/?q=741+N+Main+St+Suite+130+Spearfish+SD+57783"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-dark-surface-foreground/30 text-dark-surface-foreground hover:border-trust-gold hover:text-trust-gold px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <MapPin className="w-4 h-4" /> Get Directions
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

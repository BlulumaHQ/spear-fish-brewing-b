import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MapPin, Award, Beer, ArrowRight, Clock, Utensils, Star, Droplets } from "lucide-react";

const homepageAwards = [
  { beer: "Brewery of the Year", detail: "Top Ten", event: "2020 US Beer Open Championships", medal: "top10" },
  { beer: "The Hills Have Ryes", detail: "Rye Beer", event: "2024 US Beer Open Championship", medal: "gold" },
  { beer: "The Hills Have Ryes", detail: "Rye Beer", event: "2024 World Beer Cup", medal: "silver" },
  { beer: "Copper Midge", detail: "Kellerbier or Zwickelbier", event: "2023 Great American Beer Festival", medal: "gold" },
  { beer: "Thiol by Combat", detail: "Hazy or Juicy Strong Pale Ale", event: "2024 International Beer Awards", medal: "silver" },
];

const featuredBeers = [
  { name: "Copper Midge", style: "Amber Lager", abv: "5.4%", description: "Toasted malt, caramel sweetness, gentle floral hop finish.", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/copper-silver-medal-300x200.jpg" },
  { name: "Thiol By Combat", style: "Hazy IPA", abv: "6%", description: "Tropical fruit flavors from thiolized yeast with hop-heavy body.", image: "/images/thiol-by-combat.jpg" },
  { name: "Festbier", style: "German Strong Lager", abv: "7.1%", description: "Classic German strong lager brewed with traditional grains and hops.", image: "https://www.spearfishbrewing.com/wp-content/uploads/2020/10/IMG_0709-300x200.jpg" },
  { name: "ADVENTUREPANTS!", style: "Double IPA", abv: "10.2%", description: "Huge American hop additions with funky pineapple and tropical fruit aroma.", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/adventurepants-300x200.jpg" },
  { name: "Bobcat Logic", style: "Kettle Sour", abv: "6.4%", description: "Dry with strong lemon tartness, flavors of lemon and champagne.", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/bobcat-medal-300x200.jpg" },
  { name: "Venner Beer", style: "Premium Light Lager", abv: "4.2%", description: "Light golden color, sweet malty aroma, crisp, clean, and complex.", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/02/IMG_7781-300x200.jpg" },
  { name: "Lemon Bar", style: "Tart Ale", abv: "5.1%", description: "Tart! Zesty! Sweet! Made with real lemons.", image: "https://www.spearfishbrewing.com/wp-content/uploads/2019/01/proudestmoments-300x200.jpg" },
  { name: "Half a Horse", style: "IPA", abv: "6.4%", description: "A perfect balance of citrus and just a little bitterness.", image: "https://www.spearfishbrewing.com/wp-content/uploads/2018/08/halfhorsecrop-300x200.jpg" },
];

function getRandomBeers(count: number) {
  const shuffled = [...featuredBeers].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

const medalColors: Record<string, string> = {
  gold: "from-yellow-500 to-amber-600",
  silver: "from-gray-300 to-gray-400",
  top10: "from-amber-500 to-yellow-600",
};

const whyVisitItems = [
  { icon: Award, title: "Award-Winning Craft Beer", description: "Multiple GABF, World Beer Cup, and US Beer Open medals across our lineup." },
  { icon: Utensils, title: "Full Kitchen Experience", description: "Paninis, flatbreads, wings, nachos — built for sharing with friends and family." },
  { icon: Droplets, title: "Unique Brewing System", description: "South Dakota's first horizontal lagering tanks and three-stage reverse osmosis filtration." },
  { icon: Star, title: "Local Brewery Atmosphere", description: "Indoor and outdoor seating in the heart of downtown Spearfish." },
];

const Index = () => {
  const [displayedBeers] = useState(() => getRandomBeers(4));

  return (
    <main className="pb-16 md:pb-0">
      {/* ===== HERO — CINEMATIC ===== */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/spearfish-hero.png" alt="Spearfish Brewing taproom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(0_0%_0%/0.82)] via-[hsl(0_0%_0%/0.6)] to-[hsl(0_0%_0%/0.3)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(0_0%_0%/0.5)] to-transparent" />
        </div>
        <div className="relative z-10 container-site pt-28 pb-16 md:pt-0 md:pb-0">
          <div className="max-w-2xl">
            <p className="text-trust-gold text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-5 animate-fade-in-up">
              Downtown Spearfish, South Dakota
            </p>
            <h1 className="text-[42px] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.0] text-white mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Black Hills<br />Craft Beer
            </h1>
            <p className="text-white/75 text-lg md:text-xl leading-relaxed max-w-lg mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Award-winning brews and a full kitchen experience — indoor &amp; outdoor seating in a modern taproom.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-wider transition-colors shadow-lg"
              >
                <Utensils className="w-4 h-4" /> View Menu
              </Link>
              <Link
                to="/beers"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded text-sm font-bold uppercase tracking-wider transition-all"
              >
                <Beer className="w-4 h-4" /> See What's On Tap
              </Link>
              <a
                href="https://maps.google.com/?q=741+N+Main+St+Suite+130+Spearfish+SD+57783"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded text-sm font-bold uppercase tracking-wider transition-all"
              >
                <MapPin className="w-4 h-4" /> Visit Us Today
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONVERSION STRIP — HOURS + ADDRESS + DIRECTIONS ===== */}
      <section className="bg-dark-surface border-b border-trust-gold/20">
        <div className="container-site py-0">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-surface-foreground/10">
            {/* Hours */}
            <div className="flex items-center gap-4 py-5 md:py-6 md:pr-8">
              <div className="w-12 h-12 rounded-full bg-trust-gold/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-trust-gold" />
              </div>
              <div>
                <p className="text-trust-gold text-xs font-bold uppercase tracking-wider mb-1">Hours</p>
                <p className="text-dark-surface-foreground text-sm font-semibold">Sun–Thu 11am – 10pm</p>
                <p className="text-dark-surface-foreground text-sm font-semibold">Fri–Sat 11am – 11pm</p>
              </div>
            </div>
            {/* Address */}
            <div className="flex items-center gap-4 py-5 md:py-6 md:px-8">
              <div className="w-12 h-12 rounded-full bg-trust-gold/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-trust-gold" />
              </div>
              <div>
                <p className="text-trust-gold text-xs font-bold uppercase tracking-wider mb-1">Location</p>
                <p className="text-dark-surface-foreground text-sm font-semibold">741 N Main St Suite 130</p>
                <p className="text-dark-surface-foreground/70 text-sm">Spearfish, SD 57783</p>
              </div>
            </div>
            {/* CTA */}
            <div className="flex items-center gap-4 py-5 md:py-6 md:pl-8">
              <div className="w-12 h-12 rounded-full bg-trust-gold/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-trust-gold" />
              </div>
              <div>
                <p className="text-trust-gold text-xs font-bold uppercase tracking-wider mb-1">Call Us</p>
                <a href="tel:605-717-6999" className="text-dark-surface-foreground text-sm font-semibold hover:text-trust-gold transition-colors">605-717-6999</a>
                <a
                  href="https://maps.google.com/?q=741+N+Main+St+Suite+130+Spearfish+SD+57783"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-trust-gold text-sm font-semibold hover:underline mt-0.5"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHAT'S ON TAP — PREMIUM ===== */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="text-center mb-12">
            <p className="text-secondary text-xs font-bold uppercase tracking-[0.25em] mb-3">What's On Tap?</p>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
              Sixteen Craft Beers on Rotating Tap
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedBeers.map((beer) => (
              <Link to="/beers" key={beer.name} className="group">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-4 shadow-md group-hover:shadow-xl transition-shadow duration-300 relative">
                  <img
                    src={beer.image}
                    alt={beer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white/90 text-xs leading-snug">{beer.description}</p>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-secondary transition-colors">{beer.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-semibold text-muted-foreground">{beer.style}</span>
                  <span className="text-xs text-trust-gold font-bold">{beer.abv} ABV</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/beers"
              className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              View All Beer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SBC KITCHEN — PREMIUM ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://www.spearfishbrewing.com/wp-content/uploads/2023/09/Snapchat-420050819-1024x768.jpg"
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(0_0%_0%/0.88)] to-[hsl(0_0%_0%/0.65)]" />
        </div>
        <div className="relative z-10 container-site section-padding">
          <div className="max-w-xl">
            <p className="text-trust-gold text-xs font-bold uppercase tracking-[0.25em] mb-3">SBC Kitchen Now Open!</p>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-6">
              Paninis, Flatbreads,<br />Wings &amp; More
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-4">
              Our pub menu is built for sharing — pair your favorite craft beer with fresh-made dishes at fair prices.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-white/60 mb-8">
              <span className="bg-white/10 px-3 py-1 rounded">Pretzel Bites $12</span>
              <span className="bg-white/10 px-3 py-1 rounded">Wings $12</span>
              <span className="bg-white/10 px-3 py-1 rounded">Nachos from $14</span>
              <span className="bg-white/10 px-3 py-1 rounded">Flatbreads from $10</span>
              <span className="bg-white/10 px-3 py-1 rounded">Paninis $14</span>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-wider transition-colors shadow-lg"
            >
              View Full Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY VISIT — VISUAL CARDS ===== */}
      <section className="section-padding bg-dark-surface">
        <div className="container-site">
          <div className="text-center mb-12">
            <p className="text-trust-gold text-xs font-bold uppercase tracking-[0.25em] mb-3">Why Visit?</p>
            <h2 className="text-3xl md:text-5xl font-black text-dark-surface-foreground leading-tight">
              More Than Just a Brewery
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyVisitItems.map((item) => (
              <div key={item.title} className="bg-dark-surface-foreground/5 border border-dark-surface-foreground/10 rounded-lg p-7 hover:border-trust-gold/30 transition-colors group">
                <div className="w-14 h-14 rounded-full bg-trust-gold/10 flex items-center justify-center mb-5 group-hover:bg-trust-gold/20 transition-colors">
                  <item.icon className="w-6 h-6 text-trust-gold" />
                </div>
                <h3 className="text-lg font-bold text-dark-surface-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-dark-surface-foreground/60 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AWARDS — PREMIUM BADGES ===== */}
      <section className="section-padding-sm bg-section-alt">
        <div className="container-site">
          <div className="text-center mb-10">
            <p className="text-secondary text-xs font-bold uppercase tracking-[0.25em] mb-3">Award-Winning Brewery</p>
            <h2 className="text-3xl md:text-4xl font-black text-foreground">
              Recognized for Excellence
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {homepageAwards.map((a, i) => (
              <div key={i} className="bg-card rounded-lg border border-border p-5 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${medalColors[a.medal]} mx-auto mb-3 flex items-center justify-center shadow-inner`}>
                  <Award className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm font-bold text-foreground mb-1">{a.beer}</p>
                <p className="text-xs text-muted-foreground leading-snug">{a.event}</p>
                <p className="text-xs text-trust-gold font-semibold mt-1 capitalize">
                  {a.medal === "top10" ? "Top Ten" : a.medal}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/about" className="inline-flex items-center gap-1 text-trust-gold text-sm font-semibold hover:underline">
              View All Awards <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-secondary text-xs font-bold uppercase tracking-[0.25em] mb-3">Our Story</p>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 leading-tight">
                13 Years of<br />Brewing Excellence
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-base">
                Brewmaster Nathan Venner draws on his 13 years of commercial experience to create award-winning American beer styles — from crisp light lagers to hop-heavy IPAs.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-base">
                Our brewery features South Dakota's first horizontal lagering tanks and a three-stage reverse osmosis water filtration system.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors shadow-md"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://www.spearfishbrewing.com/wp-content/uploads/2019/10/GABF19-8-1-1024x683.jpg"
                alt="Brewmaster Nathan Venner on stage at Great American Beer Festival"
                className="w-full h-auto"
                loading="lazy"
              />
              <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-black/10" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== VISIT / MAP ===== */}
      <section className="section-padding bg-dark-surface">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-trust-gold text-xs font-bold uppercase tracking-[0.25em] mb-3">Visit Us Today</p>
              <h2 className="text-3xl md:text-4xl font-black text-dark-surface-foreground mb-6 leading-tight">
                Come Experience<br />Black Hills Craft Beer
              </h2>
              <p className="text-dark-surface-foreground/70 leading-relaxed mb-8 text-base">
                We're located in downtown Spearfish, South Dakota with both indoor and outdoor seating.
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
                  <a href="tel:605-717-6999" className="text-dark-surface-foreground font-semibold hover:text-trust-gold transition-colors">605-717-6999</a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-trust-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-dark-surface-foreground text-sm font-semibold">Sun–Thu 11am – 10pm</p>
                    <p className="text-dark-surface-foreground text-sm font-semibold">Fri–Sat 11am – 11pm</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:605-717-6999"
                  className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href="https://maps.google.com/?q=741+N+Main+St+Suite+130+Spearfish+SD+57783"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-dark-surface-foreground/20 text-dark-surface-foreground hover:border-trust-gold hover:text-trust-gold px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <MapPin className="w-4 h-4" /> Get Directions
                </a>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl h-80 md:h-[28rem]">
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

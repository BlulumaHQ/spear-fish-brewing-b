import { Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const fullAwards = [
  { beer: "Brewery of the Year", awards: ["Top Ten — 2020 US Beer Open Championships"] },
  {
    beer: "The Hills Have Ryes",
    awards: [
      "2024 US Beer Open Championship Gold (Rye Beer)",
      "2024 World Beer Cup Silver (Rye Beer)",
      "2023 World Beer Cup Gold (Rye Beer)",
      "2023 International Beer Awards Silver (Rye Beer)",
      "2021 North American Brewery Association Gold (Rye Beer)",
      "2021 US Beer Open Championships Bronze (Rye Beer)",
      "2019 US Beer Open Championships Silver (Rye Beer)",
      "2018 North American Brewers Association Bronze (Rye Beer)",
    ],
  },
  {
    beer: "Copper Midge",
    awards: [
      "2024 International Beer Awards Bronze (Marzen/Oktoberfest)",
      "2023 Great American Beer Festival Gold (Kellerbier or Zwickelbier)",
      "2022 US Beer Open Championship Gold (American Amber)",
      "2020 US Beer Open Championships Silver (Near Gluten Free Lager)",
      "2019 North American Brewers Association Silver (American-Style Amber Lager)",
    ],
  },
  {
    beer: "Adventurepants!",
    awards: [
      "2023 US Beer Open Championships Silver (Near Gluten Free IPA/DIPA)",
      "2020 US Beer Open Championships Gold (Near Gluten Free IPA/DIPA)",
    ],
  },
  {
    beer: "Fest Bier",
    awards: [
      "2021 North American Brewers Association Silver (Maibock)",
      "2021 US Beer Open Championships Silver (Hell/Maibock)",
      "2020 US Beer Open Championships Gold (Hell/Maibock)",
    ],
  },
  {
    beer: "Thiol by Combat",
    awards: [
      "2024 International Beer Awards Silver (Hazy or Juicy Strong Pale Ale)",
      "2024 US Beer Open Championship Bronze (Near Gluten Free)",
    ],
  },
  {
    beer: "Aggressive Goat",
    awards: [
      "2024 US Beer Open Championship Gold (Strong Bock)",
      "2019 North American Brewers Association Silver (Traditional Bock)",
      "2019 US Beer Open Championships Bronze (Traditional Bock)",
    ],
  },
  { beer: "Termes Beer", awards: ["2019 Great American Beer Festival Bronze (American-Style Wheat Beer)"] },
  { beer: "Bobcat Logic", awards: ["2019 North American Brewers Association Gold (American Sour Ale)"] },
  { beer: "Bird Bones", awards: ["2021 Great American Beer Festival Bronze (Imperial Stout)"] },
];

function getMedalType(text: string): string {
  if (text.includes("Gold")) return "gold";
  if (text.includes("Silver")) return "silver";
  if (text.includes("Bronze")) return "bronze";
  if (text.includes("Top Ten")) return "gold";
  return "default";
}

const medalBg: Record<string, string> = {
  gold: "bg-yellow-500/20 text-yellow-400",
  silver: "bg-gray-400/20 text-gray-300",
  bronze: "bg-amber-700/20 text-amber-500",
  default: "bg-trust-gold/10 text-trust-gold",
};

const About = () => {
  return (
    <main className="pt-20 pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative py-24 md:py-36 bg-dark-surface overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://www.spearfishbrewing.com/wp-content/uploads/2018/03/Spearfish-Brewing-26-e1518210730510-min-1024x684.jpg"
            alt=""
            className="w-full h-full object-cover opacity-25"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--dark-surface))] to-transparent" />
        </div>
        <div className="relative z-10 container-site text-center">
          <p className="text-trust-gold text-xs font-bold uppercase tracking-[0.25em] mb-4">Our Story</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-dark-surface-foreground mb-4 leading-[1.05]">
            About Spearfish Brewing
          </h1>
          <p className="text-dark-surface-foreground/70 text-lg max-w-2xl mx-auto">
            A modern brewery and taproom located downtown Spearfish, South Dakota.
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="section-padding bg-background">
        <div className="container-site max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8 text-center">Our Vision</h2>
          <p className="text-muted-foreground leading-relaxed text-lg text-center max-w-3xl mx-auto">
            The vision of Spearfish Brewing is to brew American beer styles that appeal to all beer drinkers. We want to create beers for those who appreciate the clean, crisp flavor of domestic light lagers and hop-head craft fanatics alike.
          </p>
        </div>
      </section>

      {/* Brewmaster */}
      <section className="section-padding bg-dark-surface">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-trust-gold text-xs font-bold uppercase tracking-[0.25em] mb-3">Meet Our Brewmaster</p>
              <h2 className="text-3xl md:text-4xl font-black text-dark-surface-foreground mb-6 leading-tight">Nathan Venner</h2>
              <p className="text-dark-surface-foreground/70 leading-relaxed mb-4">
                Our brewmaster, Nathan Venner, is a Pierre native who draws on his 13 years as a commercial brewmaster to create a wide variety of craft beer styles. Nathan started his professional brewing career in Laramie, Wyoming at the Altitude Chophouse.
              </p>
              <p className="text-dark-surface-foreground/70 leading-relaxed mb-4">
                During his seven years as the brewmaster at Altitude, Nathan was able to experiment with dozens of creative and experimental beer styles. He then took on the brewmaster position at the Lander Brewing Company where he honed his skills brewing a small number award-winning flagship beers consistently from one batch to the next.
              </p>
              <p className="text-dark-surface-foreground/70 leading-relaxed">
                Nathan's years of experience mean that he is comfortable crafting seasonal beers in every style while brewing consistent flagship brands year after year.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://www.spearfishbrewing.com/wp-content/uploads/2019/10/GABF19-8-1-1024x683.jpg"
                alt="Brewmaster Nathan Venner on stage with Charlie Papazian and the owners of Spearfish Brewing Company"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Brewing */}
      <section className="section-padding bg-section-alt">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://www.spearfishbrewing.com/wp-content/uploads/2018/03/Spearfish-Brewing-26-e1518210730510-min-1024x684.jpg"
                alt="Spearfish Brewing equipment and taproom"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            <div className="order-1 md:order-2">
              <p className="text-secondary text-xs font-bold uppercase tracking-[0.25em] mb-3">Our Equipment</p>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 leading-tight">Precision Brewing</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our brewery features South Dakota's first horizontal lagering tanks and a three-stage reverse osmosis water filtration system that allow us to create clean award-winning lagers like the Copper Midge Amber Lager, the Aggressive Goat Bock Lager, and Nathan's favorite beer, the Venner Beer Premium Light Lager.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                In addition to the lagers that we are known for, we also have a selection of ale styles. From the refreshing and clean Termes Beer American Wheat, to the dark roasted Thoen Stone Stout, or even our unique gold medal winning Bobcat Logic Kettle Sour, there is something for every beer drinker to enjoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-background">
        <div className="container-site text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Ready to Visit?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Come experience award-winning Black Hills craft beer and our full kitchen menu.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/beers" className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              View Our Beer <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/menu" className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              View Our Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Full Awards Archive */}
      <section className="section-padding bg-dark-surface">
        <div className="container-site max-w-5xl">
          <div className="text-center mb-14">
            <p className="text-trust-gold text-xs font-bold uppercase tracking-[0.25em] mb-3">Awards &amp; Recognition</p>
            <h2 className="text-3xl md:text-4xl font-black text-dark-surface-foreground">
              Full Awards Archive
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {fullAwards.map((group) => (
              <div key={group.beer} className="bg-dark-surface-foreground/5 border border-dark-surface-foreground/10 rounded-lg p-6">
                <h3 className="text-lg font-bold text-trust-gold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  {group.beer}
                </h3>
                <ul className="space-y-2">
                  {group.awards.map((a, i) => {
                    const medal = getMedalType(a);
                    return (
                      <li key={i} className="flex items-start gap-2 text-sm text-dark-surface-foreground/80">
                        <span className={`inline-block mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${medalBg[medal]}`}>
                          {medal === "default" ? "★" : medal}
                        </span>
                        <span>{a}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;

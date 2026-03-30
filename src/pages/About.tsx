import { Award } from "lucide-react";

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

const About = () => {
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
          <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-3">Our Story</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-dark-surface-foreground mb-4">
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
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Our Vision</h2>
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">
            The vision of Spearfish Brewing is to brew American beer styles that appeal to all beer drinkers. We want to create beers for those who appreciate the clean, crisp flavor of domestic light lagers and hop-head craft fanatics alike.
          </p>
        </div>
      </section>

      {/* Brewmaster */}
      <section className="section-padding bg-section-alt">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-secondary text-sm font-bold uppercase tracking-[0.2em] mb-3">Meet Our Brewmaster</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Nathan Venner</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our brewmaster, Nathan Venner, is a Pierre native who draws on his 13 years as a commercial brewmaster to create a wide variety of craft beer styles. Nathan started his professional brewing career in Laramie, Wyoming at the Altitude Chophouse.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                During his seven years as the brewmaster at Altitude, Nathan was able to experiment with dozens of creative and experimental beer styles. He then took on the brewmaster position at the Lander Brewing Company where he honed his skills brewing a small number award-winning flagship beers consistently from one batch to the next.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nathan's years of experience mean that he is comfortable crafting seasonal beers in every style while brewing consistent flagship brands year after year.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl">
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
      <section className="section-padding bg-background">
        <div className="container-site max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Our Brewing Process</h2>
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">
            Our brewery features South Dakota's first horizontal lagering tanks and a three-stage reverse osmosis water filtration system that allow us to create clean award-winning lagers like the Copper Midge Amber Lager, the Aggressive Goat Bock Lager, and Nathan's favorite beer, the Venner Beer Premium Light Lager.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            In addition to the lagers that we are known for, we also have a selection of ale styles. From the refreshing and clean Termes Beer American Wheat, to the dark roasted Thoen Stone Stout, or even our unique gold medal winning Bobcat Logic Kettle Sour, there is something for every beer drinker to enjoy.
          </p>
        </div>
      </section>

      {/* Full Awards Archive */}
      <section className="section-padding bg-dark-surface">
        <div className="container-site max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-3">Awards & Recognition</p>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-surface-foreground">
              Full Awards Archive
            </h2>
          </div>
          <div className="space-y-8">
            {fullAwards.map((group) => (
              <div key={group.beer} className="bg-dark-surface-foreground/5 rounded-lg p-6">
                <h3 className="text-lg font-bold text-trust-gold mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  {group.beer}
                </h3>
                <ul className="space-y-2">
                  {group.awards.map((a, i) => (
                    <li key={i} className="text-sm text-dark-surface-foreground/80 pl-7">
                      {a}
                    </li>
                  ))}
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

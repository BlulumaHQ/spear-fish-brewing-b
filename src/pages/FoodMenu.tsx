import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";

const menuItems = [
  {
    name: "Pretzel Bites",
    price: "$12",
    description: "Authentic German Pretzel Bites salted & served with white queso & stone-ground mustard. Prepared at Anke's Bakery in Belle Fourche & baked in the SBC kitchen daily. Available until sold out.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2019/03/20231019_114450-576x1024.jpg",
    toGo: true,
    subItems: null,
  },
  {
    name: "Cheese Curds",
    price: "$11",
    description: "Breaded white cheddar cheese curds with Chipotle ranch for dipping.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2019/03/IMG_0718-768x1024.jpg",
    toGo: false,
    subItems: null,
  },
  {
    name: "Chips & Queso",
    price: "$12",
    description: "Corn tortilla chips served w/ a side of white queso. Queso contains mild hatch chili peppers.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2021/07/20231020_171641-scaled-e1697844729892-825x1024.jpg",
    toGo: true,
    subItems: null,
  },
  {
    name: "Wings",
    price: "$12",
    description: "8 bone-in wings with your choice of sauce: BBQ, Garlic Parmesan, Sweet Chili Gochujang, Classic Buffalo, or In-House Dry Rub.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2023/09/20230927_131736-1-576x1024.jpg",
    toGo: true,
    subItems: null,
  },
  {
    name: "Nachos",
    price: "$20 / $14",
    description: "Nachos w/ chicken OR pulled pork, queso, house pico, sour cream, & jalapeños.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2023/09/20230926_160846-792x1024.jpg",
    toGo: false,
    subItems: [
      { label: "Full Size", price: "$20" },
      { label: "Half Size", price: "$14" },
    ],
  },
  {
    name: "Flatbreads",
    price: "From $10",
    description: "Gluten-free crust available for additional $3. Crust is buckwheat & rice flour.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2023/09/20230926_155550-1-736x1024.jpg",
    toGo: true,
    subItems: [
      { label: "Cheese — red sauce & three-cheese blend", price: "$10" },
      { label: "Pepperoni — red sauce, three-cheese blend, & pepperoni", price: "$14" },
      { label: "The Balboa — red sauce, three-cheese blend, salami, pepperoni, fire-roasted red peppers, & red onion", price: "$14" },
      { label: "Buffalo — buffalo sauce, three-cheese blend, chicken, red onion, topped w/ ranch drizzle", price: "$14" },
      { label: "Pickle — garlic parmesan sauce, three-cheese blend, pickle chips, topped w/ chipotle ranch drizzle", price: "$10" },
    ],
  },
  {
    name: "Paninis",
    price: "$14",
    description: "Each served with salted kettle chips & a pickle spear — or — mixed greens w/ ranch, house Italian, blue cheese, or garlic parmesan dressing.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2023/09/Snapchat-420050819-1024x768.jpg",
    toGo: true,
    subItems: [
      { label: "Italian — pepperoni, salami, ham, provolone, onion, roasted red pepper, vinaigrette on sourdough", price: "$14" },
      { label: "Cuban — pulled pork, ham, Swiss cheese, pickles, spicy brown mustard on sourdough", price: "$14" },
      { label: "Smoked Turkey Bacon — turkey, bacon, provolone cheese, tomato, onion, chipotle mayo on sourdough", price: "$14" },
      { label: "Pappy John's — marinara, shredded 3-cheese blend, pepperoni, salami, roasted red pepper, red onion, garlic parmesan sauce", price: "$14" },
      { label: "Grilled Cheese — cheddar cheese on sourdough", price: "$10" },
    ],
  },
  {
    name: "The Greens",
    price: "$6",
    description: "A small salad of mixed greens w/ tomato, red onion & cheese. Dressing options: Ranch, House Italian, Blue Cheese or Garlic Parmesan.",
    image: "https://www.spearfishbrewing.com/wp-content/uploads/2024/07/IMG_1191-768x1024.jpg",
    toGo: false,
    subItems: null,
  },
];

const FoodMenu = () => {
  return (
    <main className="pt-20 pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative py-24 md:py-36 bg-dark-surface overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://www.spearfishbrewing.com/wp-content/uploads/2023/09/Snapchat-420050819-1024x768.jpg"
            alt=""
            className="w-full h-full object-cover opacity-25"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--dark-surface))] to-transparent" />
        </div>
        <div className="relative z-10 container-site text-center">
          <p className="text-trust-gold text-xs font-bold uppercase tracking-[0.25em] mb-4">SBC Kitchen</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-dark-surface-foreground mb-4 leading-[1.05]">
            SBC Kitchen Now Open!
          </h1>
          <p className="text-dark-surface-foreground/70 text-lg max-w-2xl mx-auto">
            Paninis, flatbreads, wings, nachos &amp; more — built for sharing with friends and family.
          </p>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding bg-background">
        <div className="container-site max-w-4xl">
          <div className="space-y-6">
            {menuItems.map((item) => (
              <div key={item.name} className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-56 w-full h-52 md:h-auto flex-shrink-0 bg-muted overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h2 className="text-xl font-bold text-foreground">{item.name}</h2>
                      <span className="text-lg font-bold text-primary whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{item.description}</p>
                    {item.toGo && (
                      <span className="inline-block text-xs font-semibold uppercase tracking-wider text-trust-gold mb-3">Available To-Go</span>
                    )}
                    {item.subItems && (
                      <div className="border-t border-border pt-3 mt-1 space-y-2">
                        {item.subItems.map((sub, idx) => (
                          <div key={idx} className="flex justify-between gap-4">
                            <span className="text-sm text-foreground">{sub.label}</span>
                            <span className="text-sm font-semibold text-primary whitespace-nowrap">{sub.price}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {item.name === "Paninis" && (
                      <p className="text-xs text-muted-foreground mt-3">Add Ham +$2 / Add Turkey +$2 / Add Tomato +$1 / Add Bacon +$2</p>
                    )}
                    {item.name === "Flatbreads" && (
                      <p className="text-xs text-muted-foreground mt-3">Add bacon or chicken +$2</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-dark-surface">
        <div className="container-site text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-dark-surface-foreground mb-4">Pair Your Meal With Craft Beer</h2>
          <p className="text-dark-surface-foreground/60 mb-6 max-w-lg mx-auto">Browse our full selection of sixteen beers on tap.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:605-717-6999" className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <Link to="/beers" className="inline-flex items-center justify-center gap-2 border-2 border-dark-surface-foreground/20 text-dark-surface-foreground hover:border-trust-gold hover:text-trust-gold px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              View Our Beer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FoodMenu;

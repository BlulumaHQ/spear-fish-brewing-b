import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import foodSpreadImg from "@/assets/food-spread.jpg";

const menuCategories = [
  {
    name: "Flatbreads",
    items: [
      { name: "Margherita Flatbread", desc: "Fresh mozzarella, tomato, basil" },
      { name: "BBQ Chicken Flatbread", desc: "BBQ sauce, grilled chicken, red onion, cilantro" },
      { name: "Pepperoni Flatbread", desc: "Classic pepperoni with mozzarella" },
    ],
  },
  {
    name: "Paninis",
    items: [
      { name: "Italian Panini", desc: "Ham, salami, provolone, roasted peppers" },
      { name: "Turkey Club Panini", desc: "Turkey, bacon, swiss, tomato" },
      { name: "Caprese Panini", desc: "Fresh mozzarella, tomato, basil, balsamic" },
    ],
  },
  {
    name: "Wings",
    items: [
      { name: "Classic Buffalo Wings", desc: "Traditional buffalo sauce, served with ranch" },
      { name: "Honey Garlic Wings", desc: "Sweet honey garlic glaze" },
      { name: "Dry Rub Wings", desc: "House seasoning blend" },
    ],
  },
  {
    name: "Nachos & Shareables",
    items: [
      { name: "Loaded Nachos", desc: "Cheese, jalapeños, sour cream, salsa" },
      { name: "Pretzel Bites", desc: "Warm pretzel bites with beer cheese" },
      { name: "Chips & Dip", desc: "House-made chips with seasonal dip" },
    ],
  },
];

const FoodMenu = () => {
  return (
    <main className="pt-20 pb-16 md:pb-0">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-dark-surface overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={foodSpreadImg} alt="" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="relative z-10 container-site text-center">
          <p className="text-trust-gold text-sm font-bold uppercase tracking-[0.2em] mb-3">SBC Kitchen</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-dark-surface-foreground mb-4">
            Taproom Food Menu
          </h1>
          <p className="text-dark-surface-foreground/70 text-lg max-w-2xl mx-auto">
            Offering paninis, flatbreads, wings, nachos & more — built for sharing with friends and family.
          </p>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-8">
            {menuCategories.map((category) => (
              <div key={category.name} className="bg-card rounded-lg p-8 border border-border">
                <h2 className="text-xl font-bold text-foreground mb-6 pb-3 border-b border-border">
                  {category.name}
                </h2>
                <div className="space-y-5">
                  {category.items.map((item) => (
                    <div key={item.name}>
                      <h3 className="text-base font-semibold text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-section-alt">
        <div className="container-site text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Pair Your Meal With Craft Beer</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Browse our full selection of sixteen beers on tap.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:605-717-6999" className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <Link to="/beers" className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-7 py-3.5 rounded text-sm font-bold uppercase tracking-wider transition-colors">
              View Our Beer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FoodMenu;

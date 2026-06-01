import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { CartButton } from "@/components/CartButton";

export const Route = createFileRoute("/menu")({
  head: () => ({
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
    meta: [
      { title: "Menu — Threefold Bakery, Breckenridge CO" },
      {
        name: "description",
        content:
          "Full menu of pastries, breads, sandwiches, and coffee at Threefold Bakery in Breckenridge, Colorado. Prices, descriptions, and allergen info.",
      },
      { property: "og:title", content: "Menu — Threefold Bakery" },
      {
        property: "og:description",
        content: "Pastries, breads, sandwiches and coffee — baked fresh daily in Breckenridge.",
      },
    ],
  }),
  component: MenuPage,
});



type Tag = "V" | "VG" | "GF" | "DF" | "N" | "E" | "S" | "D" | "W";

const TAGS: Record<Tag, { label: string; tone: string }> = {
  V: { label: "Vegetarian", tone: "bg-green-100 text-green-900" },
  VG: { label: "Vegan", tone: "bg-green-100 text-green-900" },
  GF: { label: "Gluten-Free", tone: "bg-amber-100 text-amber-900" },
  DF: { label: "Dairy-Free", tone: "bg-sky-100 text-sky-900" },
  N: { label: "Contains Nuts", tone: "bg-rose-100 text-rose-900" },
  E: { label: "Contains Eggs", tone: "bg-rose-100 text-rose-900" },
  S: { label: "Contains Soy", tone: "bg-rose-100 text-rose-900" },
  D: { label: "Contains Dairy", tone: "bg-rose-100 text-rose-900" },
  W: { label: "Contains Wheat", tone: "bg-rose-100 text-rose-900" },
};

type Item = {
  name: string;
  desc: string;
  price: string;
  tags: Tag[];
};

type Category = {
  id: string;
  title: string;
  blurb: string;
  items: Item[];
};

const MENU: Category[] = [
  {
    id: "viennoiserie",
    title: "Viennoiserie",
    blurb: "Laminated pastries folded by hand and baked through the morning.",
    items: [
      {
        name: "Signature Butter Croissant",
        desc: "Three-day fermented dough with 24 layers of European butter.",
        price: "$5.50",
        tags: ["V", "W", "D", "E"],
      },
      {
        name: "Pain au Chocolat",
        desc: "Two batons of 70% dark chocolate folded into croissant dough.",
        price: "$6.00",
        tags: ["V", "W", "D", "E", "S"],
      },
      {
        name: "Almond Croissant",
        desc: "Twice-baked with frangipane and toasted sliced almonds.",
        price: "$6.50",
        tags: ["V", "W", "D", "E", "N"],
      },
      {
        name: "Morning Bun",
        desc: "Cinnamon-sugar coiled croissant with orange zest and vanilla.",
        price: "$5.75",
        tags: ["V", "W", "D", "E"],
      },
      {
        name: "Kouign Amann",
        desc: "Caramelized Breton butter cake with a salted-sugar crust.",
        price: "$6.25",
        tags: ["V", "W", "D", "E"],
      },
      {
        name: "Ham & Gruyère Croissant",
        desc: "House-cured ham, aged Gruyère and Dijon béchamel.",
        price: "$8.50",
        tags: ["W", "D", "E"],
      },
    ],
  },
  {
    id: "pastries",
    title: "Pastries & Sweets",
    blurb: "Seasonal fruit galettes, tarts and cookies — made in small batches.",
    items: [
      {
        name: "Seasonal Fruit Galette",
        desc: "Rustic free-form tart with Colorado stone fruit and vanilla cream.",
        price: "$7.00",
        tags: ["V", "W", "D", "E"],
      },
      {
        name: "Lemon Tart",
        desc: "Sablé Breton base, Meyer lemon curd, torched Italian meringue.",
        price: "$7.50",
        tags: ["V", "W", "D", "E"],
      },
      {
        name: "Brown Butter Chocolate Chunk Cookie",
        desc: "Sea-salted, with dark chocolate chunks and crispy edges.",
        price: "$4.50",
        tags: ["V", "W", "D", "E", "S"],
      },
      {
        name: "Cardamom Pistachio Bun",
        desc: "Knotted brioche brushed with cardamom syrup, topped with pistachio.",
        price: "$6.00",
        tags: ["V", "W", "D", "E", "N"],
      },
      {
        name: "Flourless Chocolate Torte (GF)",
        desc: "Dense, fudgy single-origin chocolate cake. Naturally gluten-free.",
        price: "$6.50",
        tags: ["V", "GF", "D", "E"],
      },
    ],
  },
  {
    id: "breads",
    title: "Artisan Breads",
    blurb: "Naturally leavened with our wild Breckenridge starter. Available daily.",
    items: [
      {
        name: "Mountain Sourdough",
        desc: "72-hour cold-fermented loaf with a dark, blistered crust.",
        price: "$11.00",
        tags: ["VG", "DF", "W"],
      },
      {
        name: "Country Wheat",
        desc: "Stone-milled heritage wheat with a tender, open crumb.",
        price: "$12.00",
        tags: ["VG", "DF", "W"],
      },
      {
        name: "Seeded Rye",
        desc: "Caraway, fennel, sunflower and flax in a rich, dark rye.",
        price: "$13.00",
        tags: ["VG", "DF", "W"],
      },
      {
        name: "Brioche Loaf",
        desc: "Buttery, golden enriched dough — perfect for French toast.",
        price: "$14.00",
        tags: ["V", "W", "D", "E"],
      },
      {
        name: "Focaccia (half tray)",
        desc: "Olive oil, flaky salt and rosemary, baked till deeply golden.",
        price: "$9.00",
        tags: ["VG", "DF", "W"],
      },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches & Toasts",
    blurb: "Made to order on our bread, served until 1:30 pm.",
    items: [
      {
        name: "Egg & Gruyère Brioche",
        desc: "Soft scramble, aged Gruyère, herbs, on warm brioche.",
        price: "$10.50",
        tags: ["V", "W", "D", "E"],
      },
      {
        name: "Turkey & Brie Baguette",
        desc: "Roast turkey, brie, apple, arugula and honey mustard.",
        price: "$13.00",
        tags: ["W", "D"],
      },
      {
        name: "Smoked Salmon Tartine",
        desc: "Cream cheese, dill, capers and shaved red onion on rye.",
        price: "$14.50",
        tags: ["W", "D"],
      },
      {
        name: "Avocado Toast",
        desc: "Smashed avocado, lemon, chili crisp, radish on country wheat.",
        price: "$11.00",
        tags: ["VG", "DF", "W"],
      },
      {
        name: "Caprese Focaccia",
        desc: "Fresh mozzarella, heirloom tomato, basil, olive oil.",
        price: "$12.50",
        tags: ["V", "W", "D"],
      },
    ],
  },
  {
    id: "coffee",
    title: "Coffee & Espresso",
    blurb: "Single-origin espresso from a Colorado roaster. Oat & whole milk standard.",
    items: [
      { name: "Drip Coffee", desc: "Rotating single-origin pour-over batch brew.", price: "$3.75", tags: ["VG", "DF", "GF"] },
      { name: "Espresso", desc: "Double shot, balanced and chocolatey.", price: "$3.50", tags: ["VG", "DF", "GF"] },
      { name: "Americano", desc: "Double espresso lengthened with hot water.", price: "$4.00", tags: ["VG", "DF", "GF"] },
      { name: "Cappuccino", desc: "Equal parts espresso, steamed milk and microfoam.", price: "$4.75", tags: ["V", "GF", "D"] },
      { name: "Flat White", desc: "Double ristretto with silky steamed milk.", price: "$5.00", tags: ["V", "GF", "D"] },
      { name: "Latte", desc: "Double espresso with steamed milk. Oat available.", price: "$5.25", tags: ["V", "GF", "D"] },
      { name: "Mocha", desc: "Espresso, house ganache and steamed milk.", price: "$5.75", tags: ["V", "GF", "D", "S"] },
      { name: "Cortado", desc: "Equal parts espresso and warm milk.", price: "$4.50", tags: ["V", "GF", "D"] },
    ],
  },
  {
    id: "drinks",
    title: "Other Drinks",
    blurb: "Tea, chocolate, and a few local pours for the road.",
    items: [
      { name: "Hot Chocolate", desc: "70% dark chocolate ganache, steamed milk, whipped cream.", price: "$5.50", tags: ["V", "GF", "D"] },
      { name: "Matcha Latte", desc: "Ceremonial-grade matcha, lightly sweetened.", price: "$5.50", tags: ["V", "GF", "D"] },
      { name: "Chai Latte", desc: "House-spiced chai concentrate with steamed milk.", price: "$5.25", tags: ["V", "GF", "D"] },
      { name: "Loose-Leaf Tea", desc: "Earl Grey, English Breakfast, peppermint, or chamomile.", price: "$3.75", tags: ["VG", "GF", "DF"] },
      { name: "Sparkling Water", desc: "Topo Chico, chilled.", price: "$3.50", tags: ["VG", "GF", "DF"] },
      { name: "Fresh Orange Juice", desc: "Squeezed in-house every morning.", price: "$5.00", tags: ["VG", "GF", "DF"] },
    ],
  },
];

function MenuPage() {
  return (
    <div className="min-h-screen bg-flour font-sans text-charcoal">
      <nav className="sticky top-0 z-50 bg-flour/90 backdrop-blur-md flex items-center justify-between px-6 md:px-8 py-5 border-b border-charcoal/5">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-crust italic">
          Threefold
        </Link>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-medium">
          <Link to="/" hash="story" className="hover:text-crust transition-colors">Our Story</Link>
          <Link to="/menu" className="text-crust">Menu</Link>
          <Link to="/" hash="visit" className="hover:text-crust transition-colors">Location</Link>
        </div>
        <CartButton />
      </nav>

      {/* Header */}
      <header className="px-6 md:px-8 pt-16 pb-12 max-w-5xl mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.3em] text-crust font-semibold mb-6">
          The Full Menu
        </p>
        <h1 className="font-serif text-5xl md:text-7xl leading-[0.95] mb-6">
          Today's <span className="italic text-crust">Bake.</span>
        </h1>
        <p className="text-lg text-stone max-w-xl mx-auto leading-relaxed">
          Everything is baked fresh in small batches. Availability varies through the day —
          arrive early or pre-order for pickup.
        </p>
      </header>

      {/* Category nav */}
      <div className="sticky top-[68px] z-40 bg-flour/95 backdrop-blur-md border-y border-charcoal/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-3 flex gap-6 overflow-x-auto text-[11px] uppercase tracking-[0.18em] font-semibold text-stone">
          {MENU.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="whitespace-nowrap hover:text-crust transition-colors"
            >
              {c.title}
            </a>
          ))}
        </div>
      </div>

      {/* Categories */}
      <main className="px-6 md:px-8 py-16 max-w-5xl mx-auto space-y-20">
        {MENU.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-36">
            <div className="mb-10 pb-6 border-b border-charcoal/10">
              <h2 className="font-serif text-3xl md:text-4xl mb-2">{cat.title}</h2>
              <p className="text-stone text-sm md:text-base">{cat.blurb}</p>
            </div>
            <ul className="divide-y divide-charcoal/5">
              {cat.items.map((item) => (
                <MenuRow key={item.name} categoryId={cat.id} item={item} />
              ))}
            </ul>
          </section>
        ))}

        {/* Legend */}
        <section className="bg-card border border-charcoal/5 rounded-2xl p-8 md:p-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-crust font-bold mb-6">
            Dietary & Allergen Legend
          </p>
          <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-3 text-sm">
            {(Object.keys(TAGS) as Tag[]).map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${TAGS[t].tone}`}
                >
                  {t}
                </span>
                <span className="text-stone">{TAGS[t].label}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-stone italic mt-8 leading-relaxed">
            Our kitchen handles wheat, eggs, dairy, soy and tree nuts. We can't guarantee items are
            free of cross-contact. Please let our team know about any allergies before ordering.
          </p>
        </section>

        <CheckoutCTA />
      </main>

      <footer className="px-6 md:px-8 py-12 border-t border-charcoal/5 text-center text-[10px] uppercase tracking-widest text-stone/60">
        © 2026 Threefold Bakery · 100 N Main St #214, Breckenridge CO
      </footer>
    </div>
  );
}

function priceToCents(p: string): number {
  return Math.round(parseFloat(p.replace(/[^0-9.]/g, "")) * 100);
}

function MenuRow({ categoryId, item }: { categoryId: string; item: Item }) {
  const { add, openCart } = useCart();
  const id = `${categoryId}-${item.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const onAdd = () => {
    add({ id, name: item.name, price: priceToCents(item.price) });
    openCart();
  };
  return (
    <li className="py-6 grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 items-start">
      <div>
        <h3 className="font-serif text-xl mb-1.5">{item.name}</h3>
        <p className="text-stone text-sm leading-relaxed mb-3">{item.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <span
              key={t}
              title={TAGS[t].label}
              className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${TAGS[t].tone}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        <span className="font-medium text-crust text-lg tabular-nums whitespace-nowrap">
          {item.price}
        </span>
        <button
          onClick={onAdd}
          aria-label={`Add ${item.name} to order`}
          className="inline-flex items-center gap-1.5 border border-charcoal/15 hover:bg-charcoal hover:text-flour hover:border-charcoal transition-colors px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-semibold"
        >
          <span className="text-base leading-none -mt-0.5">+</span> Add
        </button>
      </div>
    </li>
  );
}

function CheckoutCTA() {
  const { count, openCart, subtotalCents } = useCart();
  if (count === 0) {
    return (
      <div className="text-center pt-8 text-stone text-sm">
        Tap <span className="font-semibold text-charcoal">+ Add</span> on any item to start a pickup order.
      </div>
    );
  }
  return (
    <div className="text-center pt-8">
      <button
        onClick={openCart}
        className="inline-block bg-charcoal text-flour px-8 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm"
      >
        Review Order · {count} item{count === 1 ? "" : "s"} · ${(subtotalCents / 100).toFixed(2)}
      </button>
    </div>
  );
}

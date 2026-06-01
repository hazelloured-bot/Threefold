import { createFileRoute, Link } from "@tanstack/react-router";
import heroPastries from "@/assets/hero-pastries.jpg";
import croissantImg from "@/assets/croissant.jpg";
import kouignImg from "@/assets/kouign.jpg";
import sourdoughImg from "@/assets/sourdough.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
    meta: [
      { title: "Threefold Bakery — Artisan Pastries & Sourdough in Breckenridge, CO" },
      {
        name: "description",
        content:
          "High-altitude sourdough, laminated pastries, and specialty coffee baked fresh daily in the heart of Breckenridge, Colorado.",
      },
      { property: "og:title", content: "Threefold Bakery — Breckenridge, Colorado" },
      {
        property: "og:description",
        content: "Artisan sourdough, croissants, kouign amann and specialty coffee. 4.7★ on Google.",
      },
      { property: "og:image", content: heroPastries },
    ],
  }),
  component: Index,
});

const MAPS_URL =
  "https://maps.app.goo.gl/aw1mMhDucaPMhttXA";
const ORDER_URL = "https://threefoldbreck.com";

function Index() {
  return (
    <div className="min-h-screen bg-flour font-sans text-charcoal">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-flour/90 backdrop-blur-md flex items-center justify-between px-6 md:px-8 py-5 border-b border-charcoal/5">
        <a href="#top" className="text-2xl font-serif font-bold tracking-tight text-crust italic">
          Threefold
        </a>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-medium">
          <Link to="/menu" className="hover:text-crust transition-colors">Menu</Link>
          <a href="#story" className="hover:text-crust transition-colors">Our Story</a>
          <a href="#visit" className="hover:text-crust transition-colors">Location</a>
        </div>
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-charcoal text-flour px-5 md:px-6 py-2.5 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm"
        >
          Order Online
        </a>
      </nav>

      {/* Hero */}
      <header id="top" className="relative px-6 md:px-8 pt-12 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="z-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-crust font-semibold mb-6">
              Breckenridge, Colorado · 9,603 ft
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-8">
              Baked in the <span className="text-crust italic">High Country.</span>
            </h1>
            <p className="text-lg text-stone max-w-md leading-relaxed mb-10">
              Artisan sourdough, laminated pastries, and specialty coffee served fresh daily
              in the heart of Breckenridge.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-charcoal text-flour px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm"
              >
                Order for Pickup
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-charcoal/15 px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-charcoal hover:text-flour transition-colors rounded-sm"
              >
                Get Directions
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 border border-charcoal/10 px-4 py-2 rounded-full text-sm font-medium">
                <span className="size-2 bg-green-600 rounded-full animate-pulse" />
                Open today · until 2 PM
              </div>
              <div className="flex items-center gap-2 border border-charcoal/10 px-4 py-2 rounded-full text-sm font-medium">
                ★ 4.7 · 119 Google reviews
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src={heroPastries}
              alt="Golden croissants and a latte on a marble cafe table at Threefold Bakery"
              className="w-full aspect-[4/5] object-cover rounded-2xl shadow-xl"
              loading="eager"
            />
            <div className="absolute -bottom-6 -left-6 bg-card p-6 shadow-2xl rounded-lg max-w-[260px] hidden md:block">
              <p className="text-sm font-serif italic mb-3 leading-relaxed">
                "The pastries and breads are DIVINE!!! We also got coffees, which were soooo good!!!"
              </p>
              <p className="text-[10px] uppercase tracking-wider text-stone font-semibold">
                — Molly Cassidy · Google Review
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Products */}
      <section id="menu" className="bg-stone/5 py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Morning Favorites</h2>
              <p className="text-stone uppercase text-xs tracking-widest font-bold">
                High altitude · slow fermentation
              </p>
            </div>
            <Link
              to="/menu"
              className="text-sm font-bold border-b-2 border-crust pb-1 self-start md:self-auto"
            >
              View Full Menu →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
            <ProductCard
              img={croissantImg}
              alt="Flaky butter croissant"
              name="Signature Croissant"
              desc="Three-day fermented butter pastry with 24 delicate layers."
              price="$5.50"
            />
            <ProductCard
              img={kouignImg}
              alt="Kouign Amann pastry"
              name="Kouign Amann"
              desc="The salted caramel queen of Brittany. Crunchy, buttery, sweet."
              price="$6.25"
            />
            <ProductCard
              img={sourdoughImg}
              alt="Artisan sourdough loaf"
              name="Artisan Sourdough"
              desc="Naturally leavened with our wild Breckenridge starter."
              price="$11.00"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-24 px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-crust font-semibold mb-6">
            Our Story
          </p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
            A modern bakery, rooted in the <span className="italic text-crust">mountains.</span>
          </h2>
          <p className="text-lg text-stone leading-relaxed">
            Tucked inside Towne Square Mall on Main Street, Threefold is where Breckenridge starts
            its mornings. We mill, mix, and fold by hand — pulling pastries from the oven all day
            long. Come in for a flat white and a kouign amann, leave with a loaf for the table.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-charcoal text-flour py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <span className="text-3xl font-serif">★ 4.7</span>
            <span className="text-xs uppercase tracking-[0.2em] text-flour/60">
              119 Google Reviews
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <Review
              quote="I would give this place 10 stars if I could. All of the pastries and bread we had here were incredible — a must go place if you are in Breckenridge!"
              name="Nick Stratchko"
              meta="Local Guide · 21 reviews"
            />
            <Review
              quote="If you appreciate great service and even better bread, put this place on your list. The team clearly takes pride in their sandwiches and baking."
              name="Leisha"
              meta="Local Guide · 37 reviews"
            />
            <Review
              quote="This is the best bakery I have ever been to! The service is excellent, the people are friendly, and the pastries & breads are DIVINE!!!"
              name="Molly Cassidy"
              meta="8 reviews"
            />
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="py-24 px-6 md:px-8 bg-flour">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-crust font-semibold mb-6">
              Visit Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl mb-10 leading-tight">
              Stop by Main Street.
            </h2>
            <div className="space-y-6 text-base">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone font-bold mb-2">
                  Address
                </p>
                <p className="font-medium leading-relaxed">
                  100 N Main St #214<br />
                  Breckenridge, CO 80424<br />
                  <span className="text-stone text-sm">Located in Towne Square Mall</span>
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone font-bold mb-2">
                  Contact
                </p>
                <a href="tel:+19704236446" className="block font-medium hover:text-crust transition-colors">
                  +1 970-423-6446
                </a>
                <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className="block font-medium hover:text-crust transition-colors">
                  threefoldbreck.com
                </a>
              </div>
              <div className="flex gap-3 pt-4">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-charcoal text-flour px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm"
                >
                  Open in Maps
                </a>
                <a
                  href={ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-charcoal/15 px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-charcoal hover:text-flour transition-colors rounded-sm"
                >
                  Order Online
                </a>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-8 md:p-10 shadow-sm border border-charcoal/5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-crust font-bold mb-6">
              Hours
            </p>
            <ul className="divide-y divide-charcoal/5">
              {[
                ["Monday", "7:00 am – 2:00 pm"],
                ["Tuesday", "7:00 am – 2:00 pm"],
                ["Wednesday", "7:00 am – 2:00 pm"],
                ["Thursday", "7:00 am – 2:00 pm"],
                ["Friday", "7:00 am – 2:00 pm"],
                ["Saturday", "8:00 am – 2:00 pm"],
                ["Sunday", "8:00 am – 2:00 pm"],
              ].map(([day, hrs]) => (
                <li key={day} className="flex justify-between py-3 text-sm">
                  <span className="font-medium">{day}</span>
                  <span className="text-stone">{hrs}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-stone italic mt-6">
              Pastries baked fresh daily. Arrive early for the best selection.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-8 py-16 border-t border-charcoal/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <h3 className="font-serif text-2xl mb-4 italic text-crust">Threefold Bakery</h3>
            <p className="text-stone text-sm leading-relaxed">
              A modern baking touch in the mountains. Come for the pastries, stay for the community.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 text-sm">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4">Visit</h4>
              <p className="text-stone leading-relaxed">
                100 N Main St #214<br />
                Breckenridge, CO<br />
                970-423-6446
              </p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4">Daily</h4>
              <p className="text-stone leading-relaxed">
                7 am – 2 pm<br />
                <span className="text-crust italic">Fresh out of the oven</span>
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-charcoal/5 flex justify-between text-[10px] uppercase tracking-widest text-stone/60">
          <span>© 2026 Threefold Bakery</span>
          <span>Made for the Mountains</span>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({
  img,
  alt,
  name,
  desc,
  price,
}: {
  img: string;
  alt: string;
  name: string;
  desc: string;
  price: string;
}) {
  return (
    <div className="group cursor-pointer">
      <div className="w-full aspect-square rounded-xl mb-6 overflow-hidden bg-card shadow-sm">
        <img
          src={img}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
        />
      </div>
      <div className="flex justify-between items-baseline mb-2">
        <h3 className="font-serif text-xl">{name}</h3>
        <span className="font-medium text-crust">{price}</span>
      </div>
      <p className="text-stone text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function Review({ quote, name, meta }: { quote: string; name: string; meta: string }) {
  return (
    <figure>
      <p className="text-crust mb-4 text-sm tracking-widest">★★★★★</p>
      <blockquote className="font-serif text-lg italic leading-relaxed mb-6 text-flour/90">
        "{quote}"
      </blockquote>
      <figcaption>
        <p className="text-sm font-semibold">{name}</p>
        <p className="text-xs text-flour/50 uppercase tracking-wider mt-1">{meta}</p>
      </figcaption>
    </figure>
  );
}

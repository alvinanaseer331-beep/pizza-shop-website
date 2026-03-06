import Image from "next/image";
import HeroCarousel from "./components/HeroCarousel";

const PIZZA_IMAGES = [
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
  "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
];

const BURGER_IMAGES = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80",
  "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&q=80",
];

const DRINK_IMAGES = [
  "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
  "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80",
  "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80",
];

const DEALS: { title: string; subtitle: string }[] = [
  { title: "Mega Combo", subtitle: "Pizza + Burger + Drink" },
  { title: "Family Feast", subtitle: "Pizza + Burger + Drink" },
  { title: "Value Pack", subtitle: "Pizza + Burger + Drink" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero carousel */}
      <HeroCarousel />

      {/* Pizzas */}
      <section
        id="pizzas"
        className="border-b border-[var(--nude-dark)] bg-[var(--cream)] px-6 py-16 dark:border-[var(--maroon-dark)] dark:bg-[var(--maroon-dark)]"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
            Pizzas
          </h2>
          <p className="mb-10 max-w-2xl text-[var(--foreground)]/80">
            Browse our selection of handcrafted pizzas.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {PIZZA_IMAGES.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md"
              >
                <Image
                  src={src}
                  alt={`Pizza ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Burgers */}
      <section
        id="burgers"
        className="border-b border-[var(--nude-dark)] bg-white px-6 py-16 dark:border-[var(--maroon-dark)] dark:bg-[var(--background)]"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
            Burgers
          </h2>
          <p className="mb-10 max-w-2xl text-[var(--foreground)]/80">
            Juicy burgers made with quality ingredients.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {BURGER_IMAGES.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md"
              >
                <Image
                  src={src}
                  alt={`Burger ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drinks */}
      <section
        id="drinks"
        className="border-b border-[var(--nude-dark)] bg-[var(--cream)] px-6 py-16 dark:border-[var(--maroon-dark)] dark:bg-[var(--maroon-dark)]"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
            Drinks
          </h2>
          <p className="mb-10 max-w-2xl text-[var(--foreground)]/80">
            Refreshing drinks to pair with your order.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {DRINK_IMAGES.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md"
              >
                <Image
                  src={src}
                  alt={`Drink ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals */}
      <section
        id="deals"
        className="bg-white px-6 py-16 dark:bg-[var(--background)]"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
            Combo Deals
          </h2>
          <p className="mb-10 max-w-2xl text-[var(--foreground)]/80">
            Save more with our pizza, burger & drink combos.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {DEALS.map((deal, dealIndex) => (
              <article
                key={deal.title}
                className="group relative overflow-hidden rounded-xl shadow-lg ring-1 ring-[var(--nude-dark)]/50 dark:ring-[var(--maroon-dark)]/50"
              >
                {/* Combo image: pizza + burger + drink in one card */}
                <div className="relative flex aspect-[4/3] w-full">
                  <div className="relative h-full min-w-0 flex-1 border-r-2 border-white/80">
                    <Image
                      src={PIZZA_IMAGES[dealIndex % PIZZA_IMAGES.length]}
                      alt="Pizza"
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 33vw, 11vw"
                    />
                  </div>
                  <div className="relative h-full min-w-0 flex-1 border-r-2 border-white/80">
                    <Image
                      src={BURGER_IMAGES[dealIndex % BURGER_IMAGES.length]}
                      alt="Burger"
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 33vw, 11vw"
                    />
                  </div>
                  <div className="relative h-full min-w-0 flex-1">
                    <Image
                      src={DRINK_IMAGES[dealIndex % DRINK_IMAGES.length]}
                      alt="Drink"
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 33vw, 11vw"
                    />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--maroon-dark)]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
                  <span className="mb-1 inline-block rounded bg-[var(--nude)]/95 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-[var(--maroon)]">
                    Combo
                  </span>
                  <h3 className="text-lg font-semibold text-white drop-shadow-md">
                    {deal.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-white/95 drop-shadow">
                    {deal.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

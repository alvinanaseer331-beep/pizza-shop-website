"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=85",
    alt: "Fresh pizza",
  },
  {
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=85",
    alt: "Juicy burger",
  },
  {
    src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=1920&q=85",
    alt: "Refreshing drinks",
  },
];

const AUTOPLAY_MS = 5000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_IMAGES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden">
      {HERO_IMAGES.map((img, i) => (
        <div
          key={img.src}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === index ? 1 : 0 }}
          aria-hidden={i !== index}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-[var(--maroon-dark)]/50" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl">
          Fresh taste, every time
        </h1>
        <p className="mt-4 max-w-lg text-lg text-white/95 drop-shadow sm:text-xl">
          Pizzas, burgers & drinks made with care. Order now and enjoy.
        </p>
      </div>
      {/* Dot indicators */}
      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2"
        role="tablist"
        aria-label="Hero carousel slides"
      >
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index
                ? "w-8 bg-white"
                : "w-2 bg-white/60 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

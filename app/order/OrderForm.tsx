"use client";

import { useState } from "react";

type Category = "pizza" | "burger" | "drinks";

const CATEGORY_OPTIONS: { value: Category; label: string }[] = [
  { value: "pizza", label: "Pizza" },
  { value: "burger", label: "Burger" },
  { value: "drinks", label: "Drinks" },
];

const FLAVORS: Record<Category, string[]> = {
  pizza: ["Margherita", "Pepperoni", "BBQ Chicken", "Veggie Supreme", "Four Cheese", "Hawaiian"],
  burger: ["Classic Cheese", "BBQ", "Veggie", "Double Patty", "Spicy"],
  drinks: ["Cola", "Lemonade", "Iced Tea", "Milkshake", "Water"],
};

const TOPPINGS: Record<"pizza" | "burger", string[]> = {
  pizza: ["Extra Cheese", "Mushrooms", "Olives", "Onions", "Jalapeños", "Bell Peppers", "Pineapple"],
  burger: ["Cheese", "Bacon", "Egg", "Avocado", "Grilled Onions"],
};

const SIZE_LABELS = ["Small", "Medium", "Large"];

const inputBase =
  "w-full rounded-lg border border-[var(--nude-dark)] bg-white px-4 py-2.5 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50 focus:border-[var(--maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--maroon)]/20 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20 dark:placeholder:text-white/50 dark:focus:border-[var(--nude)] dark:focus:ring-[var(--nude)]/20";

type OrderFormProps = {
  isBooking?: boolean;
  submitLabel?: string;
};

export default function OrderForm({ isBooking = false, submitLabel = "Place order" }: OrderFormProps) {
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<Category>("pizza");
  const [flavor, setFlavor] = useState("");
  const [sizeIndex, setSizeIndex] = useState(1);
  const [toppings, setToppings] = useState<string[]>([]);
  const [instantDelivery, setInstantDelivery] = useState(false);
  const [bookingDate, setBookingDate] = useState("");

  const flavors = FLAVORS[category];
  const showToppings = category === "pizza" || category === "burger";
  const toppingOptions = showToppings ? TOPPINGS[category] : [];

  const toggleTopping = (name: string) => {
    setToppings((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isBooking) {
      alert("Booking submitted! (Demo – no backend)");
    } else {
      alert("Order submitted! (Demo – no backend)");
    }
  };

  const handleCategoryChange = (c: Category) => {
    setCategory(c);
    setFlavor("");
    setToppings([]);
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* 1. Address */}
      <fieldset className="space-y-2">
        <label htmlFor="order-address" className="block text-sm font-medium text-[var(--foreground)]">
          Address
        </label>
        <input
          id="order-address"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Street, city, postal code"
          required
          className={inputBase}
        />
      </fieldset>

      {/* Booking date (future booking only) */}
      {isBooking && (
        <fieldset className="space-y-2">
          <label htmlFor="order-booking-date" className="block text-sm font-medium text-[var(--foreground)]">
            Schedule for date
          </label>
          <input
            id="order-booking-date"
            type="date"
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            min={today}
            required={isBooking}
            className={inputBase}
          />
        </fieldset>
      )}

      {/* 2. Category + Flavor */}
      <fieldset className="space-y-4">
        <label htmlFor="order-category" className="block text-sm font-medium text-[var(--foreground)]">
          Item category
        </label>
        <select
          id="order-category"
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value as Category)}
          className={inputBase}
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <div>
          <span className="block text-sm font-medium text-[var(--foreground)] mb-2">
            Flavor
          </span>
          <div className="flex flex-wrap gap-3">
            {flavors.map((f) => (
              <label
                key={f}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--nude-dark)] bg-white px-4 py-2.5 transition-colors has-[:checked]:border-[var(--maroon)] has-[:checked]:ring-2 has-[:checked]:ring-[var(--maroon)]/20 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20 dark:has-[:checked]:border-[var(--nude)] dark:has-[:checked]:ring-[var(--nude)]/20"
              >
                <input
                  type="radio"
                  name="flavor"
                  value={f}
                  checked={flavor === f}
                  onChange={() => setFlavor(f)}
                  required
                  className="h-4 w-4 border-[var(--nude-dark)] text-[var(--maroon)] focus:ring-[var(--maroon)] dark:border-[var(--nude)] dark:text-[var(--nude)]"
                />
                <span className="text-sm font-medium text-[var(--foreground)]">{f}</span>
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      {/* 3. Size slider */}
      <fieldset className="space-y-3">
        <label className="block text-sm font-medium text-[var(--foreground)]">
          Size
        </label>
        <div className="px-1">
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={sizeIndex}
            onChange={(e) => setSizeIndex(Number(e.target.value))}
            className="h-2 w-full appearance-none rounded-full bg-[var(--nude-dark)]/50 accent-[var(--maroon)] dark:accent-[var(--nude)]"
          />
          <div className="mt-2 flex justify-between text-sm text-[var(--foreground)]/70">
            {SIZE_LABELS.map((label, i) => (
              <span
                key={label}
                className={sizeIndex === i ? "font-semibold text-[var(--maroon)] dark:text-[var(--nude)]" : ""}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </fieldset>

      {/* 4. Toppings (pizza & burger only) */}
      {showToppings && (
        <fieldset className="space-y-3">
          <span className="block text-sm font-medium text-[var(--foreground)]">
            Toppings
          </span>
          <div className="flex flex-wrap gap-2">
            {toppingOptions.map((t) => (
              <label
                key={t}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--nude-dark)] bg-white px-3 py-2 transition-colors has-[:checked]:border-[var(--maroon)] has-[:checked]:bg-[var(--maroon)]/10 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20 dark:has-[:checked]:border-[var(--nude)] dark:has-[:checked]:bg-[var(--nude)]/10"
              >
                <input
                  type="checkbox"
                  checked={toppings.includes(t)}
                  onChange={() => toggleTopping(t)}
                  className="h-4 w-4 rounded border-[var(--nude-dark)] text-[var(--maroon)] focus:ring-[var(--maroon)] dark:border-[var(--nude)] dark:text-[var(--nude)]"
                />
                <span className="text-sm text-[var(--foreground)]">{t}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* 5. Delivery option toggle */}
      <fieldset className="space-y-3">
        <span className="block text-sm font-medium text-[var(--foreground)]">
          Delivery
        </span>
        <div className="flex items-center gap-4 rounded-xl border border-[var(--nude-dark)] bg-white p-4 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]/80">
          <span
            className={`text-sm font-medium ${!instantDelivery ? "text-[var(--maroon)] dark:text-[var(--nude)]" : "text-[var(--foreground)]/60 dark:text-white/60"}`}
          >
            Regular delivery
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={instantDelivery}
            aria-label="Toggle instant delivery"
            onClick={() => setInstantDelivery((v) => !v)}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--maroon)] focus:ring-offset-2 dark:focus:ring-[var(--nude)] dark:focus:ring-offset-[var(--maroon-dark)] ${instantDelivery ? "bg-[var(--maroon)] dark:bg-[var(--nude)]" : "bg-[var(--nude-dark)] dark:bg-[var(--maroon)]/50"}`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${instantDelivery ? "left-6 translate-x-0" : "left-1"}`}
            />
          </button>
          <span
            className={`text-sm font-medium ${instantDelivery ? "text-[var(--maroon)] dark:text-[var(--nude)]" : "text-[var(--foreground)]/60 dark:text-white/60"}`}
          >
            Instant delivery
          </span>
        </div>
      </fieldset>

      <button
        type="submit"
        className="w-full rounded-lg bg-[var(--maroon)] py-3 text-sm font-semibold text-[var(--nude)] transition-colors hover:bg-[var(--maroon-dark)] dark:bg-[var(--nude)] dark:text-[var(--maroon)] dark:hover:bg-[var(--nude-dark)]"
      >
        {submitLabel}
      </button>
    </form>
  );
}

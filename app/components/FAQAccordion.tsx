"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    id: "q1",
    question: "How much time it takes to deliver?",
    answer:
      "We typically deliver within 30–45 minutes for orders within 5 km. For areas farther away, delivery may take 45–60 minutes. You'll get an estimated time when you place your order.",
  },
  {
    id: "q2",
    question: "What are the different pizza flavors available?",
    answer:
      "We offer Margherita, Pepperoni, BBQ Chicken, Veggie Supreme, Four Cheese, Hawaiian, Spicy Jalapeño, and Mushroom & Olive. Seasonal and limited-time flavors are also available—check our menu for the latest.",
  },
  {
    id: "q3",
    question: "What is the opening and closing time?",
    answer:
      "We are open Monday–Thursday 11:00 AM–10:00 PM, Friday–Saturday 11:00 AM–11:00 PM, and Sunday 12:00 PM–9:00 PM. Hours may vary on holidays.",
  },
  {
    id: "q4",
    question: "What is the helpline number?",
    answer:
      "You can reach us at 1-800-PIZZA-SHOP (1-800-749-927-7467) for orders and support. We're available during opening hours. For online orders, you can also use the contact form on our website.",
  },
];

export default function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-[var(--nude-dark)] bg-white px-6 py-12 dark:border-[var(--maroon-dark)] dark:bg-[var(--background)]"
      aria-label="Frequently asked questions"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
          Frequently Asked Questions
        </h2>
        <ul className="space-y-2">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <li
                key={item.id}
                className="overflow-hidden rounded-lg border border-[var(--nude-dark)] dark:border-[var(--maroon-dark)]"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between gap-4 bg-[var(--cream)] px-5 py-4 text-left font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--nude)]/50 dark:bg-[var(--maroon-dark)] dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)]/80"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-question-${item.id}`}
                >
                  <span>{item.question}</span>
                  <span
                    className="shrink-0 text-[var(--maroon)] transition-transform duration-200 dark:text-[var(--nude)]"
                    aria-hidden
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={isOpen ? "rotate-180" : ""}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  className={
                    isOpen
                      ? "grid-rows-[1fr] grid transition-[grid-template-rows] duration-200"
                      : "grid-rows-[0fr] grid transition-[grid-template-rows] duration-200"
                  }
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[var(--nude-dark)] bg-white px-5 py-4 text-[var(--foreground)]/90 dark:border-[var(--maroon)]/30 dark:bg-[var(--maroon-dark)] dark:text-white/90">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type OrderStatus = "cooking" | "on_the_way" | "delivered";
type OrderType = "pizza" | "burger" | "drink" | "combo" | "mixed";

const STATUS_LABELS: Record<OrderStatus, string> = {
  cooking: "Cooking",
  on_the_way: "On the way",
  delivered: "Delivered",
};

// Progress steps (order pipeline) — "Order placed" is always done
const PROGRESS_STEPS: { label: string }[] = [
  { label: "Order placed" },
  { label: "Cooking" },
  { label: "On the way" },
  { label: "Delivered" },
];

function getProgressStepIndex(status: OrderStatus): number {
  switch (status) {
    case "cooking":
      return 1;
    case "on_the_way":
      return 2;
    case "delivered":
      return 3;
    default:
      return 0;
  }
}

const STATUS_STYLES: Record<OrderStatus, string> = {
  cooking:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  on_the_way:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
  delivered:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
};

const ORDER_TYPE_LABELS: Record<OrderType, string> = {
  pizza: "Pizza",
  burger: "Burger",
  drink: "Drink",
  combo: "Combo",
  mixed: "Mixed",
};

const TYPE_TABS: (OrderType | "all")[] = ["all", "pizza", "burger", "drink", "combo", "mixed"];
const STATUS_TABS: (OrderStatus | "all")[] = ["all", "cooking", "on_the_way", "delivered"];

type Order = {
  id: string;
  items: string;
  date: string;
  status: OrderStatus;
  type: OrderType;
};

const MOCK_ORDERS: Order[] = [
  {
    id: "ORD-2847",
    items: "2x Margherita Pizza, 1x Cola",
    date: "Feb 17, 2025",
    status: "cooking",
    type: "mixed",
  },
  {
    id: "ORD-2846",
    items: "1x Cheese Burger, 1x Fries, 2x Lemonade",
    date: "Feb 17, 2025",
    status: "on_the_way",
    type: "burger",
  },
  {
    id: "ORD-2845",
    items: "1x Mega Combo (Pizza + Burger + Drink)",
    date: "Feb 16, 2025",
    status: "delivered",
    type: "combo",
  },
  {
    id: "ORD-2844",
    items: "3x Pepperoni Pizza, 2x Iced Tea",
    date: "Feb 16, 2025",
    status: "delivered",
    type: "pizza",
  },
  {
    id: "ORD-2843",
    items: "1x BBQ Burger, 1x Pizza Slice, 1x Milkshake",
    date: "Feb 15, 2025",
    status: "on_the_way",
    type: "mixed",
  },
  {
    id: "ORD-2842",
    items: "2x Veggie Burger, 1x Family Feast Combo",
    date: "Feb 15, 2025",
    status: "cooking",
    type: "mixed",
  },
];

const tabBase =
  "rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap";
const tabInactive =
  "text-[var(--maroon)] hover:bg-[var(--nude)]/60 dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)]/60";
const tabActive =
  "bg-[var(--maroon)] text-[var(--nude)] dark:bg-[var(--nude)] dark:text-[var(--maroon)]";

const MOCK_LOAD_DELAY_MS = 3000;

export default function OrdersPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [typeTab, setTypeTab] = useState<OrderType | "all">("all");
  const [statusTab, setStatusTab] = useState<OrderStatus | "all">("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), MOCK_LOAD_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const filteredOrders = useMemo(() => {
    return MOCK_ORDERS.filter((order) => {
      const matchType = typeTab === "all" || order.type === typeTab;
      const matchStatus = statusTab === "all" || order.status === statusTab;
      return matchType && matchStatus;
    });
  }, [typeTab, statusTab]);

  const currentStepIndex = selectedOrder ? getProgressStepIndex(selectedOrder.status) : 0;

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--cream)] dark:bg-[var(--maroon-dark)]">
        <div className="flex flex-col items-center gap-4" role="status" aria-live="polite" aria-label="Loading orders">
          <div
            className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--nude-dark)] border-t-[var(--maroon)] dark:border-[var(--maroon)] dark:border-t-[var(--nude)]"
            aria-hidden
          />
          <p className="text-sm font-medium text-[var(--maroon)] dark:text-[var(--nude)]">
            Loading orders…
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--cream)] dark:bg-[var(--maroon-dark)]">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--maroon)] hover:underline dark:text-[var(--nude)]"
          >
            ← Back to home
          </Link>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
            Order tracking
          </h1>
          <p className="mt-1 text-[var(--foreground)]/80">
            View status of your orders. Filter by type or status.
          </p>
        </div>

        {/* Tabs: Type of order */}
        <div className="mb-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--maroon)]/80 dark:text-[var(--nude)]/80">
            Type of order
          </p>
          <div
            className="flex flex-wrap gap-2 rounded-xl border border-[var(--nude-dark)] bg-white p-2 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]/80"
            role="tablist"
            aria-label="Filter by order type"
          >
            {TYPE_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={typeTab === tab}
                onClick={() => setTypeTab(tab)}
                className={`${tabBase} ${typeTab === tab ? tabActive : tabInactive}`}
              >
                {tab === "all" ? "All" : ORDER_TYPE_LABELS[tab as OrderType]}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs: Status of order */}
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--maroon)]/80 dark:text-[var(--nude)]/80">
            Status of order
          </p>
          <div
            className="flex flex-wrap gap-2 rounded-xl border border-[var(--nude-dark)] bg-white p-2 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]/80"
            role="tablist"
            aria-label="Filter by order status"
          >
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={statusTab === tab}
                onClick={() => setStatusTab(tab)}
                className={`${tabBase} ${statusTab === tab ? tabActive : tabInactive}`}
              >
                {tab === "all" ? "All" : STATUS_LABELS[tab as OrderStatus]}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--nude-dark)] bg-white shadow-sm dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]/80">
          <table className="w-full min-w-[500px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--nude-dark)] bg-[var(--cream)] dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]">
                <th className="px-4 py-3 text-sm font-semibold text-[var(--maroon)] dark:text-[var(--nude)]">
                  Order ID
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-[var(--maroon)] dark:text-[var(--nude)]">
                  Type
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-[var(--maroon)] dark:text-[var(--nude)]">
                  Items
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-[var(--maroon)] dark:text-[var(--nude)]">
                  Date
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-[var(--maroon)] dark:text-[var(--nude)]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-[var(--foreground)]/70 dark:text-white/70"
                  >
                    No orders match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedOrder(order)}
                    onKeyDown={(e) => e.key === "Enter" && setSelectedOrder(order)}
                    className="cursor-pointer border-b border-[var(--nude-dark)]/50 last:border-b-0 transition-colors hover:bg-[var(--nude)]/30 dark:border-[var(--maroon)]/30 dark:hover:bg-[var(--maroon)]/30"
                  >
                    <td className="px-4 py-3 font-medium text-[var(--foreground)] dark:text-white">
                      {order.id}
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--foreground)]/80 dark:text-white/90">
                      {ORDER_TYPE_LABELS[order.type]}
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--foreground)]/80 dark:text-white/90">
                      {order.items}
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--foreground)]/70 dark:text-white/80">
                      {order.date}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                      >
                        {STATUS_LABELS[order.status]}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Order details modal */}
        {selectedOrder && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50"
              aria-hidden
              onClick={() => setSelectedOrder(null)}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-modal-title"
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--nude-dark)] bg-[var(--cream)] p-6 shadow-xl dark:border-[var(--maroon-dark)] dark:bg-[var(--maroon-dark)]"
            >
              <div className="mb-6 flex items-start justify-between">
                <h2
                  id="order-modal-title"
                  className="text-xl font-semibold text-[var(--maroon)] dark:text-[var(--nude)]"
                >
                  Order {selectedOrder.id}
                </h2>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-md p-1 text-[var(--maroon)] transition-colors hover:bg-[var(--nude)] dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)]"
                  aria-label="Close"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <dl className="mb-6 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--foreground)]/70">Type</dt>
                  <dd className="font-medium text-[var(--foreground)]">{ORDER_TYPE_LABELS[selectedOrder.type]}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--foreground)]/70">Date</dt>
                  <dd className="font-medium text-[var(--foreground)]">{selectedOrder.date}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-[var(--foreground)]/70">Items</dt>
                  <dd className="font-medium text-[var(--foreground)]">{selectedOrder.items}</dd>
                </div>
              </dl>

              <div className="mb-2 text-sm font-medium text-[var(--maroon)] dark:text-[var(--nude)]">
                Order progress
              </div>
              <div className="relative">
                {/* Progress bar track */}
                <div className="absolute left-0 right-0 top-4 h-1 rounded-full bg-[var(--nude-dark)]/50 dark:bg-[var(--maroon)]/30" />
                {/* Progress bar fill */}
                <div
                  className="absolute left-0 top-4 h-1 rounded-full bg-[var(--maroon)] transition-all duration-500 dark:bg-[var(--nude)]"
                  style={{
                    width: `${(currentStepIndex / (PROGRESS_STEPS.length - 1)) * 100}%`,
                  }}
                />
                {/* Step labels and dots */}
                <ul className="relative flex justify-between" aria-label="Order status steps">
                  {PROGRESS_STEPS.map((step, i) => {
                    const isCompleted = i <= currentStepIndex;
                    const isCurrent = i === currentStepIndex;
                    return (
                      <li
                        key={step.label}
                        className="flex flex-col items-center"
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors ${
                            isCompleted
                              ? "border-[var(--maroon)] bg-[var(--maroon)] text-[var(--nude)] dark:border-[var(--nude)] dark:bg-[var(--nude)] dark:text-[var(--maroon)]"
                              : "border-[var(--nude-dark)] bg-[var(--cream)] text-[var(--foreground)]/50 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)] dark:text-white/50"
                          }`}
                        >
                          {isCompleted ? "✓" : i + 1}
                        </span>
                        <span
                          className={`mt-2 text-xs font-medium ${
                            isCurrent
                              ? "text-[var(--maroon)] dark:text-[var(--nude)]"
                              : "text-[var(--foreground)]/70 dark:text-white/70"
                          }`}
                        >
                          {step.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="mt-6 text-center text-sm text-[var(--foreground)]/70 dark:text-white/70">
                Current status: <strong>{STATUS_LABELS[selectedOrder.status]}</strong>
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

import Link from "next/link";
import OrderForm from "./OrderForm";

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)] dark:bg-[var(--maroon-dark)]">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--maroon)] hover:underline dark:text-[var(--nude)]"
          >
            ← Back to home
          </Link>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
            Place an order
          </h1>
          <p className="mt-1 text-[var(--foreground)]/80">
            Choose your items, size, and delivery option.
          </p>
        </div>
        <OrderForm submitLabel="Place order" />
      </div>
    </main>
  );
}

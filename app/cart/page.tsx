import Link from "next/link";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)] dark:bg-[var(--maroon-dark)]">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--maroon)] hover:underline dark:text-[var(--nude)]"
          >
            ← Back to home
          </Link>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
            Cart
          </h1>
          <p className="mt-1 text-[var(--foreground)]/80">
            Items waiting for checkout (mock – no backend).
          </p>
        </div>
        <div className="rounded-xl border border-[var(--nude-dark)] bg-white p-8 text-center dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]/80">
          <p className="text-[var(--foreground)]/80">
            Your cart is ready for checkout. Connect a backend to show real items.
          </p>
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
import OrderForm from "../OrderForm";

export default function BookingPage() {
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
            Future booking
          </h1>
          <p className="mt-1 text-[var(--foreground)]/80">
            Schedule your order for a future date. Pick a date and fill in the order details.
          </p>
        </div>
        <OrderForm isBooking submitLabel="Schedule order" />
      </div>
    </main>
  );
}

import Link from "next/link";
import AuthModal from "./AuthModal";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import UserAvatar from "./UserAvatar";

const navLinks = [
  { href: "/pizzas", label: "Pizzas" },
  { href: "/burgers", label: "Burgers" },
  { href: "/drinks", label: "Drinks" },
  { href: "/deals", label: "Deals" },
];

// Mock cart (no backend yet)
const MOCK_CART_ITEMS = 3;
const MOCK_CART = [
  { name: "Margherita Pizza", qty: 1 },
  { name: "Cheese Burger", qty: 1 },
  { name: "Cola", qty: 2 },
];

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-[var(--nude-dark)] bg-[var(--cream)] px-6 py-4 dark:border-[var(--maroon-dark)] dark:bg-[var(--maroon-dark)]">
      <Link href="/" className="flex items-center gap-3">
        <Logo className="h-10 w-10 shrink-0" />
        <span className="text-xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
          Pizza Shop
        </span>
      </Link>

      <div className="hidden min-w-0 flex-1 px-4 md:block lg:px-6">
        <SearchBar />
      </div>

      <nav className="flex items-center gap-1" aria-label="Main">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="rounded-md px-4 py-2 text-sm font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--nude)] hover:text-[var(--maroon-dark)] dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)] dark:hover:text-[var(--nude)]"
          >
            {label}
          </Link>
        ))}
        <Link
          href="/order"
          className="rounded-md px-4 py-2 text-sm font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--nude)] hover:text-[var(--maroon-dark)] dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)] dark:hover:text-[var(--nude)]"
        >
          Order
        </Link>
        <Link
          href="/order/booking"
          className="rounded-md px-4 py-2 text-sm font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--nude)] hover:text-[var(--maroon-dark)] dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)] dark:hover:text-[var(--nude)]"
        >
          Future booking
        </Link>
        <Link
          href="/orders"
          className="rounded-md px-4 py-2 text-sm font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--nude)] hover:text-[var(--maroon-dark)] dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)] dark:hover:text-[var(--nude)]"
        >
          Track Order
        </Link>
      </nav>

      <div className="flex items-center gap-3">
        <div className="group relative">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-lg border border-[var(--maroon)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--maroon)] hover:text-[var(--nude)] dark:border-[var(--nude)] dark:text-[var(--nude)] dark:hover:bg-[var(--nude)] dark:hover:text-[var(--maroon)]"
            aria-label={`Open cart, ${MOCK_CART_ITEMS} items`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Cart
            {MOCK_CART_ITEMS > 0 && (
              <span
                className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--maroon)] px-1.5 text-xs font-semibold text-[var(--nude)] dark:bg-[var(--nude)] dark:text-[var(--maroon)]"
                aria-hidden
              >
                {MOCK_CART_ITEMS}
              </span>
            )}
          </Link>
          {/* Cart tooltip popover on hover */}
          <div
            className="absolute right-0 top-full z-50 pt-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"
            role="tooltip"
            aria-hidden
          >
            <div className="min-w-[220px] rounded-lg border border-[var(--nude-dark)] bg-white py-2 shadow-lg dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]">
              <p className="border-b border-[var(--nude-dark)]/50 px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-[var(--maroon)] dark:border-[var(--maroon)]/30 dark:text-[var(--nude)]">
                In your cart
              </p>
              <ul className="max-h-48 overflow-y-auto px-3 py-2">
                {MOCK_CART.map((item, i) => (
                  <li
                    key={`${item.name}-${i}`}
                    className="flex justify-between gap-4 py-1.5 text-sm text-[var(--foreground)] dark:text-white/90"
                  >
                    <span className="truncate">{item.name}</span>
                    <span className="shrink-0 font-medium text-[var(--maroon)] dark:text-[var(--nude)]">
                      ×{item.qty}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/cart"
                className="mx-3 mb-2 mt-1 block rounded-md bg-[var(--maroon)] py-1.5 text-center text-xs font-medium text-[var(--nude)] hover:bg-[var(--maroon-dark)] dark:bg-[var(--nude)] dark:text-[var(--maroon)] dark:hover:bg-[var(--nude-dark)]"
              >
                View cart
              </Link>
            </div>
          </div>
        </div>
        <AuthModal />
        <ThemeToggle />
        <UserAvatar />
      </div>
    </header>
  );
}

import Link from "next/link";

// Mock user – no backend; replace with real user when available
const MOCK_USER = { name: "User", initial: "U" };

export default function UserAvatar() {
  return (
    <Link
      href="/profile"
      className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--maroon)] bg-[var(--nude)] text-sm font-semibold text-[var(--maroon)] transition-transform hover:scale-105 dark:border-[var(--nude)] dark:bg-[var(--maroon)] dark:text-[var(--nude)]"
      aria-label={`${MOCK_USER.name} profile`}
    >
      {MOCK_USER.initial}
    </Link>
  );
}

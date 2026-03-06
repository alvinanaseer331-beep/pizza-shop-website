"use client";

import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <div className="relative flex flex-1 max-w-md">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--foreground)]/50" aria-hidden>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </span>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search menu, deals…"
        aria-label="Search"
        className="w-full rounded-lg border border-[var(--nude-dark)] bg-white py-2 pl-9 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground)]/50 focus:border-[var(--maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--maroon)]/20 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20 dark:placeholder:text-white/50 dark:focus:border-[var(--nude)] dark:focus:ring-[var(--nude)]/20"
      />
    </div>
  );
}

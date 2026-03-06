"use client";

import { useState } from "react";

export default function AuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const openModal = (m: "login" | "signup") => {
    setMode(m);
    setName("");
    setEmail("");
    setPassword("");
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock: no backend, just close after "submit"
    closeModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => openModal("login")}
        className="rounded-lg border border-[var(--maroon)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--maroon)] hover:text-[var(--nude)] dark:border-[var(--nude)] dark:text-[var(--nude)] dark:hover:bg-[var(--nude)] dark:hover:text-[var(--maroon)]"
        aria-label="Sign in or create account"
      >
        Sign up / Log in
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50"
            aria-hidden
            onClick={closeModal}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--nude-dark)] bg-[var(--cream)] p-6 shadow-xl dark:border-[var(--maroon-dark)] dark:bg-[var(--maroon-dark)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--nude-dark)] pb-4 dark:border-[var(--maroon)]/40">
              <h2
                id="auth-modal-title"
                className="text-xl font-semibold text-[var(--maroon)] dark:text-[var(--nude)]"
              >
                {mode === "login" ? "Log in" : "Sign up"}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-md p-1 text-[var(--maroon)] transition-colors hover:bg-[var(--nude)] hover:text-[var(--maroon-dark)] dark:text-[var(--nude)] dark:hover:bg-[var(--maroon)] dark:hover:text-[var(--nude)]"
                aria-label="Close"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
                  >
                    Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required={mode === "signup"}
                    autoComplete="name"
                    className="w-full rounded-lg border border-[var(--nude-dark)] bg-white px-4 py-2.5 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50 focus:border-[var(--maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--maroon)]/20 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20 dark:placeholder:text-white/50 dark:focus:border-[var(--nude)] dark:focus:ring-[var(--nude)]/20"
                  />
                </div>
              )}
              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
                >
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-lg border border-[var(--nude-dark)] bg-white px-4 py-2.5 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50 focus:border-[var(--maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--maroon)]/20 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20 dark:placeholder:text-white/50 dark:focus:border-[var(--nude)] dark:focus:ring-[var(--nude)]/20"
                />
              </div>
              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-lg border border-[var(--nude-dark)] bg-white px-4 py-2.5 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50 focus:border-[var(--maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--maroon)]/20 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20 dark:placeholder:text-white/50 dark:focus:border-[var(--nude)] dark:focus:ring-[var(--nude)]/20"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[var(--maroon)] py-2.5 text-sm font-medium text-[var(--nude)] transition-colors hover:bg-[var(--maroon-dark)] dark:bg-[var(--nude)] dark:text-[var(--maroon)] dark:hover:bg-[var(--nude-dark)]"
              >
                {mode === "login" ? "Log in" : "Create account"}
              </button>
            </form>

            <p className="mt-4 text-center text-sm text-[var(--foreground)]/70">
              {mode === "login" ? (
                <>
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="font-medium text-[var(--maroon)] underline hover:no-underline dark:text-[var(--nude)]"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className="font-medium text-[var(--maroon)] underline hover:no-underline dark:text-[var(--nude)]"
                  >
                    Log in
                  </button>
                </>
              )}
            </p>
          </div>
        </>
      )}
    </>
  );
}

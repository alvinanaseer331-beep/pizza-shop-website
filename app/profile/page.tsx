"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export default function ProfilePage() {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPreview(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <main className="min-h-screen bg-[var(--cream)] dark:bg-[var(--maroon-dark)]">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <Link
          href="/"
          className="text-sm font-medium text-[var(--maroon)] hover:underline dark:text-[var(--nude)]"
        >
          ← Back to home
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--maroon)] dark:text-[var(--nude)]">
          Profile
        </h1>
        <p className="mt-2 text-[var(--foreground)]/80">
          Manage your profile. Upload a photo (demo – no save).
        </p>

        <section className="mt-8 rounded-xl border border-[var(--nude-dark)] bg-white p-6 dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon-dark)]/80">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--maroon)] dark:text-[var(--nude)]">
            Profile photo
          </h2>
          <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--nude-dark)] bg-[var(--cream)] dark:border-[var(--maroon)]/50 dark:bg-[var(--maroon)]/20">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-2xl font-semibold text-[var(--foreground)]/40 dark:text-white/40">
                  —
                </span>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload profile image"
              />
              <button
                type="button"
                onClick={handleUploadClick}
                className="rounded-lg border border-[var(--maroon)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--maroon)] transition-colors hover:bg-[var(--maroon)] hover:text-[var(--nude)] dark:border-[var(--nude)] dark:text-[var(--nude)] dark:hover:bg-[var(--nude)] dark:hover:text-[var(--maroon)]"
              >
                Upload image
              </button>
              <p className="text-xs text-[var(--foreground)]/60 dark:text-white/60">
                JPG, PNG or GIF. No file is saved (frontend only).
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

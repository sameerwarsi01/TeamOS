"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-lg font-bold text-white">
            T
          </div>

          <span className="text-xl font-bold tracking-tight">
            TeamOS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm font-medium text-secondary md:flex">
          <Link href="#features" className="transition-colors hover:text-foreground">
            Features
          </Link>

          <Link href="#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </Link>

          <Link href="#about" className="transition-colors hover:text-foreground">
            About
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <ThemeToggle />

          <Link
            href="/login"
            className="text-sm font-medium hover:text-primary"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="whitespace-nowrap rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface"
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-16 border-b border-border bg-background p-5 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1">

              <Link
                href="#features"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-secondary transition-colors hover:bg-surface hover:text-foreground"
              >
                Features
              </Link>

              <Link
                href="#how-it-works"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-secondary transition-colors hover:bg-surface hover:text-foreground"
              >
                How it works
              </Link>

              <Link
                href="#about"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-secondary transition-colors hover:bg-surface hover:text-foreground"
              >
                About
              </Link>

              <div className="my-2 border-t border-border" />

              <Link
                href="/login"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-secondary transition-colors hover:bg-surface hover:text-foreground"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={closeMenu}
                className="mt-2 rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Get Started
              </Link>

            </div>
          </div>
        )}

      </nav>
    </header>
  );
}
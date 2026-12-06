
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-lg font-bold text-white">
                T
              </div>
              <span className="text-xl font-bold tracking-tight">
                TeamOS
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-secondary">
              One workspace to organize projects, manage tasks, and bring teams together.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold">Product</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-secondary">
              <Link href="#features" className="hover:text-foreground">
                Features
              </Link>
              <Link href="#how-it-works" className="hover:text-foreground">
                How it works
              </Link>
              <Link href="#about" className="hover:text-foreground">
                About
              </Link>
            </div>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="font-semibold">Account</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-secondary">
              <Link href="/login" className="hover:text-foreground">
                Login
              </Link>
              <Link href="/register" className="hover:text-foreground">
                Get Started
              </Link>
            </div>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="font-semibold">Get started with TeamOS</h3>
            <p className="mt-4 text-sm leading-7 text-secondary">
              Bring your team's work together in one organized workspace.
            </p>

            <Link
              href="/register"
              className="mt-5 inline-flex whitespace-nowrap rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Create an Account
            </Link>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-6">
          <p className="text-center text-sm text-secondary">
            © {new Date().getFullYear()} TeamOS. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

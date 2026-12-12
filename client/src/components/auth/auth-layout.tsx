import type { ReactNode } from "react";
import { AuthBranding } from "./auth-branding";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-2">

      {/* Left Branding Section */}
      <AuthBranding />

      {/* Right Content Section */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10 lg:px-12">
        <div className="w-full max-w-md">

          {/* Mobile Brand */}
          <div className="mb-12 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
              T
            </div>

            <span className="text-2xl font-bold tracking-tight">
              TeamOS
            </span>
          </div>

          {children}

        </div>
      </section>
    </main>
  );
}
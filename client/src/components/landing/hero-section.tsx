import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background px-6 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-secondary sm:text-sm">
          Your team&apos;s workspace, simplified
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Bring your team&apos;s work
          <span className="block text-primary">together in one place.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-secondary sm:text-lg sm:leading-8">
          Plan projects, manage tasks, collaborate with your team, and keep
          everything organized — all from one workspace.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
          <Link
            href="/register"
            className="w-full max-w-xs rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:w-auto"
          >
            Get Started
          </Link>

          <Link
            href="#features"
            className="w-full max-w-xs rounded-lg border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background sm:w-auto"
          >
            Explore Features
          </Link>
        </div>

        <p className="mt-5 text-xs text-secondary">
          A better way to organize teamwork.
        </p>
      </div>
    </section>
  );
}
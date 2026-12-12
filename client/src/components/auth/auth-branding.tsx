import Link from "next/link";

export function AuthBranding() {
  return (
    <section className="relative hidden overflow-hidden bg-[#111827] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
      {/* Background decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

      {/* Brand */}
      <Link href="/" className="relative z-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-xl font-bold">
          T
        </div>

        <span className="text-2xl font-bold tracking-tight">
          TeamOS
        </span>
      </Link>

      {/* Main content */}
      <div className="relative z-10 my-16 max-w-lg">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-indigo-200">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          Your team's workspace
        </div>

        <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
          One workspace.
          <br />
          <span className="text-indigo-400">
            Endless possibilities.
          </span>
        </h1>

        <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
          Bring your team, projects and tasks together.
          Stay organized, collaborate better and get more
          meaningful work done.
        </p>

        {/* Product preview */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-sm font-semibold">
                Workspace overview
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Your team at a glance
              </p>
            </div>

            <span className="rounded-lg bg-indigo-500/20 px-3 py-1.5 text-xs text-indigo-300">
              TeamOS
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-slate-400">Projects</p>
              <p className="mt-2 text-2xl font-bold">Organized</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-slate-400">Team tasks</p>
              <p className="mt-2 text-2xl font-bold">On track</p>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                ✓
              </div>

              <div>
                <p className="text-sm font-medium">
                  Everything in one place
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Projects, tasks and collaboration
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="relative z-10 text-xs text-slate-500">
        © {new Date().getFullYear()} TeamOS. All rights reserved.
      </p>
    </section>
  );
}
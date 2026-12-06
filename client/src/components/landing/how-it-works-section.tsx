const steps = [
  {
    number: "01",
    title: "Create Your Workspace",
    description:
      "Set up a workspace for your team and bring your projects and people together in one place.",
  },
  {
    number: "02",
    title: "Invite Your Team",
    description:
      "Bring your teammates into the workspace and collaborate with shared access and roles.",
  },
  {
    number: "03",
    title: "Manage Projects & Tasks",
    description:
      "Create projects, assign tasks, track progress, and keep everyone aligned.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-background px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            How It Works
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Get your team organized in three simple steps
          </h2>

          <p className="mt-5 text-base leading-7 text-secondary sm:text-lg">
            Start with a workspace, bring your team together, and
            manage your work from one central place.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="relative rounded-2xl border border-border bg-surface p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-xl font-bold text-primary">
                {step.number}
              </div>

              <h3 className="mt-7 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-secondary">
                {step.description}
              </p>

              {index < steps.length - 1 && (
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-2xl text-primary md:-right-5 md:bottom-auto md:left-auto md:top-1/2 md:translate-x-0 md:-translate-y-1/2">
                  ↓
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
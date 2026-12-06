const features = [
  {
    number: "01",
    title: "Workspace Management",
    description:
      "Create and manage workspaces where your team can organize people, projects, and collaboration.",
    icon: "▦",
  },
  {
    number: "02",
    title: "Project Management",
    description:
      "Organize work into projects, manage project details, and keep your team aligned.",
    icon: "◫",
  },
  {
    number: "03",
    title: "Task Management",
    description:
      "Create tasks, assign responsibilities, set priorities, and track progress.",
    icon: "✓",
  },
  {
    number: "04",
    title: "Team Collaboration",
    description:
      "Work together through comments, shared project spaces, and team activity.",
    icon: "◎",
  },
  {
    number: "05",
    title: "Notifications",
    description:
      "Stay informed about important updates and changes happening in your workspace.",
    icon: "♧",
  },
  {
    number: "06",
    title: "Activity Tracking",
    description:
      "Keep track of workspace activities and get a clear view of ongoing work.",
    icon: "↗",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-surface px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything your team needs to work better
          </h2>

          <p className="mt-5 text-base leading-7 text-secondary sm:text-lg">
            Bring your projects, tasks, and team collaboration together
            in one organized workspace.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl font-semibold text-primary">
                {feature.icon}
              </div>

              <p className="mt-7 text-xs font-semibold tracking-widest text-primary">
                {feature.number}
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-secondary">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-surface px-6 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* About Content */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            About TeamOS
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            A better way to bring teams and work together.
          </h2>

          <p className="mt-6 text-base leading-8 text-secondary">
            TeamOS is a centralized workspace designed to help teams
            organize their work, manage projects, and collaborate
            effectively.
          </p>

          <p className="mt-4 text-base leading-8 text-secondary">
            Instead of switching between disconnected tools, teams
            can manage tasks, share updates, and keep track of their
            progress from one organized place.
          </p>
        </div>

        {/* About Highlights */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-6">
            <div className="text-3xl font-bold text-primary">
              01
            </div>
            <h3 className="mt-4 text-lg font-semibold">
              One Workspace
            </h3>
            <p className="mt-2 text-sm leading-7 text-secondary">
              Keep your team's projects and tasks organized together.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6">
            <div className="text-3xl font-bold text-primary">
              02
            </div>
            <h3 className="mt-4 text-lg font-semibold">
              Clear Ownership
            </h3>
            <p className="mt-2 text-sm leading-7 text-secondary">
              Make responsibilities and task assignments clear.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6">
            <div className="text-3xl font-bold text-primary">
              03
            </div>
            <h3 className="mt-4 text-lg font-semibold">
              Better Visibility
            </h3>
            <p className="mt-2 text-sm leading-7 text-secondary">
              Follow project progress and workspace activity.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6">
            <div className="text-3xl font-bold text-primary">
              04
            </div>
            <h3 className="mt-4 text-lg font-semibold">
              Team Collaboration
            </h3>
            <p className="mt-2 text-sm leading-7 text-secondary">
              Keep communication and teamwork connected.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
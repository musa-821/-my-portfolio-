
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-accent">
          Selected Work
        </p>

        <h2 className="font-display text-4xl font-semibold text-ink md:text-6xl">
          Projects & Practice
        </h2>

        <div className="mt-12 space-y-12">
          {projects.map((project) => (
            <article
              key={project.id}
              className="grid gap-8 border-t border-black/10 pt-8 md:grid-cols-2"
            >
              <div className="flex min-h-72 flex-col justify-between rounded-2xl bg-brand p-8 text-white">
                <p className="text-sm text-white/60">
                  Featured Project
                </p>

                <div>
                  <p className="text-sm text-white/70">
                    {project.category}
                  </p>

                  <h3 className="mt-3 font-display text-5xl font-semibold">
                    {project.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-sm font-semibold text-accent">
                  {project.role}
                </p>

                <h3 className="mt-4 font-display text-3xl font-semibold text-ink">
                  {project.name}
                </h3>

                <p className="mt-5 leading-8 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-brand-light px-4 py-2 text-sm text-brand"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

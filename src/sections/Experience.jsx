
const experiences = [
  {
    role: "Project Administrator & Frontend Developer",
    organization: "EVbul",
    period: "2026",
    description:
      "Collaborating with a four-member development team to build a property marketplace. Responsible for coordinating shared components, maintaining the project structure and contributing to frontend development.",
    technologies: ["React", "JavaScript", "Git", "GitHub"],
  },
];

export default function Experience() {
  return (
    <section className="bg-white px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <p className="text-sm font-bold uppercase tracking-widest text-accent">
          Practical Journey
        </p>

        <h2 className="mt-4 font-display text-4xl font-semibold text-ink md:text-5xl">
          Experience & Collaboration
        </h2>

        <div className="mt-14">
          {experiences.map((item) => (
            <article
              key={item.organization}
              className="grid gap-6 border-t border-black/10 py-9 md:grid-cols-[1fr_2fr]"
            >
              <div>
                <p className="text-sm font-semibold text-accent">
                  {item.period}
                </p>

                <h3 className="mt-2 font-display text-2xl font-semibold text-brand">
                  {item.organization}
                </h3>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-ink">
                  {item.role}
                </h4>

                <p className="mt-4 max-w-2xl leading-8 text-muted">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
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

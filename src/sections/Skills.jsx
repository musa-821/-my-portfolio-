
import { skills, softSkills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">
          My Expertise
        </p>

        <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">
          Skills & Technologies
        </h2>

        <p className="mt-5 max-w-2xl leading-8 text-muted">
          Technologies and professional skills I use
          and continue developing to create meaningful
          digital experiences.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-black/5 p-7"
            >
              <h3 className="mb-6 font-display text-xl font-semibold text-brand">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full bg-brand-light px-4 py-2 text-sm font-medium text-brand"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="font-display text-2xl font-semibold text-ink">
            Professional Strengths
          </h3>

          <div className="mt-5 flex flex-wrap gap-3">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-brand/20 px-5 py-3 text-sm text-brand"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

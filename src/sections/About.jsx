
import { languages, interests } from "../data/skills";

const education = [
  {
    level: "Primary Education",
    period: "2013 – 2021",
  },
  {
    level: "Secondary Education",
    period: "2022 – 2025",
  },
  {
    level: "University Education",
    period: "2026 – 2028",
    status: "In progress",
  },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">
          Get to know me
        </p>

        <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">
          About Me
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-9 text-muted">
          I'm Musa, a frontend developer passionate about
          building modern and user-friendly web experiences.

          I enjoy exploring technology, developing my
          programming skills and finding creative solutions
          to real-world problems.

          Beyond software development, I'm interested in
          artificial intelligence and entrepreneurship.
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-2">

          <div>
            <h3 className="mb-7 font-display text-2xl font-semibold text-brand">
              Education
            </h3>

            <div className="space-y-7">
              {education.map((item) => (
                <div
                  key={item.level}
                  className="border-l-2 border-accent pl-5"
                >
                  <h4 className="font-semibold text-ink">
                    {item.level}
                  </h4>

                  <p className="mt-1 text-sm text-muted">
                    {item.period}
                  </p>

                  {item.status && (
                    <span className="mt-2 inline-block text-xs font-semibold text-brand">
                      {item.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-display text-2xl font-semibold text-brand">
              Languages
            </h3>

            <div className="flex flex-wrap gap-3">
              {languages.map((language) => (
                <span
                  key={language}
                  className="rounded-full bg-white px-5 py-3 text-sm text-ink shadow-sm"
                >
                  {language}
                </span>
              ))}
            </div>

            <h3 className="mb-5 mt-12 font-display text-2xl font-semibold text-brand">
              Areas of Interest
            </h3>

            <div className="flex flex-wrap gap-3">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full bg-accent-light px-5 py-3 text-sm text-ink"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


export default function Contact() {
  return (
    <section id="contact" className="bg-brand px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent-light">
          Get In Touch
        </p>

        <h2 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-tight md:text-7xl">
          Have a project in mind?
          <span className="text-accent-light">
            {" "}Let's talk.
          </span>
        </h2>

        <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
          I'm interested in connecting with developers,
          entrepreneurs, potential clients and people
          working on meaningful technology projects.
        </p>

        <div className="mt-12">
          <a
            href="mailto:musa82sa14cpt@gmail.com"
            className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-brand transition hover:bg-accent-light"
          >
            Send Me an Email
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-20 border-t border-white/20 pt-8">
          <p className="text-sm text-white/60">
            Open to professional connections and collaboration.
          </p>
        </div>

      </div>
    </section>
  );
}

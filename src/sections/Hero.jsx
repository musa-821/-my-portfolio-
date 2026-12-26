
import SocialLinks from "../components/SocialLinks";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2"
    >
      {/* Introduction */}
      <div className="order-2 md:order-1">
        <p className="mb-6 text-sm font-bold uppercase tracking-[0.25em] text-accent">
          Frontend Developer
        </p>

        <h1 className="font-display text-5xl font-semibold leading-tight text-ink md:text-7xl">
          Building digital experiences
          <span className="text-brand"> that matter.</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
          I'm Musa, a frontend developer passionate about creating
          modern, responsive and user-friendly web experiences
          using React and modern web technologies.
        </p>

        {/* Action buttons */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-md bg-brand px-7 py-4 font-semibold text-white transition hover:bg-brand-dark"
          >
            Explore My Work
          </a>

          <a
            href="#contact"
            className="rounded-md border border-brand px-7 py-4 font-semibold text-brand transition hover:bg-brand-light"
          >
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div className="mt-10 border-t border-black/10 pt-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Connect with me
          </p>

          <SocialLinks />
        </div>
      </div>

      {/* Professional photograph */}
      <div className="order-1 mx-auto w-full max-w-sm md:order-2">
        <div className="overflow-hidden rounded-t-[12rem] rounded-b-lg border border-white bg-surface shadow-xl">
          <img
            src="/public/musa.jpeg"
            alt="Musa - Frontend Developer"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>

        <p className="mt-4 text-center text-sm tracking-wide text-muted">
          Frontend Developer · React & JavaScript
        </p>
      </div>
    </section>
  );
}

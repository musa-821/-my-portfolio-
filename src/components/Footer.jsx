
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-page px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="font-display text-3xl font-bold text-brand"
            >
              Musa.
            </a>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              Frontend Developer creating modern and user-friendly
              digital experiences.
            </p>
          </div>

          {/* Social links */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Find me online
            </p>

            <SocialLinks />
          </div>

        </div>

        {/* Bottom section */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-black/10 pt-6 text-sm text-muted sm:flex-row sm:items-center">

          <p>
            © {new Date().getFullYear()} Musa. All rights reserved.
          </p>

          <a
            href="#home"
            className="font-semibold text-brand transition hover:text-accent"
          >
            Back to top ↑
          </a>

        </div>

      </div>
    </footer>
  );
}

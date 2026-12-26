
const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/musa-821",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/musa-mohamed8214/",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/malabl3/?hl=en",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/254115451088",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-muted transition-colors duration-200 hover:text-brand"
        >
          {social.name} ↗
        </a>
      ))}
    </div>
  );
}

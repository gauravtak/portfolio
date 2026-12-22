import { Github, Linkedin, Mail } from "lucide-react";
import { LINKS } from "../config/links";

const SOCIALS = [
  { label: "GitHub", href: LINKS.github, Icon: Github },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: Linkedin },
  { label: "Email", href: LINKS.email, Icon: Mail },
];

const SocialLinks = () => (
  <ul className="flex gap-2">
    {SOCIALS.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          aria-label={label}
          title={label}
          target="_blank"
          rel="noreferrer"
          className="block border border-white/10 bg-white/[0.04] p-3 text-white/70 transition hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-white"
        >
          <Icon className="h-5 w-5" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;

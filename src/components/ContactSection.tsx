import { Github, Linkedin, Mail } from "lucide-react";
import { LINKS } from "../config/links";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

const CONTACTS = [
  { label: "Email me", href: LINKS.email, Icon: Mail },
  { label: "GitHub", href: LINKS.github, Icon: Github },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: Linkedin },
];

const ContactSection = () => (
  <Section label="Contact" shape="envelope" side="right">
    <SectionHeading
      eyebrow="Contact"
      title="Let’s work together"
      description="If you want a full-stack engineer who ships clean UI and reliable backends, reach out."
    />
    <Reveal className="mt-8">
      <ul className="panel max-w-md divide-y divide-white/10">
        {CONTACTS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-5 py-4 text-white/80 transition hover:bg-white/[0.06] hover:pl-7 hover:text-white"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default ContactSection;

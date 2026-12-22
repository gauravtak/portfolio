import { ArrowRight, ChevronDown, FileText } from "lucide-react";
import { Link } from "react-router";
import { LINKS } from "../../config/links";
import SocialLinks from "../SocialLinks";
import Eyebrow from "../ui/Eyebrow";
import Section from "../ui/Section";

const Hero = () => (
  <Section label="Introduction" shape="globe" side="right" isShowcase>
    <Eyebrow>Portfolio</Eyebrow>
    <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
      Building <span className="text-gradient">clean and scalable</span> web apps with modern stacks.
    </h1>
    <p className="mt-6 max-w-xl leading-relaxed text-white/70">
      I’m Gaurav Tak — a full stack software engineer with 2+ years of experience building web applications and
      backend microservices with TypeScript, Node.js, NestJS, Angular and React.
    </p>
    <div className="mt-8 flex flex-wrap gap-3">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-400 to-cyan-300 px-6 py-3 text-sm font-bold text-black shadow-[0_12px_40px_rgba(124,58,237,0.35)] transition hover:-translate-y-0.5"
      >
        View Projects <ArrowRight className="h-4 w-4" />
      </Link>
      <a
        href={LINKS.resume}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 border border-white/15 bg-ink/60 px-6 py-3 text-sm font-bold text-white/85 transition hover:border-cyan-300/50 hover:text-white"
      >
        <FileText className="h-4 w-4" /> Resume
      </a>
    </div>
    <div className="mt-6">
      <SocialLinks />
    </div>
    <p className="motion-only mt-10 flex items-center gap-2 text-xs text-white/45">
      <ChevronDown aria-hidden="true" className="h-4 w-4 animate-bounce" />
      <span className="pointer-coarse:hidden">Move to push the dots · drag to spin · click to ripple · scroll</span>
      <span className="hidden pointer-coarse:inline">Tap for a ripple · scroll to change the shape</span>
    </p>
  </Section>
);

export default Hero;

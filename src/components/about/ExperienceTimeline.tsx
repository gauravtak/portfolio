import { EXPERIENCES } from "../../content/experience";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import TechTags from "../ui/TechTags";

const ExperienceTimeline = () => (
  <Section label="Professional experience" shape="helix" side="left">
    <SectionHeading eyebrow="Journey" title="Professional Experience" />
    <ol className="mt-8 space-y-6 border-l border-violet-400/40 pl-6">
      {EXPERIENCES.map((experience) => (
        <li key={experience.company} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[30px] top-6 h-3 w-3 rotate-45 bg-gradient-to-br from-violet-400 to-cyan-300"
          />
          <Reveal className="panel p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-200/70">{experience.period}</p>
            <h3 className="mt-2 font-display text-xl font-bold">{experience.title}</h3>
            <p className="text-sm text-violet-200/80">
              {experience.company} · {experience.location}
            </p>
            <ul className="mb-4 mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-white/70 marker:text-cyan-300/60">
              {experience.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <TechTags technologies={experience.technologies} />
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default ExperienceTimeline;

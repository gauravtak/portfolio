import { Github } from "lucide-react";
import type { Project } from "../../content/projects";
import type { Side } from "../../scene/sceneStore";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import TechTags from "../ui/TechTags";
import TiltCard from "../ui/TiltCard";

type ProjectShowcaseProps = { project: Required<Omit<Project, "summary">>; side: Side; position: string };

const ProjectShowcase = ({ project, side, position }: ProjectShowcaseProps) => (
  <Section label={project.title} shape={project.shape} side={side} isShowcase>
    <Reveal>
      <TiltCard className="p-6 sm:p-8">
        <p className="text-xs font-bold tracking-[0.3em] text-cyan-200/60">{position}</p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">{project.title}</h2>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} on GitHub`}
            title="GitHub"
            className="shrink-0 border border-white/10 p-3 text-white/70 transition hover:border-violet-400/50 hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>
        <p className="mb-6 mt-4 leading-relaxed text-white/70">{project.details.description}</p>
        <TechTags technologies={project.details.technologies} />
      </TiltCard>
    </Reveal>
  </Section>
);

export default ProjectShowcase;

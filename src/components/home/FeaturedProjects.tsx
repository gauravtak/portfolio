import { Github } from "lucide-react";
import { Link } from "react-router";
import { PROJECTS } from "../../content/projects";
import { previewHandlers } from "../../scene/previewHandlers";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import TiltCard from "../ui/TiltCard";

const FeaturedProjects = () => (
  <Section label="Featured projects" shape="code" side="right">
    <SectionHeading eyebrow="Work" title="Featured Projects" description="Point at a project to see it take shape." />
    <ul className="mt-8 space-y-3">
      {PROJECTS.filter((project) => project.summary).map((project, index) => (
        <li key={project.title}>
          <Reveal delay={index * 90}>
            <TiltCard {...previewHandlers(project.shape)} className="flex items-center justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-xl font-bold">{project.title}</h3>
                <p className="mt-1 text-sm text-white/65">{project.summary}</p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} on GitHub`}
                className="border border-white/10 p-3 text-white/70 transition hover:border-violet-400/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </TiltCard>
          </Reveal>
        </li>
      ))}
    </ul>
    <Link to="/projects" className="mt-5 inline-block text-sm text-white/65 transition hover:text-white">
      View all →
    </Link>
  </Section>
);

export default FeaturedProjects;

import ContactSection from "../components/ContactSection";
import ProjectShowcase from "../components/projects/ProjectShowcase";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { PROJECTS, type Project } from "../content/projects";

const hasDetails = (project: Project): project is Project & Required<Pick<Project, "details">> =>
  project.details !== undefined;

const pad = (value: number) => String(value).padStart(2, "0");

const Projects = () => {
  const projects = PROJECTS.filter(hasDetails);

  return (
    <>
      <Section label="Projects" shape="globe" side="right" isShowcase>
        <SectionHeading
          level="h1"
          eyebrow="Projects"
          title="Things I’ve built"
          description="Collection of projects that I've built. Scroll, and each one takes its own shape."
        />
      </Section>
      {projects.map((project, index) => (
        <ProjectShowcase
          key={project.title}
          project={project}
          side={index % 2 === 0 ? "left" : "right"}
          position={`${pad(index + 1)} / ${pad(projects.length)}`}
        />
      ))}
      <ContactSection />
    </>
  );
};

export default Projects;

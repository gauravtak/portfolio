import { SKILL_CATEGORIES } from "../../content/skills";
import { sceneStore } from "../../scene/sceneStore";
import { previewHandlers } from "../../scene/previewHandlers";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const SkillGrid = () => (
  <Section label="Technical skills" shape="server" side="right">
    <SectionHeading eyebrow="Skills" title="Technical Skills" description="Pick an area to see it in 3D." />
    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
      {SKILL_CATEGORIES.map(({ category, Icon, shape, technologies }, index) => (
        <li key={category}>
          <Reveal delay={index * 70} className="h-full">
            <button
              type="button"
              {...previewHandlers(shape)}
              onClick={() => sceneStore.setPreview(shape)}
              className="panel flex h-full w-full flex-col items-start p-5 text-left transition hover:-translate-y-1 hover:border-violet-400/50"
            >
              <Icon aria-hidden="true" className="h-6 w-6 text-violet-300" />
              <span className="mt-3 block font-display text-lg font-bold">{category}</span>
              <span className="mt-1 block text-sm text-white/65">{technologies.join(" · ")}</span>
            </button>
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);

export default SkillGrid;

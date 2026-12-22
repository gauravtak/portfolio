import { STACK } from "../../content/skills";
import { previewHandlers } from "../../scene/previewHandlers";
import { sceneStore } from "../../scene/sceneStore";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const StackSection = () => (
  <Section label="Stack" shape="infinity" side="left">
    <SectionHeading eyebrow="Stack" title="Tools I work with" description="Pick a tool and watch the dots react." />
    <Reveal className="mt-8">
      <ul className="flex flex-wrap gap-2">
        {STACK.map((tool) => (
          <li key={tool.name}>
            <button
              type="button"
              {...previewHandlers(tool.shape)}
              onClick={() => sceneStore.setPreview(tool.shape)}
              className="panel px-4 py-2.5 text-sm text-white/80 transition hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-white"
            >
              {tool.name}
            </button>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default StackSection;

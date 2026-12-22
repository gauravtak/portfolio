import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const FACTS = [
  "📍 Based in Jaipur, Rajasthan",
  "🎓 B.Tech in Computer Science and Engineering",
  "💼 2+ Years Experience",
  "🌟 Full-Stack Engineer",
  "☕ Reading and Music Enthusiast",
];

const QuickFacts = () => (
  <Section label="Quick facts" shape="globe" side="left">
    <SectionHeading eyebrow="Snapshot" title="Quick Facts" />
    <ul className="mt-8 space-y-3">
      {FACTS.map((fact, index) => (
        <li key={fact}>
          <Reveal delay={index * 80}>
            <p className="panel border-l-2 border-l-violet-400/70 px-5 py-4 text-white/85">{fact}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);

export default QuickFacts;

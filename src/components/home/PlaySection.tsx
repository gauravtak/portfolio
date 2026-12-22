import PuzzleGame from "../../puzzle/PuzzleGame";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const PlaySection = () => (
  <Section label="Puzzle" shape="globe" side="center" opacity={0.22}>
    <div className="text-center [&_header>p]:justify-center">
      <SectionHeading eyebrow="Play" title="Take a puzzle break" />
    </div>
    <div className="mt-8">
      <PuzzleGame />
    </div>
  </Section>
);

export default PlaySection;

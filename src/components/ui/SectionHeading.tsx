import Eyebrow from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  level?: "h1" | "h2";
};

const SectionHeading = ({ eyebrow, title, description, level: Heading = "h2" }: SectionHeadingProps) => (
  <header>
    <Eyebrow>{eyebrow}</Eyebrow>
    <Heading className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</Heading>
    {description && <p className="mt-4 max-w-xl leading-relaxed text-white/70">{description}</p>}
  </header>
);

export default SectionHeading;

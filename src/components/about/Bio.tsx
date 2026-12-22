import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const Bio = () => (
  <Section label="About me" shape="code" side="right" isShowcase>
    <SectionHeading
      level="h1"
      eyebrow="About"
      title="About Me"
      description="I’m a passionate software engineer with a love for creating innovative solutions and building exceptional digital experiences."
    />
    <Reveal className="panel mt-8 space-y-4 p-6 leading-relaxed text-white/80">
      <p>
        I began my journey in software development with an Undergraduate in Computer Science. Over the past few
        years, I’ve gained hands-on experience as a full-stack software engineer, working with startups and
        enterprise teams at Truss Studios and Wisflux (Awarion). Beyond professional projects, I’ve built developer
        tools such as Squeez and CCWC. I believe in writing clean, maintainable code, following best practices.
      </p>
      <p>
        I specialize in modern web technologies, with expertise in TypeScript, Python, Go, and frameworks like
        React, Angular, Nest.js, and Node.js. My work spans building scalable full-stack applications and
        optimizing performance.
      </p>
      <p>When I'm not coding, you can find me exploring new technologies, reading books, and making music.</p>
    </Reveal>
  </Section>
);

export default Bio;

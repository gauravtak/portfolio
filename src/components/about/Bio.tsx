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
        I’m a Full Stack Software Engineer with 2+ years of experience building web applications and backend
        microservices with TypeScript, Node.js, NestJS, Angular and React.
      </p>
      <p>
        I’ve built real-time bidding services on OpenRTB 2.5 and a pricing and billing engine, and led a
        Kubernetes cloud migration.
      </p>
      <p>
        I work with agentic AI tools including LLM integration, MCP, Agno, Langfuse, n8n and Claude Code. I’m
        based in Jaipur and open to relocation.
      </p>
      <p>When I'm not coding, you can find me exploring new technologies, reading books, and making music.</p>
    </Reveal>
  </Section>
);

export default Bio;

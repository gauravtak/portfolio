export type Experience = {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    title: "Software Engineer",
    company: "Wisflux Pvt. Ltd. (Awarion)",
    period: "Feb 2025 – Present",
    description:
      "Maintaining and enhancing Junction, a digital marketplace platform for programmatic DOOH campaigns. Improved system performance, ensured scalability, and collaborated with cross-functional teams in an agile environment. Actively contributed to code reviews, debugging, and client-facing sprint demos.",
    technologies: ["TypeScript", "Angular", "Nest.js", "PostgreSQL", "Redis", "Kafka", "Docker", "Kubernetes", "AWS"],
  },
  {
    title: "Full-Stack Software Engineer",
    company: "Truss Studios",
    period: "Jan 2024 – Feb 2025",
    description:
      "Developed and maintained responsive web applications in collaboration with UI/UX teams. Implemented OAuth 2.0 authentication with Google and LinkedIn, integrated RESTful APIs, and optimized client-server interactions. Automated CI/CD pipelines with GitHub Actions and deployed scalable services on Google Compute Engine.",
    technologies: ["React", "Node.js", "MongoDB", "Docker", "GCE"],
  },
];

export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  points: string[];
  technologies: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    title: "Software Engineer",
    company: "Wisflux Tech Labs Pvt. Ltd. (Awarion)",
    location: "Jaipur, Rajasthan",
    period: "Feb 2025 – Present",
    points: [
      "Architected greenfield SSP and DSP microservices on OpenRTB 2.5, powering real-time bidding, proof-of-play, and win-notice tracking for a programmatic DOOH ad platform.",
      "Built a CPP/CPM pricing and billing engine and campaign-scheduling system across an Angular + Node.js/TypeScript stack on PostgreSQL/TimescaleDB.",
      "Led a DigitalOcean-to-Hetzner cloud migration on Kubernetes and ArgoCD, and established CI/CD pipelines. Integrated PgBouncer to prevent connection exhaustion.",
      "Rebuilt the marketing site on Cloudflare Workers, adding GDPR/KVKK consent compliance with measurable SEO and accessibility gains.",
    ],
    technologies: ["OpenRTB 2.5", "TypeScript", "Node.js", "Angular", "PostgreSQL", "TimescaleDB", "Kubernetes", "ArgoCD", "PgBouncer", "Cloudflare Workers"],
  },
  {
    title: "Full Stack Software Engineer",
    company: "Truss Studios",
    location: "Noida, UP",
    period: "Jan 2024 – Feb 2025",
    points: [
      "Architected and deployed secure authentication systems using OAuth 2.0 (Google/LinkedIn), managing complex session tokens and RBAC.",
      "Orchestrated automated CI/CD pipelines via GitHub Actions on Google Compute Engine, reducing manual deployment time by 40% and increasing release reliability.",
    ],
    technologies: ["OAuth 2.0", "RBAC", "GitHub Actions", "CI/CD", "Google Compute Engine"],
  },
];

import { Activity, AppWindow, Bot, Code, Database, Server, type LucideIcon } from "lucide-react";
import type { ShapeName } from "../scene/shapes";

export type SkillCategory = {
  category: string;
  Icon: LucideIcon;
  shape: ShapeName;
  technologies: string[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    Icon: Code,
    shape: "code",
    technologies: ["TypeScript", "JavaScript", "Go", "Python", "Kotlin", "SQL", "Bash"],
  },
  {
    category: "Frontend",
    Icon: AppWindow,
    shape: "browser",
    technologies: ["Angular", "React Native (Expo)", "React/Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    Icon: Server,
    shape: "server",
    technologies: ["Node.js", "Express.js", "Nest.js", "WebSockets", "Sequelize", "REST APIs", "Microservices", "OAuth 2.0", "JWT"],
  },
  {
    category: "Cloud/DevOps & Databases",
    Icon: Database,
    shape: "gear",
    technologies: ["AWS (S3)", "GCP (GCE)", "Docker", "Kubernetes", "ArgoCD", "GitHub Actions", "CI/CD", "Cloudflare Workers", "PostgreSQL", "TimescaleDB", "MongoDB", "Redis", "PgBouncer", "Database Design & Optimization"],
  },
  {
    category: "AI & Automation",
    Icon: Bot,
    shape: "network",
    technologies: ["Agno", "Langfuse", "Claude Code", "n8n", "LLM Integration", "MCP"],
  },
  { category: "Monitoring", Icon: Activity, shape: "chart", technologies: ["Grafana", "Prometheus"] },
];

const tools = (shape: ShapeName, ...names: string[]) => names.map((name) => ({ name, shape }));

export const STACK = [
  ...tools("code", "TypeScript", "Go", "Python"),
  ...tools("browser", "Angular", "React"),
  ...tools("phone", "React Native"),
  ...tools("server", "Node.js", "Express", "NestJS"),
  ...tools("database", "PostgreSQL", "TimescaleDB", "MongoDB", "Redis"),
  ...tools("gear", "Docker", "Kubernetes", "ArgoCD", "GitHub Actions", "AWS", "GCP"),
  ...tools("network", "MCP", "n8n"),
  ...tools("chart", "Grafana", "Prometheus"),
];

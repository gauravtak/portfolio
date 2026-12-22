import { Code, Database, Globe, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import type { ShapeName } from "../scene/shapes";

export type SkillCategory = {
  category: string;
  Icon: LucideIcon;
  shape: ShapeName;
  technologies: string[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  { category: "Frontend", Icon: Globe, shape: "browser", technologies: ["React", "Angular"] },
  { category: "Backend", Icon: Code, shape: "server", technologies: ["Node.js", "Nest.js", "Python", "Go"] },
  { category: "Database", Icon: Database, shape: "database", technologies: ["PostgreSQL", "MongoDB", "Redis", "Kafka"] },
  { category: "Mobile", Icon: Smartphone, shape: "phone", technologies: ["React Native"] },
  { category: "DevOps", Icon: Workflow, shape: "infinity", technologies: ["Docker", "AWS", "CI/CD", "Kubernetes"] },
];

export const STACK: { name: string; shape: ShapeName }[] = [
  { name: "React", shape: "browser" },
  { name: "Angular", shape: "browser" },
  { name: "TypeScript", shape: "code" },
  { name: "Node.js", shape: "server" },
  { name: "Express", shape: "server" },
  { name: "NestJS", shape: "server" },
  { name: "MongoDB", shape: "database" },
  { name: "PostgreSQL", shape: "database" },
  { name: "Docker", shape: "infinity" },
  { name: "AWS", shape: "infinity" },
  { name: "Kubernetes", shape: "infinity" },
  { name: "ArgoCD", shape: "infinity" },
  { name: "Github Actions", shape: "infinity" },
];

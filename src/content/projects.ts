import type { ShapeName } from "../scene/shapes";

type ProjectDetails = { description: string; technologies: string[] };

export type Project = {
  title: string;
  github: string;
  shape: ShapeName;
  summary?: string;
  details?: ProjectDetails;
};

export const PROJECTS: Project[] = [
  {
    title: "Squeez",
    github: "https://github.com/gauravtak/CodingChallenges/tree/main/squeez",
    shape: "compress",
    summary: "Cli tool for file compression",
    details: {
      description:
        "A command-line file compression tool written in Go that implements the Huffman coding algorithm. It compresses text-based files into smaller binary representations while preserving data integrity. Features a simple CLI for both compression and decompression, making it useful for systems programming and data processing pipelines.",
      technologies: ["Go", "CLI", "Huffman Coding", "File Compression"],
    },
  },
  {
    title: "CCWC",
    github: "https://github.com/gauravtak/CodingChallenges/tree/main/ccwc",
    shape: "document",
    details: {
      description:
        "A command-line utility written in Rust that replicates the functionality of the classic Unix wc (word count) tool. It efficiently computes and displays the number of lines, words, bytes, and characters in files or input streams.",
      technologies: ["Rust", "CLI", "Unix Tools", "File Processing"],
    },
  },
  {
    title: "Movooks",
    github: "https://github.com/gauravtak/movooks",
    shape: "reel",
    summary: "Full-stack Media Journal",
    details: {
      description:
        "Full-stack media-tracking app with React + Vite front end and Node/Express + MongoDB API. Built JWT access tokens and HTTP-only refresh cookies for security. Developed a companion Android app in Kotlin + Jetpack Compose using offline-first MVVM and local Room syncing to Cloud Firestore. Automated production deploys to GCP VM with Docker, Kamal, and GitHub Actions CI, with cross-platform data portability (web export / Android import).",
      technologies: ["React", "Vite", "Node.js", "Express", "MongoDB", "Kotlin", "Jetpack Compose", "Firebase", "Docker", "GitHub Actions"],
    },
  },
  {
    title: "Vimet",
    github: "https://github.com/gauravtak/vimet",
    shape: "video",
    summary: "Video Chat",
  },
];

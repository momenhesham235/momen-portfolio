import {
  css,
  docker,
  express,
  figma,
  git,
  github,
  graphql,
  html,
  js,
  mongodb,
  next,
  nodejs,
  postgresql,
  react,
  reactNative,
  tailwind,
  tanstack,
  typescript,
  zustand,
} from "@assets";

/**
 * Momen's verified toolkit — grouped honestly by real usage rather than
 * claiming uniform expert mastery across every tool.
 */
export const skills = [
  {
    key: "frontend",
    items: [
      {
        name: "React",
        img: react,
        tier: "Core",
        note: "Primary UI library — 13-module ERP, fintech web dashboards & storefronts.",
      },
      {
        name: "React Native",
        img: reactNative,
        tier: "Core",
        note: "Production fintech mobile features built alongside React web dashboards.",
      },
      {
        name: "TypeScript",
        img: typescript,
        tier: "Core",
        note: "Typed API contracts, 63 REST endpoints, Zod schemas & scalable slices.",
      },
      {
        name: "Next.js",
        img: next,
        tier: "Core",
        note: "SSR, App Router dynamic routing, and SEO-friendly web apps.",
      },
      {
        name: "TanStack Query",
        img: tanstack,
        tier: "State & Data",
        note: "Cached reads, optimistic mutations, and unified error handling.",
      },
      {
        name: "Zustand",
        img: zustand,
        tier: "State & Data",
        note: "Lightweight global client state for cart, UI, and session slices.",
      },
      {
        name: "Tailwind CSS",
        img: tailwind,
        tier: "UI & Styling",
        note: "Utility-first responsive systems and RTL-aware layouts.",
      },
      {
        name: "JavaScript",
        img: js,
        tier: "Core",
        note: "ES6+ architecture, async patterns, and browser fundamentals.",
      },
      {
        name: "HTML",
        img: html,
        tier: "UI & Styling",
        note: "Semantic landmarks, accessible forms, and clean DOM structure.",
      },
      {
        name: "CSS",
        img: css,
        tier: "UI & Styling",
        note: "Custom properties, Grid/Flexbox layouts, and smooth transitions.",
      },
    ],
  },
  {
    key: "backend",
    items: [
      {
        name: "Node.js",
        img: nodejs,
        tier: "Backend",
        note: "REST API backends, authentication flows, and server tooling.",
      },
      {
        name: "Express.js",
        img: express,
        tier: "Backend",
        note: "Route middleware, JWT authorization, and structured API controllers.",
      },
      {
        name: "MongoDB",
        img: mongodb,
        tier: "Database",
        note: "Document schemas, social feed pagination, and MERN persistence.",
      },
      {
        name: "PostgreSQL",
        img: postgresql,
        tier: "Database",
        note: "Relational schema modeling and structured SQL queries.",
      },
      {
        name: "GraphQL",
        img: graphql,
        tier: "Working knowledge",
        note: "Typed query schemas and declarative client data fetching.",
      },
    ],
  },
  {
    key: "tools",
    items: [
      {
        name: "Git",
        img: git,
        tier: "Workflow",
        note: "Branching, clean commit history, and Agile sprint delivery.",
      },
      {
        name: "GitHub",
        img: github,
        tier: "Workflow",
        note: "Pull request reviews, issue tracking, and Pages deployments.",
      },
      {
        name: "Docker",
        img: docker,
        tier: "Working knowledge",
        note: "Containerized local environments for consistent service runs.",
      },
      {
        name: "Figma",
        img: figma,
        tier: "Workflow",
        note: "Translating design specs, spacing tokens, and flows into code.",
      },
    ],
  },
];

export const flatToolkit = skills.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.key }))
);

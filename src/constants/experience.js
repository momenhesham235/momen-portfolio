import { adexLogo, adexLogoSmall, madkholLogo, madkholLogoSmall } from "@assets";

/**
 * Experience entries — ordered newest -> oldest for the editorial showcase.
 * Translatable fields (title, company, dates, location, summary, description)
 * live in `locales/{lng}/portfolio.json` under `experience.items`, matched by `id`.
 */
export const experienceData = [
  {
    id: 3,
    monogram: "AD",
    logo: adexLogo,
    logoSrcSet: `${adexLogoSmall} 32w, ${adexLogo} 96w`,
    shortName: "ADEX",
    current: true,
    accentTone: "obsidian",
    deliverableMetric: "13 ERP Modules · 58 Shared Components",
    tech: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Axios",
      "i18next / RTL",
      "Tailwind CSS",
    ],
  },
  {
    id: 2,
    monogram: "MK",
    logo: madkholLogo,
    logoSrcSet: `${madkholLogoSmall} 32w, ${madkholLogo} 96w`,
    shortName: "Madkhol",
    current: false,
    accentTone: "slate",
    deliverableMetric: "3 Fintech Apps · React & React Native",
    tech: ["React", "React Native", "TypeScript", "REST APIs", "Sentry"],
  },
  {
    id: 1,
    monogram: "EAF",
    logo: null,
    shortName: "Service",
    current: false,
    accentTone: "muted",
    deliverableMetric: "Aug 2024 – Dec 2025 · Completed",
    tech: [],
  },
];

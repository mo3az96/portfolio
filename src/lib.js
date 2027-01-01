import data from "./data/projects.json";

const BASE = import.meta.env.BASE_URL;

export const profile = data.profile;

export const projects = data.projects
  .slice()
  .sort((a, b) => b.year - a.year || (a.order ?? 999) - (b.order ?? 999));

export const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featured - b.featured);

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

/** Curated sections, in the order they appear on the page. */
export const sections = (data.sections || []).map((s) => ({
  ...s,
  items: s.projects.map((slug) => bySlug[slug]).filter(Boolean),
}));

const inSection = new Set(sections.flatMap((s) => s.projects));

/** Everything not placed in a section: shown in the collapsible archive. */
export const archive = projects.filter((p) => !inSection.has(p.slug));

/** kind: "" (card), "full", "m" (phone) */
export function shot(p, kind = "") {
  const custom = p.images?.[kind || "card"];
  if (custom) return custom.startsWith("http") ? custom : BASE + custom.replace(/^\//, "");
  return `${BASE}shots/${p.slug}${kind ? "-" + kind : ""}.webp`;
}

export const liveUrl = (p) => p.live || `https://mo3az96.github.io/${p.slug}/`;

export const codeUrl = (p) =>
  p.code === false ? null : p.code || `https://github.com/mo3az96/${p.slug}`;

export const asset = (path) => BASE + path.replace(/^\//, "");

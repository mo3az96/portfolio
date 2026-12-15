import data from "./data/projects.json";

const BASE = import.meta.env.BASE_URL;

export const profile = data.profile;

export const projects = data.projects
  .slice()
  .sort((a, b) => b.year - a.year || (a.order ?? 999) - (b.order ?? 999));

export const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featured - b.featured);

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

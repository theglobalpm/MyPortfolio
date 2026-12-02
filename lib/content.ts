import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

import site from "@/content/site.json";
import experience from "@/content/experience.json";
import capabilities from "@/content/capabilities.json";
import education from "@/content/education.json";
import thinking from "@/content/thinking.json";

// Tidy values typed in the editor (stray spaces around names, titles, links).
for (const k of ["name", "title", "email", "linkedin", "location"] as const) {
  if (typeof site[k] === "string") (site as Record<string, unknown>)[k] = (site[k] as string).trim();
}

site.domains = (site.domains ?? []).map((d) => String(d).trim()).filter(Boolean);
// If the CV field is cleared in the editor, keep the download working.
site.cv = { ...site.cv, path: (site.cv?.path || "/cv/GlobalPMTeky-CV.pdf").trim() };

export { site, experience, capabilities, education, thinking };

const CONTENT_DIR = path.join(process.cwd(), "content");

/* ---------- Status ---------- */

export type ProjectStatus = "proposed" | "in-progress" | "tested" | "released";

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  proposed: "Proposed",
  "in-progress": "In progress",
  tested: "Tested",
  released: "Released",
};

export const STATUS_DESCRIPTION: Record<ProjectStatus, string> = {
  proposed: "Designed and documented; not yet built.",
  "in-progress": "Currently being built or rolled out.",
  tested: "Built and validated in testing / UAT; not yet in production.",
  released: "Live in production.",
};

/* ---------- Markdown ---------- */

export type TocItem = { id: string; title: string };

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Renders Markdown to HTML and gives every H2 an id so it can be linked from a table of contents. */
function renderMarkdown(md: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const renderer = new marked.Renderer();
  const baseHeading = renderer.heading.bind(renderer);
  renderer.heading = function (token) {
    if (token.depth === 2) {
      const title = token.text;
      const id = slugify(title);
      toc.push({ id, title });
      return `<h2 id="${id}"><a href="#${id}" class="anchor" aria-hidden="true" tabindex="-1">#</a>${this.parser.parseInline(token.tokens)}</h2>\n`;
    }
    return baseHeading(token);
  };
  renderer.image = function ({ href, title, text }) {
    const t = title ? ` title="${title}"` : "";
    return `<figure><img src="${href}" alt="${text}" loading="lazy"${t} />${text ? `<figcaption>${text}</figcaption>` : ""}</figure>`;
  };
  const html = marked.parse(md, { renderer, async: false }) as string;
  return { html, toc };
}

function readDir(dir: string) {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
}

/* ---------- Case studies ---------- */

export type Metric = { label: string; value: string; kind: "validated" | "target" };

export type CaseStudyMeta = {
  slug: string;
  order: number;
  title: string;
  shortTitle?: string;
  status: ProjectStatus;
  summary: string;
  domain: string;
  organisation?: string;
  role: string;
  timeframe?: string;
  focus: string[];
  personal: string[];
  team: string[];
  metrics: Metric[];
  reviewed: boolean;
};

export type CaseStudy = CaseStudyMeta & { html: string; toc: TocItem[] };

function toCaseStudy(file: string): CaseStudy {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "case-studies", file), "utf8");
  const { data, content } = matter(raw);
  const { html, toc } = renderMarkdown(content);
  return {
    slug: String(data.slug || file.replace(/\.md$/, "")).trim(),
    order: Number(data.order ?? 99),
    title: data.title,
    shortTitle: data.shortTitle,
    status: (data.status ?? "proposed") as ProjectStatus,
    summary: data.summary ?? "",
    domain: data.domain ?? "",
    organisation: data.organisation,
    role: data.role ?? "",
    timeframe: data.timeframe,
    focus: data.focus ?? [],
    personal: data.contribution?.personal ?? [],
    team: data.contribution?.team ?? [],
    metrics: (data.metrics ?? []).filter((m: Metric) => m && m.value),
    reviewed: data.reviewed === true,
    html,
    toc,
  };
}

export function getCaseStudies(): CaseStudy[] {
  return readDir("case-studies")
    .map(toCaseStudy)
    .sort((a, b) => a.order - b.order);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((c) => c.slug === slug);
}

/* ---------- Articles ---------- */

export type Article = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
  html: string;
};

function toArticle(file: string): Article {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "articles", file), "utf8");
  const { data, content } = matter(raw);
  const { html } = renderMarkdown(content);
  const words = content.split(/\s+/).filter(Boolean).length;
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "");
  return {
    slug: String(data.slug || file.replace(/\.md$/, "")).trim(),
    title: data.title,
    date,
    summary: data.summary ?? "",
    tags: data.tags ?? [],
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html,
  };
}

export function getArticles(): Article[] {
  return readDir("articles")
    .map(toArticle)
    .filter((a) => !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00Z");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/* ---------- Placeholders ---------- */

/** Values containing "REPLACE" are placeholders: hidden on the site until you fill them in. */
export const isPlaceholder = (v?: string | null) => !v || v.includes("REPLACE");
export const clean = (v?: string | null) => (isPlaceholder(v) ? "" : (v as string));
export const cleanList = (list?: string[]) => (list ?? []).filter((v) => !isPlaceholder(v));

let warned = false;
export function warnPlaceholders() {
  if (warned) return;
  warned = true;
  const found: string[] = [];
  const walk = (v: unknown, p: string) => {
    if (typeof v === "string" && v.includes("REPLACE")) found.push(p);
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`));
    else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => walk(x, p ? `${p}.${k}` : k));
  };
  walk({ site, experience, education }, "");
  getCaseStudies().forEach((c) => {
    if (isPlaceholder(c.timeframe)) found.push(`case-studies/${c.slug}.md timeframe`);
    if (!c.reviewed) found.push(`case-studies/${c.slug}.md reviewed: false`);
  });
  if (found.length) {
    console.warn(`\n[portfolio] ${found.length} placeholder(s) still to fill in:\n  - ${found.join("\n  - ")}\n`);
  }
}

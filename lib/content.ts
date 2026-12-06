import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

import siteRaw from "@/content/site.json";
import experienceRaw from "@/content/experience.json";
import capabilitiesRaw from "@/content/capabilities.json";
import educationRaw from "@/content/education.json";
import thinkingRaw from "@/content/thinking.json";

/* Content typed loosely so fields left empty or removed in the editor never break the build. */
type Raw = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const arr = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => String(x ?? "").trim()).filter(Boolean) : []);
const str = (v: unknown) => (v == null ? "" : String(v).trim());

export type Job = {
  organisation: string; role: string; period: string; current: boolean; summary: string;
  responsibilities: string[]; achievements: string[]; products: string[];
};
export const experience: Job[] = ((experienceRaw as unknown as Raw[]) ?? []).map((j) => ({
  organisation: str(j.organisation), role: str(j.role), period: str(j.period), current: !!j.current,
  summary: str(j.summary), responsibilities: arr(j.responsibilities), achievements: arr(j.achievements), products: arr(j.products),
})).filter((j) => j.organisation);

const eduR = (educationRaw as unknown as Raw) ?? {};
export const education = {
  degrees: ((eduR.degrees ?? []) as Raw[]).map((d) => ({ qualification: str(d.qualification), institution: str(d.institution), period: str(d.period), note: str(d.note) })),
  certifications: ((eduR.certifications ?? []) as Raw[]).map((c) => ({ name: str(c.name), issuer: str(c.issuer), year: str(c.year) })).filter((c) => c.name),
  researchInterests: arr(eduR.researchInterests),
  mbaResearch: { confirmed: !!eduR.mbaResearch?.confirmed, title: str(eduR.mbaResearch?.title), summary: str(eduR.mbaResearch?.summary) },
};

const capR = (capabilitiesRaw as unknown as Raw) ?? {};
export const capabilities = {
  categories: ((capR.categories ?? []) as Raw[]).map((c) => ({ name: str(c.name), items: arr(c.items) })).filter((c) => c.name),
  tools: arr(capR.tools),
};

const thR = (thinkingRaw as unknown as Raw) ?? {};
export const thinking = {
  intro: str(thR.intro),
  principles: ((thR.principles ?? []) as Raw[]).map((p) => ({ title: str(p.title), body: str(p.body), areas: arr(p.areas) })).filter((p) => p.title),
  methodology: ((thR.methodology ?? []) as Raw[]).map((m) => ({ step: str(m.step), summary: str(m.summary), outputs: arr(m.outputs) })).filter((m) => m.step),
};

/* Profile — every field optional in the editor; sensible defaults keep the build working. */
const siteR = (siteRaw as unknown as Raw) ?? {};
export const site = {
  name: str(siteR.name) || "Gatwiri Ireri",
  title: str(siteR.title) || "Product Manager",
  siteUrl: str(siteR.siteUrl) || "https://gatwiriirerimy-portfolio.vercel.app",
  positioning: str(siteR.positioning),
  intro: str(siteR.intro),
  about: str(siteR.about),
  domains: arr(siteR.domains),
  openTo: str(siteR.openTo),
  email: str(siteR.email),
  linkedin: str(siteR.linkedin),
  location: str(siteR.location),
  showCv: !!siteR.showCv,
  cv: { path: str(siteR.cv?.path) || "/cv/GlobalPMTeky-CV.pdf", updated: str(siteR.cv?.updated) },
  links: ((siteR.links ?? []) as Raw[]).map((l) => ({ label: str(l.label), href: str(l.href) })).filter((l) => l.href),
};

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

const SECTION_NAMES = new Set(
  [
    "Project overview", "Overview", "Business context", "Context", "Problem definition", "Problem", "Problem statement",
    "Discovery and research", "Discovery & research", "Discovery", "Research", "Product objectives", "Objectives", "Goals",
    "My role and ownership", "My role", "Role and ownership", "Product strategy", "Strategy", "Scope and prioritisation",
    "Scope & prioritisation", "Scope and prioritization", "Scope", "Prioritisation", "Solution design", "Solution",
    "Business rules and edge cases", "Business rules & edge cases", "Business rules", "Edge cases",
    "Stakeholder collaboration", "Stakeholders", "Execution and delivery", "Execution & delivery", "Delivery",
    "Testing and validation", "Testing & validation", "Testing", "Validation", "Outcomes and measurable impact",
    "Outcomes & measurable impact", "Outcomes", "Impact", "Results", "Lessons learned", "Lessons learnt", "Lessons",
    "Next steps", "Important product considerations",
  ].map((s) => s.toLowerCase())
);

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
  // Many editors make section titles bold instead of using a heading. A paragraph that is only bold text
  // becomes a section heading (H2, listed in "On this page") when it is a standard section name,
  // otherwise a sub-heading (H3).
  const baseParagraph = renderer.paragraph.bind(renderer);
  renderer.paragraph = function (token) {
    const only = token.tokens?.length === 1 ? token.tokens[0] : null;
    if (only && only.type === "strong") {
      const inner = this.parser.parseInline((only as { tokens: typeof token.tokens }).tokens);
      const plain = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").trim();
      if (SECTION_NAMES.has(plain.toLowerCase().replace(/[:.]$/, ""))) {
        const id = slugify(plain);
        toc.push({ id, title: plain });
        return `<h2 id="${id}"><a href="#${id}" class="anchor" aria-hidden="true" tabindex="-1">#</a>${inner}</h2>\n`;
      }
      if (plain.length <= 120) return `<h3>${inner}</h3>\n`;
    }
    return baseParagraph(token);
  };
  renderer.image = function ({ href, title, text }) {
    const esc = (v: string) => v.replace(/"/g, "&quot;");
    const caption = title || text;
    return `<figure><a href="${href}" target="_blank" rel="noopener"><img src="${href}" alt="${esc(text || "")}" loading="lazy" /></a>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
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
    summary: String(data.summary ?? "").trim(),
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

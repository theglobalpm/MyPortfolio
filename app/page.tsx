import Link from "next/link";
import {
  clean,
  education,
  experience,
  getArticles,
  getCaseStudies,
  site,
  thinking,
  warnPlaceholders,
  formatDate,
} from "@/lib/content";
import { CaseCard } from "@/components/CaseCard";
import { SectionHead } from "@/components/SectionHead";
import { StatusLegend } from "@/components/StatusBadge";
import { Capabilities, ContactCTA, Methodology, MoreLink } from "@/components/Blocks";
import { TrackedLink } from "@/components/Tracked";
import { ArrowRight, ArrowUpRight, Download } from "@/components/icons";

export default function HomePage() {
  warnPlaceholders();
  const cases = getCaseStudies();
  const articles = getArticles().slice(0, 2);
  const linkedin = clean(site.linkedin);

  // Split the positioning line so the second half can be dimmed.
  const [lead, ...rest] = site.positioning.split(" into ");
  const tail = rest.join(" into ");

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow rise">
              <span className="label">
                {site.name} — {site.title}
              </span>
              <span className="availability label" style={{ letterSpacing: "0.08em" }}>
                <span className="pulse" aria-hidden="true" />
                Open to opportunities
              </span>
            </div>
            <h1 id="hero-title" className="rise rise-2">
              {tail ? (
                <>
                  {lead} into <span className="dim">{tail}</span>
                </>
              ) : (
                site.positioning
              )}
            </h1>
            <p className="hero-intro rise rise-3">{site.intro}</p>
            <div className="hero-actions rise rise-4">
              <Link href="#work" className="btn btn-primary">
                Explore My Work
                <ArrowRight />
              </Link>
              {site.showCv && (
                <TrackedLink className="btn" href={site.cv.path} download event="cv_download" eventData={{ from: "hero" }}>
                  <Download />
                  Download CV
                </TrackedLink>
              )}
              <Link href="/contact" className="btn btn-ghost">
                Contact
              </Link>
            </div>
            <div className="hero-links rise rise-4">
              {linkedin && (
                <TrackedLink href={linkedin} target="_blank" rel="noopener noreferrer" event="linkedin_click">
                  LinkedIn ↗
                </TrackedLink>
              )}
              {clean(site.email) && (
                <TrackedLink href={`mailto:${site.email}`} event="contact_click" eventData={{ channel: "email-hero" }}>
                  {site.email}
                </TrackedLink>
              )}
            </div>
          </div>

          <aside className="spec rise rise-3" aria-label="Profile summary">
            <div className="spec-top">
              <span className="label" style={{ fontSize: 11 }}>
                profile.prd
              </span>
              <span className="spec-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
            <dl className="spec-body">
              <div className="spec-row">
                <dt>Role</dt>
                <dd>{site.title}</dd>
              </div>
              <div className="spec-row">
                <dt>Based in</dt>
                <dd>{site.location}</dd>
              </div>
              <div className="spec-row">
                <dt>Domains</dt>
                <dd>
                  <span className="chips">
                    {site.domains.map((d) => (
                      <span key={d} className="chip">
                        {d}
                      </span>
                    ))}
                  </span>
                </dd>
              </div>
              <div className="spec-row">
                <dt>Method</dt>
                <dd>{thinking.methodology.map((m) => m.step).join(" → ")}</dd>
              </div>
              <div className="spec-row">
                <dt>Open to</dt>
                <dd className="muted">{site.openTo}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* ---------------- Selected work ---------------- */}
      <section className="section" id="work" aria-labelledby="work-title">
        <div className="container">
          <SectionHead
            index="01"
            label="Selected work"
            title={`${["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][cases.length - 1] ?? cases.length} product${cases.length === 1 ? "" : "s"}, end to end`}
            id="work-title"
            description="Each case study follows the same structure — from problem and discovery to business rules, delivery and outcomes — and separates what I did from what the team did."
          />
          <div className="row-between" style={{ marginBottom: 20 }}>
            <StatusLegend />
          </div>
          <div className="case-list">
            {cases.map((cs, i) => (
              <CaseCard key={cs.slug} cs={cs} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- About + method ---------------- */}
      <section className="section" aria-labelledby="method-title">
        <div className="container">
          <SectionHead index="02" label="Product thinking" title="From discovery to delivery" id="method-title" description={site.about} />
          <Methodology />
          <MoreLink href="/product-thinking">How I approach product decisions</MoreLink>
        </div>
      </section>

      {/* ---------------- Capabilities ---------------- */}
      <section className="section" aria-labelledby="cap-title">
        <div className="container">
          <SectionHead
            index="03"
            label="Capabilities"
            title="What I bring to a product team"
            id="cap-title"
            description="Strategy and discovery on one side, precise documentation and delivery discipline on the other."
          />
          <Capabilities />
        </div>
      </section>

      {/* ---------------- Experience ---------------- */}
      <section className="section" aria-labelledby="exp-title">
        <div className="container">
          <SectionHead index="04" label="Experience" title="Where I've done the work" id="exp-title" />
          <div>
            {experience.map((job) => (
              <div key={job.organisation} className="job-compact">
                <div>
                  <h3>{job.organisation}</h3>
                  <div className="role">{job.role}</div>
                </div>
                <div className="period">{clean(job.period)}</div>
              </div>
            ))}
          </div>
          <MoreLink href="/experience">Full experience &amp; education</MoreLink>
        </div>
      </section>

      {/* ---------------- Research ---------------- */}
      <section className="section" aria-labelledby="research-title">
        <div className="container">
          <SectionHead
            index="05"
            label="Research & writing"
            title="Notes from the work"
            id="research-title"
            description={`${education.degrees[0] ? `${education.degrees[0].qualification}, ${education.degrees[0].institution.split(" (")[0]}. ` : ""}Writing on product practice, AI and digital transformation.`}
          />
          {articles.length ? (
            <div>
              {articles.map((a) => (
                <article key={a.slug} className="article-row">
                  <time dateTime={a.date}>{formatDate(a.date)}</time>
                  <div>
                    <h3>
                      <Link href={`/research/${a.slug}`} className="stretched">
                        {a.title}
                      </Link>
                    </h3>
                    <p>{a.summary}</p>
                  </div>
                  <span className="case-arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">First articles are on the way.</div>
          )}
          <MoreLink href="/research">Research &amp; thought leadership</MoreLink>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section className="section" aria-label="Contact">
        <div className="container">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clean, getCaseStudies, getCaseStudy, isPlaceholder } from "@/lib/content";
import { StatusBadge } from "@/components/StatusBadge";
import { Toc } from "@/components/Toc";
import { CaseStudyView } from "@/components/Tracked";
import { ArrowLeft, ArrowRight } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Case Study`,
    description: cs.summary,
    alternates: { canonical: `/case-studies/${cs.slug}` },
    openGraph: { title: cs.title, description: cs.summary, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const all = getCaseStudies();
  const idx = all.findIndex((c) => c.slug === slug);
  const cs = all[idx];
  if (!cs) notFound();

  const prev = all[idx - 1];
  const next = all[idx + 1];
  const metrics = cs.metrics.filter((m) => !isPlaceholder(m.value));
  const meta = [
    { k: "Organisation", v: clean(cs.organisation) },
    { k: "My role", v: cs.role },
    { k: "Timeframe", v: clean(cs.timeframe) },
    { k: "Domain", v: cs.domain },
  ].filter((m) => m.v);

  return (
    <>
      <CaseStudyView slug={cs.slug} />
      <section className="page-head">
        <div className="container">
          <nav className="breadcrumb label" aria-label="Breadcrumb">
            <Link href="/case-studies">Case studies</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{String(idx + 1).padStart(2, "0")}</span>
          </nav>
          <h1>{cs.title}</h1>
          <p className="lead">{cs.summary}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 28 }}>
            <StatusBadge status={cs.status} />
            {cs.focus.map((f) => (
              <span key={f} className="chip">
                {f}
              </span>
            ))}
          </div>
          {meta.length > 0 && (
            <div className="cs-hero-meta" style={{ ["--cols" as string]: meta.length }}>
              {meta.map((m) => (
                <div key={m.k}>
                  <span className="label" style={{ fontSize: 11 }}>
                    {m.k}
                  </span>
                  <span className="v">{m.v}</span>
                </div>
              ))}
            </div>
          )}
          {!cs.reviewed && (
            <p className="draft-note" role="note">
              <span aria-hidden="true">◌</span>
              <span>
                Draft case study — details and status are awaiting final review. Outcomes are listed as measures being
                tracked, not as achieved results.
              </span>
            </p>
          )}
        </div>
      </section>

      <div className="container cs-layout">
        <Toc items={cs.toc} />
        <article>
          {(cs.personal.length > 0 || cs.team.length > 0) && (
            <section className="contrib" aria-label="Contributions">
              {cs.personal.length > 0 && (
                <div className="panel mine">
                  <span className="label">What I did</span>
                  <ul>
                    {cs.personal.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
              {cs.team.length > 0 && (
                <div className="panel">
                  <span className="label">What the team did</span>
                  <ul>
                    {cs.team.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {metrics.length > 0 && (
            <section className="metrics" aria-label="Key metrics">
              {metrics.map((m) => (
                <div key={m.label} className="metric" data-kind={m.kind}>
                  <span className="k">{m.kind === "validated" ? "Verified result" : "Target — not yet achieved"}</span>
                  <span className="v">{m.value}</span>
                  <span className="l">{m.label}</span>
                </div>
              ))}
            </section>
          )}

          <div className="prose" dangerouslySetInnerHTML={{ __html: cs.html }} />

          <nav className="cs-next" aria-label="More case studies">
            {prev ? (
              <Link href={`/case-studies/${prev.slug}`}>
                <span className="label">
                  <ArrowLeft className="arrow" /> Previous
                </span>
                <span className="t">{prev.shortTitle ?? prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/case-studies/${next.slug}`} className="next">
                <span className="label">
                  Next <ArrowRight className="arrow" />
                </span>
                <span className="t">{next.shortTitle ?? next.title}</span>
              </Link>
            ) : (
              <Link href="/contact" className="next">
                <span className="label">
                  Next <ArrowRight className="arrow" />
                </span>
                <span className="t">Get in touch</span>
              </Link>
            )}
          </nav>
        </article>
      </div>
    </>
  );
}

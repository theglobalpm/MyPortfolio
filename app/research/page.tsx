import type { Metadata } from "next";
import Link from "next/link";
import { clean, education, formatDate, getArticles } from "@/lib/content";
import { SectionHead } from "@/components/SectionHead";
import { ArrowUpRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Research & Writing",
  description: "Articles and research on product management, AI-enabled products, digital transformation and strategy.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const articles = getArticles();
  const mba = education.mbaResearch;
  const mbaDegree = education.degrees[0] ?? { qualification: "", institution: "" };
  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="label">Research &amp; thought leadership</span>
          <h1>Writing and research</h1>
          <p className="lead">
            Product management lessons from real delivery, perspectives on AI and product innovation, and my research in
            strategic management and digital transformation.
          </p>
        </div>
      </section>

      <section style={{ paddingBottom: 96 }} aria-labelledby="articles-title">
        <div className="container">
          <h2 id="articles-title" className="visually-hidden">
            Articles
          </h2>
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
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 16 }}>
                      {a.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                      <span className="chip">{a.readingMinutes} min read</span>
                    </div>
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
        </div>
      </section>

      <section className="section" aria-labelledby="academic-title">
        <div className="container">
          <SectionHead label="Academic research" title="Research interests" id="academic-title" />
          <div className="split">
            <div className="panel">
              <span className="label">Master&apos;s research</span>
              <h3>{mba.confirmed && mba.title ? mba.title : "Research project — title to be confirmed"}</h3>
              <p className="muted" style={{ marginTop: 12 }}>
                {mba.summary}
              </p>
              <p className="muted" style={{ marginTop: 18, fontSize: 14 }}>
                {[mbaDegree.qualification, clean(mbaDegree.institution)].filter(Boolean).join(" · ")}
              </p>
            </div>
            <div className="panel">
              <span className="label">Areas of interest</span>
              <ul className="list-rows">
                {education.researchInterests.map((r) => (
                  <li key={r}>
                    <div className="t">{r}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

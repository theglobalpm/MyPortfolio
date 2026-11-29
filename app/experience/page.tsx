import type { Metadata } from "next";
import { clean, cleanList, education, experience } from "@/lib/content";
import { SectionHead } from "@/components/SectionHead";
import { Capabilities } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience, capabilities and education in product management and business analysis.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  const degrees = education.degrees.filter((d) => clean(d.qualification));
  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="label">Professional experience</span>
          <h1>Product work across business systems and AI</h1>
          <p className="lead">
            Most recent first. Achievements listed here are ones I can evidence; product work is described in more depth
            in the case studies.
          </p>
        </div>
      </section>

      <section style={{ paddingBottom: 96 }}>
        <div className="container timeline">
          {experience.map((job) => {
            const resp = cleanList(job.responsibilities);
            const ach = cleanList(job.achievements);
            return (
              <article key={job.organisation} className="job">
                <div className="job-when">
                  {clean(job.period) && <span className="period">{clean(job.period)}</span>}
                  {job.current && <span className="chip" style={{ alignSelf: "flex-start" }}>Current</span>}
                </div>
                <div>
                  <h2 style={{ fontSize: 26 }}>{job.organisation}</h2>
                  <div className="role">{job.role}</div>
                  {clean(job.summary) && <p className="summary">{job.summary}</p>}
                  {(resp.length > 0 || ach.length > 0) && (
                    <div className="job-cols">
                      {resp.length > 0 && (
                        <div>
                          <h3>Responsibilities</h3>
                          <ul>
                            {resp.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {ach.length > 0 && (
                        <div>
                          <h3>Selected achievements</h3>
                          <ul>
                            {ach.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                  {job.products.length > 0 && (
                    <div className="chips">
                      {job.products.map((p) => (
                        <span key={p} className="chip">
                          {p}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="cap-title">
        <div className="container">
          <SectionHead label="Capabilities & toolkit" title="Skills, organised" id="cap-title" />
          <Capabilities />
        </div>
      </section>

      <section className="section" aria-labelledby="edu-title">
        <div className="container">
          <SectionHead label="Education" title="Education & certifications" id="edu-title" />
          <div className="split">
            <div className="panel">
              <span className="label">Qualifications</span>
              <ul className="list-rows">
                {degrees.map((d) => (
                  <li key={d.qualification}>
                    <div className="t">{d.qualification}</div>
                    <div className="s">
                      {[clean(d.institution), clean(d.period)].filter(Boolean).join(" · ")}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <span className="label">Certifications</span>
              {education.certifications.length ? (
                <ul className="list-rows">
                  {(education.certifications as unknown as { name: string; issuer: string; year?: string }[]).map((c) => (
                    <li key={c.name}>
                      <div className="t">{c.name}</div>
                      <div className="s">{[c.issuer, c.year].filter(Boolean).join(" · ")}</div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">Professional certifications will be listed here as they are completed.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

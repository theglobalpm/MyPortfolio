import type { Metadata } from "next";
import { getCaseStudies, STATUS_DESCRIPTION, STATUS_LABEL, type ProjectStatus } from "@/lib/content";
import { CaseCard } from "@/components/CaseCard";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Product case studies: performance management, billing and payments, asset management, issue tracking and subscription activation.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const cases = getCaseStudies();
  const statuses: ProjectStatus[] = ["proposed", "in-progress", "tested", "released"];
  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="label">Case studies</span>
          <h1>Problems, decisions and delivery</h1>
          <p className="lead">
            Each case study follows one structure — context, problem, discovery, strategy, solution, business rules,
            delivery, testing and outcomes — so they can be compared side by side. Every project is labelled with its
            real status, and outcomes are only shown as achieved once they have been verified.
          </p>
        </div>
      </section>
      <section style={{ paddingBottom: 96 }}>
        <div className="container">
          <div className="case-list">
            {cases.map((cs, i) => (
              <CaseCard key={cs.slug} cs={cs} index={i} headingLevel={2} />
            ))}
          </div>
          <div className="panel mt-48">
            <span className="label">Status key</span>
            <ul className="list-rows">
              {statuses.map((s) => (
                <li key={s} className="row-between" style={{ justifyContent: "flex-start", gap: 20 }}>
                  <span style={{ minWidth: 150 }}>
                    <StatusBadge status={s} />
                  </span>
                  <span className="s" style={{ marginTop: 0 }}>
                    <span className="visually-hidden">{STATUS_LABEL[s]}: </span>
                    {STATUS_DESCRIPTION[s]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

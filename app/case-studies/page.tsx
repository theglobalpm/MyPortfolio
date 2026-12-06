import type { Metadata } from "next";
import { getCaseStudies } from "@/lib/content";
import { CaseCard } from "@/components/CaseCard";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Product case studies: performance management, billing and payments, asset management, issue tracking and subscription activation.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const cases = getCaseStudies();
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
        </div>
      </section>
    </>
  );
}

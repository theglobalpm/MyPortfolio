import type { Metadata } from "next";
import { thinking } from "@/lib/content";
import { SectionHead } from "@/components/SectionHead";
import { Methodology, MoreLink } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Product Thinking",
  description:
    "How I approach product discovery, problem definition, strategy, roadmaps, prioritisation, metrics, risk and decision-making.",
  alternates: { canonical: "/product-thinking" },
};

export default function ProductThinkingPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="label">Product thinking &amp; strategy</span>
          <h1>How I decide what to build</h1>
          <p className="lead">{thinking.intro}</p>
        </div>
      </section>

      <section style={{ paddingBottom: 32 }}>
        <div className="container">
          <div className="principles">
            {thinking.principles.map((p, i) => (
              <article key={p.title} className="principle">
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h2 style={{ fontSize: 20 }}>{p.title}</h2>
                <p>{p.body}</p>
                <div className="chips">
                  {p.areas.map((a) => (
                    <span key={a} className="chip">
                      {a}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="method-title">
        <div className="container">
          <SectionHead
            label="Delivery methodology"
            title="Discover → Measure"
            id="method-title"
            description="Six stages, each with concrete outputs. The stages overlap in practice — discovery continues during delivery — but each one has a clear question it must answer before the next is committed."
          />
          <Methodology />
          <MoreLink href="/case-studies">See the method applied in the case studies</MoreLink>
        </div>
      </section>
    </>
  );
}

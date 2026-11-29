import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { StatusBadge } from "./StatusBadge";
import { ArrowUpRight } from "./icons";

export function CaseCard({ cs, index, headingLevel = 3 }: { cs: CaseStudyMeta; index: number; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="case-card">
      <span className="case-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="case-main">
        <span className="label">{cs.domain}</span>
        <H>
          <Link href={`/case-studies/${cs.slug}`} className="stretched">
            {cs.title}
          </Link>
        </H>
        <p>{cs.summary}</p>
      </div>
      <div className="case-meta">
        <div>
          <StatusBadge status={cs.status} />
        </div>
        <div className="chips">
          {cs.focus.slice(0, 4).map((f) => (
            <span key={f} className="chip">
              {f}
            </span>
          ))}
          {cs.focus.length > 4 && <span className="chip">+{cs.focus.length - 4}</span>}
        </div>
      </div>
      <span className="case-arrow" aria-hidden="true">
        <ArrowUpRight />
      </span>
    </article>
  );
}

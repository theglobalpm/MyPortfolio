import Link from "next/link";
import { capabilities, clean, site, thinking } from "@/lib/content";
import { TrackedLink } from "./Tracked";
import { ArrowRight, ArrowUpRight, Download, Mail } from "./icons";

export function Methodology() {
  return (
    <ol className="method" aria-label="Product delivery methodology" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {thinking.methodology.map((m, i) => (
        <li key={m.step} className="method-step">
          <span className="n">{String(i + 1).padStart(2, "0")} / 06</span>
          <span className="method-progress" aria-hidden="true" />
          <h3>{m.step}</h3>
          <p>{m.summary}</p>
          <ul>
            {m.outputs.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function Capabilities() {
  return (
    <>
      <div className="cap-grid">
        {capabilities.categories.map((c) => (
          <div key={c.name} className="cap-card">
            <h3>{c.name}</h3>
            <ul>
              {c.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {capabilities.tools.length > 0 && (
        <div className="row-between mt-48">
          <span className="label">Toolkit</span>
          <div className="chips" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {(capabilities.tools as string[]).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export function ContactCTA({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  const linkedin = clean(site.linkedin);
  return (
    <div className="cta">
      <span className="label">Contact</span>
      <H style={{ marginTop: 18 }}>Have a product problem worth solving?</H>
      <p>
        I&apos;m open to {site.openTo.split(" · ").slice(0, 2).join(" and ")} roles, and to conversations about
        financial platforms, business systems and AI-enabled products.
      </p>
      <div className="hero-actions">
        <TrackedLink className="btn btn-primary" href={`mailto:${site.email}`} event="contact_click" eventData={{ channel: "email" }}>
          <Mail />
          Email me
        </TrackedLink>
        {linkedin && (
          <TrackedLink
            className="btn"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            event="linkedin_click"
          >
            LinkedIn
            <ArrowUpRight className="arrow" />
          </TrackedLink>
        )}
        {site.showCv && (
          <TrackedLink className="btn btn-ghost" href={site.cv.path} download event="cv_download" eventData={{ from: "cta" }}>
            <Download />
            Download CV
          </TrackedLink>
        )}
      </div>
    </div>
  );
}

export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: 40 }}>
      <Link href={href} className="btn btn-ghost">
        {children}
        <ArrowRight />
      </Link>
    </div>
  );
}

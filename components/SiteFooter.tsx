import Link from "next/link";
import { site } from "@/lib/content";
import { NAV } from "@/lib/nav";
import { TrackedLink } from "./Tracked";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="brand">
              <span>{site.name}</span>
            </div>
            <p className="muted" style={{ marginTop: 10, fontSize: 14, maxWidth: "40ch" }}>
              {site.title} · {site.location}
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            {site.showCv && (
              <TrackedLink href={site.cv.path} download event="cv_download" eventData={{ from: "footer" }}>
                Download CV
              </TrackedLink>
            )}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {site.name}
          </span>
          <span>Case studies describe my own work; confidential details are redacted or recreated.</span>
        </div>
      </div>
    </footer>
  );
}

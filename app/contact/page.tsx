import type { Metadata } from "next";
import { clean, site } from "@/lib/content";
import { ContactCTA } from "@/components/Blocks";
import { TrackedLink } from "@/components/Tracked";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about Product Manager, Product Owner and digital transformation opportunities.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const linkedin = clean(site.linkedin);
  const cvDate = new Date(site.cv.updated + "T00:00:00Z").toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <section className="page-head" style={{ paddingBottom: 96 }}>
      <div className="container">
        <ContactCTA headingLevel={1} />
        <div className="contact-grid">
          <TrackedLink className="contact-item" href={`mailto:${site.email}`} event="contact_click" eventData={{ channel: "email-card" }}>
            <span className="label">Email</span>
            <span className="v">{site.email}</span>
          </TrackedLink>
          {linkedin && (
            <TrackedLink className="contact-item" href={linkedin} target="_blank" rel="noopener noreferrer" event="linkedin_click">
              <span className="label">LinkedIn</span>
              <span className="v">{linkedin.replace(/^https?:\/\/(www\.)?/, "")}</span>
            </TrackedLink>
          )}
          {clean(site.location) && (
            <div className="contact-item">
              <span className="label">Location</span>
              <span className="v">{site.location}</span>
            </div>
          )}
          {site.showCv && (
            <TrackedLink className="contact-item" href={site.cv.path} download event="cv_download" eventData={{ from: "contact-card" }}>
              <span className="label">CV · PDF</span>
              <span className="v">Download — updated {cvDate}</span>
            </TrackedLink>
          )}
        </div>
      </div>
    </section>
  );
}

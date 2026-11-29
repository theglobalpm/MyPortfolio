import Link from "next/link";
import { ArrowLeft } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "60vh" }}>
      <div className="container">
        <span className="label">404</span>
        <h1>This page isn&apos;t on the roadmap.</h1>
        <p className="lead">The link may be out of date. The case studies are a good place to start.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft />
            Back home
          </Link>
          <Link href="/case-studies" className="btn">
            Case studies
          </Link>
        </div>
      </div>
    </section>
  );
}

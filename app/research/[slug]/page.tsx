import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getArticle, getArticles, site } from "@/lib/content";
import { ArrowLeft } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/research/${a.slug}` },
    openGraph: { title: a.title, description: a.summary, type: "article", publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    datePublished: a.date,
    description: a.summary,
    author: { "@type": "Person", name: site.name },
  };

  return (
    <>
      <section className="page-head">
        <div className="container" style={{ maxWidth: 900 }}>
          <nav className="breadcrumb label" aria-label="Breadcrumb">
            <Link href="/research">Research</Link>
            <span aria-hidden="true">/</span>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </nav>
          <h1 style={{ fontSize: "clamp(36px, 5.2vw, 60px)", maxWidth: "22ch" }}>{a.title}</h1>
          <p className="lead">{a.summary}</p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 24 }}>
            {a.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
            <span className="chip">{a.readingMinutes} min read</span>
          </div>
        </div>
      </section>
      <div className="container" style={{ maxWidth: 900, paddingBottom: 96 }}>
        <article className="prose" dangerouslySetInnerHTML={{ __html: a.html }} />
        <div style={{ marginTop: 64 }}>
          <Link href="/research" className="btn btn-ghost">
            <ArrowLeft />
            All writing
          </Link>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

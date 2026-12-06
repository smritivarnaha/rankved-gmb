import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { PlanInquiryForm } from "@/components/marketing/PlanInquiryForm";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Local Panda GMB Manager Blog`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      images: [
        {
          url: post.coverImage,
          width: 1280,
          height: 800,
          alt: post.coverAlt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    author: {
      "@type": "Organization",
      name: "Local Panda GMB Manager",
    },
    publisher: {
      "@type": "Organization",
      name: "Local Panda GMB Manager",
    },
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <PublicNav />

      <section className="lp-hero lp-hero-compact">
        <div className="lp-container-sm">
          <div className="lp-breadcrumb">
            <Link href="/features">Home</Link>
            <span>/</span>
            <Link href="/blog">Blog</Link>
            <span>/</span>
            <span style={{ color: "#0f172a" }}>{post.category}</span>
          </div>

          <div className="lp-blog-meta" style={{ marginBottom: 14 }}>
            <span className="lp-blog-tag">{post.category}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Calendar size={13} /> {post.publishedAt}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Clock size={13} /> {post.readTime}
            </span>
          </div>

          <h1 className="lp-h1 lp-h1-left" style={{ fontSize: "clamp(28px, 3.8vw, 42px)" }}>
            {post.title}
          </h1>
          <p className="lp-lead lp-lead-left">{post.excerpt}</p>
        </div>
      </section>

      <main className="lp-container-sm lp-section lp-stack-lg">
        {/* Featured Screenshot */}
        <div className="lp-screenshot-card">
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            width={1280}
            height={800}
            className="lp-screenshot-img"
          />
        </div>

        {/* Full Article Body */}
        <article className="lp-article-prose">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} style={{ marginTop: 12 }}>
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul style={{ marginTop: 14 }}>
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.callout && (
                <div className="lp-article-callout" style={{ marginTop: 16 }}>
                  {sec.callout}
                </div>
              )}
            </section>
          ))}
        </article>

        {/* Inline Plan Request Box */}
        <section className="lp-inquiry-box">
          <div>
            <div className="lp-pill" style={{ marginBottom: 12 }}>
              Start Automating Today
            </div>
            <h2 className="lp-h2" style={{ fontSize: 24 }}>
              Want This Workflow Running for Your Profiles?
            </h2>
            <p className="lp-section-sub" style={{ marginTop: 10 }}>
              Submit your name, phone number, and preferred Local Panda plan ($50, $70, or $99/month). We will help you connect your Google Business Profiles in minutes.
            </p>
            <div style={{ marginTop: 18 }}>
              <Link href="/blog" className="lp-read-more">
                <ArrowLeft size={14} /> Back to All Blog Articles
              </Link>
            </div>
          </div>
          <div className="lp-inquiry-box-form">
            <PlanInquiryForm
              defaultPlan={post.recommendedPlan}
              sourcePage={`/blog/${post.slug}`}
              submitLabel="Request This Plan"
            />
          </div>
        </section>

        {/* Related Articles */}
        <section>
          <h2 className="lp-h2 lp-mb-md" style={{ fontSize: 22 }}>
            More Guides From Local Panda GMB Manager
          </h2>
          <div className="lp-grid-2">
            {related.map((rel) => (
              <div key={rel.slug} className="lp-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <span className="lp-blog-tag">{rel.category}</span>
                  <h3 className="lp-card-title" style={{ marginTop: 10 }}>
                    <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                  </h3>
                  <p className="lp-card-text">{rel.excerpt}</p>
                </div>
                <Link href={`/blog/${rel.slug}`} className="lp-read-more">
                  Read Full Article <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

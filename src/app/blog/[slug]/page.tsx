import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar, RefreshCw, UserRound } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { PlanInquiryForm } from "@/components/marketing/PlanInquiryForm";
import {
  AUTHOR,
  AuthorBox,
  DataTable,
  ExpertQuote,
  KeyTakeaways,
  SourceList,
} from "@/components/marketing/EeatBlocks";
import { SOURCES, type SourceKey } from "@/lib/eeat-sources";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-data";

/** Matches [visible text](target) where target is src:sourceKey or an internal /path. */
const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const linkStyle = {
  color: "#1e40af",
  fontWeight: 500,
  textDecoration: "underline",
  textDecorationColor: "rgba(37, 99, 235, 0.35)",
  textUnderlineOffset: "3px",
} as const;

function resolveHref(target: string): string {
  if (target.startsWith("src:")) {
    const key = target.slice(4) as SourceKey;
    return SOURCES[key]?.url ?? "https://rankved.com/";
  }
  return target;
}

function renderInline(text: string, seenExternal?: Set<string>): ReactNode[] {
  const out: ReactNode[] = [];
  const re = new RegExp(INLINE_LINK.source, "g");
  let last = 0;
  let match: RegExpExecArray | null = re.exec(text);
  while (match !== null) {
    const [full, label, target] = match;
    if (match.index > last) out.push(text.slice(last, match.index));
    const href = resolveHref(target);
    if (href.startsWith("/")) {
      out.push(
        <Link key={`${match.index}-${href}`} href={href} style={linkStyle}>
          {label}
        </Link>
      );
    } else if (seenExternal && seenExternal.has(href)) {
      out.push(label);
    } else {
      seenExternal?.add(href);
      out.push(
        <a
          key={`${match.index}-${href}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          {label}
        </a>
      );
    }
    last = match.index + full.length;
    match = re.exec(text);
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function stripInline(text: string): string {
  return text.replace(new RegExp(INLINE_LINK.source, "g"), "$1");
}

/** Break long 3+ sentence paragraphs into crisp, scannable 2-sentence blocks without altering words. */
function breakIntoShortParagraphs(paragraphs: string[]): string[] {
  const result: string[] = [];
  for (const p of paragraphs) {
    const sentences = p.match(/[^.!?]+[.!?]+(?:\s+|$)/g);
    if (!sentences || sentences.length <= 2) {
      result.push(p);
      continue;
    }
    for (let i = 0; i < sentences.length; i += 2) {
      result.push(sentences.slice(i, i + 2).join("").trim());
    }
  }
  return result;
}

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
    authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.isoDate,
      modifiedTime: post.isoModified,
      authors: [AUTHOR.url],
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
    image: `https://gmb.rankved.com${post.coverImage}`,
    datePublished: post.isoDate,
    dateModified: post.isoModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://gmb.rankved.com/blog/${post.slug}`,
    },
    author: {
      "@type": "Person",
      name: "Sarthak Jain",
      url: "https://rankved.com/3-3-framework-sarthak-jain/",
      worksFor: {
        "@type": "Organization",
        name: "RankVed Healthcare Martech Agency",
        url: "https://rankved.com/",
      },
    },
    publisher: {
      "@type": "Organization",
      name: "Local Panda GMB Manager",
      url: "https://gmb.rankved.com",
      logo: {
        "@type": "ImageObject",
        url: "https://gmb.rankved.com/local-panda-logo.png",
      },
    },
  };

  const faqs = post.faqs ?? [];
  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: stripInline(f.a),
            },
          })),
        }
      : null;

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const seenExternal = new Set<string>();

  return (
    <div className="lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <PublicNav />

      <section className="lp-hero lp-hero-compact">
        <div className="lp-container-sm">
          <div className="lp-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blog">Blog</Link>
            <span>/</span>
            <span style={{ color: "#0f172a" }}>{post.category}</span>
          </div>

          <div className="lp-blog-meta" style={{ marginBottom: 14, flexWrap: "wrap" }}>
            <span className="lp-blog-tag">{post.category}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <UserRound size={13} /> By{" "}
              <a
                href={AUTHOR.url}
                target="_blank"
                rel="noopener author"
                style={{ color: "#2563eb", fontWeight: 600 }}
              >
                {post.author}
              </a>
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Calendar size={13} /> Published {post.publishedAt}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <RefreshCw size={13} /> Updated {post.updatedAt}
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

        {post.takeaways && post.takeaways.length > 0 && <KeyTakeaways points={post.takeaways} />}

        {/* Table of Contents */}
        <nav className="lp-toc-box" aria-label="Table of contents">
          <h5 className="lp-toc-title" style={{ margin: "0 0 12px" }}>
            In This Guide (Jump to Section)
          </h5>
          <div className="lp-toc-grid">
            {post.sections.map((sec, i) => (
              <a key={sec.heading} href={`#section-${i + 1}`} className="lp-toc-link">
                <span className="lp-toc-num">{String(i + 1).padStart(2, "0")}</span>
                <span>{sec.heading}</span>
              </a>
            ))}
            {faqs.length > 0 && (
              <a href="#faq-section" className="lp-toc-link">
                <span className="lp-toc-num">{String(post.sections.length + 1).padStart(2, "0")}</span>
                <span>Frequently Asked Questions</span>
              </a>
            )}
          </div>
        </nav>

        {/* Full Article Body */}
        <article className="lp-article-prose">
          {post.sections.map((sec, idx) => (
            <section
              key={sec.heading}
              id={`section-${idx + 1}`}
              style={{
                scrollMarginTop: 84,
                padding: idx % 2 === 1 ? "24px 26px" : "8px 0",
                borderRadius: idx % 2 === 1 ? 16 : 0,
                background: idx % 2 === 1 ? "#f8fafc" : "transparent",
                border: idx % 2 === 1 ? "1px solid #e2e8f0" : "none",
              }}
            >
              <h5>Section {String(idx + 1).padStart(2, "0")} &middot; {post.category}</h5>
              <h2>{sec.heading}</h2>
              {breakIntoShortParagraphs(sec.paragraphs).map((p, pIdx) => (
                <p key={`${idx}-${pIdx}`} style={{ marginTop: 12 }}>
                  {renderInline(p, seenExternal)}
                </p>
              ))}
              {sec.steps && (
                <div style={{ marginTop: 18 }}>
                  <h3>Step-by-Step Checklist</h3>
                  <ol>
                    {sec.steps.map((s) => (
                      <li key={s}>{renderInline(s, seenExternal)}</li>
                    ))}
                  </ol>
                </div>
              )}
              {sec.bullets && (
                <div style={{ marginTop: 18 }}>
                  <h3>Key Action Points</h3>
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b}>{renderInline(b, seenExternal)}</li>
                    ))}
                  </ul>
                </div>
              )}
              {sec.table && (
                <div style={{ marginTop: 20 }}>
                  <h3>Data &amp; Workflow Comparison</h3>
                  <DataTable
                    caption={sec.table.caption}
                    headers={sec.table.headers}
                    rows={sec.table.rows}
                    highlightCol={sec.table.highlightCol}
                  />
                </div>
              )}
              {sec.example && (
                <div className="lp-example-box" style={{ marginTop: 20 }}>
                  <h5 className="lp-example-label">{sec.example.label}</h5>
                  <h4>{sec.example.title}</h4>
                  {breakIntoShortParagraphs(sec.example.body).map((p, eIdx) => (
                    <p key={`${idx}-ex-${eIdx}`} style={{ marginTop: 10 }}>
                      {renderInline(p)}
                    </p>
                  ))}
                </div>
              )}
              {sec.quote && (
                <div style={{ marginTop: 20 }}>
                  <ExpertQuote quote={sec.quote} />
                </div>
              )}
              {sec.callout && (
                <div className="lp-article-callout" style={{ marginTop: 20 }}>
                  <h5 style={{ margin: "0 0 6px", color: "#1d4ed8" }}>Key Note</h5>
                  <div>{renderInline(sec.callout)}</div>
                </div>
              )}
            </section>
          ))}
        </article>

        {/* FAQ */}
        {faqs.length > 0 && (
          <section id="faq-section" style={{ scrollMarginTop: 84 }} aria-label="Frequently asked questions">
            <h5 className="lp-h5">Common Questions</h5>
            <h2 className="lp-h2 lp-mb-md" style={{ fontSize: 26 }}>
              Frequently Asked Questions
            </h2>
            <div className="lp-faq-list">
              {faqs.map((item, fIdx) => (
                <div key={item.q} className="lp-faq-item">
                  <h4 className="lp-faq-q">
                    {fIdx + 1}. {item.q}
                  </h4>
                  <p className="lp-faq-a">{renderInline(item.a)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Author and editorial review */}
        <AuthorBox
          label="Written by"
          updated={post.updatedAt}
          reviewNote="Reviewed against Google Business Profile policies and the cited research, December 2026"
        />

        {/* Sources */}
        <SourceList sources={post.sources} />

        <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.65 }}>
          Explore the{" "}
          <Link href="/features" style={linkStyle}>
            platform features
          </Link>
          , compare{" "}
          <Link href="/pricing" style={linkStyle}>
            $50 to $99 plans
          </Link>
          , read our{" "}
          <Link href="/guides" style={linkStyle}>
            step by step guides
          </Link>
          , or see how Local Panda GMB Manager stacks up in our{" "}
          <Link href="/compare" style={linkStyle}>
            tool comparisons
          </Link>
          .
        </p>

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

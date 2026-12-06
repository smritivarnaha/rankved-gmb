import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import { BLOG_POSTS } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog & Local SEO Playbooks | Local Panda GMB Manager",
  description:
    "In-depth guides and research-backed playbooks on automating Google Business Profile posts, geo-tagging images, safe AI review replies, recovering deleted reviews, and local rank tracking.",
  keywords: [
    "Local Panda GMB Manager blog",
    "Google Business Profile SEO blog",
    "how to automate Google Business Profile",
    "recover deleted Google reviews",
    "5x5 Google Maps rank grid guide",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Local Panda GMB Manager Blog: Local SEO & AI Automation Guides",
    description:
      "Read full-length playbooks on growing Google Business Profiles with geo-tagged posts, safe review drip replies, and WhatsApp reporting.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager Blog and Local SEO Playbooks",
      },
    ],
  },
};

export default function BlogIndexPage() {
  return (
    <div className="lp-page">
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <BookOpen size={13} /> Local SEO &amp; GBP Automation Blog
          </div>
          <h1 className="lp-h1">
            In-Depth Guides to Grow on{" "}
            <span className="lp-accent">Google Search &amp; Maps</span>
          </h1>
          <p className="lp-lead">
            Practical, research-backed articles written for clinic owners, local brands, and SEO agencies using Local Panda GMB Manager.
          </p>
        </div>
      </section>

      <main className="lp-container lp-section lp-stack-lg">
        <div className="lp-blog-grid">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="lp-blog-card">
              <div>
                <Link href={`/blog/${post.slug}`} className="lp-blog-thumb" style={{ display: "block" }}>
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                  />
                </Link>
                <div className="lp-blog-body">
                  <div>
                    <div className="lp-blog-meta">
                      <span className="lp-blog-tag">{post.category}</span>
                      <span>{post.publishedAt}</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                        <Clock size={12} /> {post.readTime}
                      </span>
                    </div>
                    <h2 className="lp-blog-title">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="lp-blog-excerpt">{post.excerpt}</p>
                  </div>

                  <div style={{ paddingTop: 10 }}>
                    <Link href={`/blog/${post.slug}`} className="lp-read-more">
                      Read Full Article <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="lp-cta-banner">
          <h2 className="lp-cta-title">Put These Local SEO Playbooks on Autopilot</h2>
          <p className="lp-cta-sub">
            Choose Starter ($50/mo), Growth ($70/mo), or Agency Pro ($99/mo) and let our team get your workspace ready.
          </p>
          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started With Local Panda <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/pricing" className="lp-btn lp-btn-ghost-dark">
              Compare All Plans
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

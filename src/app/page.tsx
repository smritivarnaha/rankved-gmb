import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Scale, ShieldCheck, Sparkles, CheckCircle2, ExternalLink } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import { BLOG_POSTS } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Local Panda GMB Manager | Automated AI Google Business Profile Software",
  description:
    "Local Panda GMB Manager by RankVed Healthcare Martech Agency helps clinics, local businesses, and agencies automate geo-tagged GBP posts, safe 3/day AI review replies, 5x5 map rank grids, and WhatsApp reporting.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Local Panda GMB Manager | AI Google Business Profile Automation",
    description:
      "Built by RankVed Healthcare Martech Agency for 110+ healthcare clients and local businesses. Automate GBP posts, review replies, rank grids, and WhatsApp reports.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager Dashboard Overview",
      },
    ],
  },
};

const RESEARCH_BENCHMARKS = [
  {
    stat: "46%",
    text: "of all Google searches have local intent, making Google Business Profile optimization essential for clinic and store discovery.",
    sourceLabel: "Think with Google",
    sourceUrl: "https://www.thinkwithgoogle.com/",
  },
  {
    stat: "88%",
    text: "of consumers are likely to choose a business that replies to all reviews, versus 47% for businesses that stay silent.",
    sourceLabel: "BrightLocal Review Survey",
    sourceUrl: "https://www.brightlocal.com/research/local-consumer-review-survey/",
  },
  {
    stat: "110+",
    text: "healthcare clinics and practices supported by RankVed Healthcare Martech Agency workflows powering Local Panda.",
    sourceLabel: "RankVed Martech",
    sourceUrl: "https://rankved.com/",
  },
  {
    stat: "3/Day",
    text: "safe review drip throttling per profile with automatic 1-2 star negative feedback holds to protect account trust.",
    sourceLabel: "GBP Policy Best Practices",
    sourceUrl: "https://support.google.com/business/answer/3038177",
  },
];

export default function HomePage() {
  return (
    <div className="lp-page">
      <PublicNav />

      {/* Hero */}
      <section className="lp-hero lp-text-center">
        <div className="lp-container">
          <div className="lp-pill">
            <Sparkles size={13} /> Built by RankVed Healthcare Martech Agency
          </div>

          <h1 className="lp-h1">
            Automate Every Google Business Profile With{" "}
            <span className="lp-accent">Local Panda GMB Manager</span>
          </h1>

          <p className="lp-lead">
            Schedule geo-tagged Google Business Profile posts, automate human-sounding AI review replies with safe 3/day drip throttling, back up deleted reviews for Google Support appeals, track 5x5 local map rank grids, and deliver WhatsApp client digests from one fast workspace.
          </p>

          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started From $50/mo <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/features" className="lp-btn lp-btn-outline">
              Explore All Features
            </Link>
            <Link href="/login" className="lp-btn lp-btn-text">
              Sign In to Dashboard &rarr;
            </Link>
          </div>

          <div className="lp-browser-frame">
            <div className="lp-browser-bar">
              <span className="lp-dot lp-dot-red" />
              <span className="lp-dot lp-dot-amber" />
              <span className="lp-dot lp-dot-green" />
              <span className="lp-browser-title">
                Local Panda GMB Manager: Multi-Location Command Centre
              </span>
            </div>
            <img
              src="/showcase/local-panda-gmb-manager-dashboard-overview.png"
              alt="Local Panda GMB Manager dashboard showing 18 synced Google Business Profiles, Content Timeline, and scheduled posts"
              width={1280}
              height={800}
              className="lp-screenshot-img"
            />
          </div>
        </div>
      </section>

      {/* E-E-A-T Research & Proof Strip with Outbound Citations */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Backed by Local Search Research and Real Agency Execution</h2>
            <p className="lp-section-sub">
              Every workflow inside Local Panda GMB Manager aligns with official{" "}
              <a
                href="https://developers.google.com/my-business"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
              >
                Google Business Profile API
              </a>{" "}
              standards and published local SEO benchmarks.
            </p>
          </div>

          <div className="lp-stats-grid">
            {RESEARCH_BENCHMARKS.map((item) => (
              <div key={item.stat} className="lp-stat-card">
                <div>
                  <div className="lp-stat-num">{item.stat}</div>
                  <p className="lp-stat-label">{item.text}</p>
                </div>
                <p className="lp-stat-source">
                  Source:{" "}
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#2563eb", textDecoration: "underline" }}
                  >
                    {item.sourceLabel}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Workflows Hub */}
      <section className="lp-section-sm">
        <div className="lp-container">
          <div className="lp-grid-3">
            <div className="lp-card">
              <div className="lp-card-icon">
                <ShieldCheck size={20} />
              </div>
              <h2 className="lp-card-title">Complete Platform Features</h2>
              <p className="lp-card-text">
                Deep dive into GPS EXIF geo-tagging, 48-hour duplicate guards, Review Drop Vault, 5x5 local map rank grids, and WhatsApp reporting.
              </p>
              <div style={{ marginTop: 14 }}>
                <Link href="/features" className="lp-read-more">
                  Explore Features <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lp-card">
              <div className="lp-card-icon">
                <Scale size={20} />
              </div>
              <h2 className="lp-card-title">Honest Tool Comparisons</h2>
              <p className="lp-card-text">
                Compare Local Panda GMB Manager ($50, $70, $99/mo) side by side against{" "}
                <Link href="/compare/local-panda-vs-grexa" style={{ color: "#2563eb", fontWeight: 600 }}>
                  Grexa AI
                </Link>
                ,{" "}
                <Link href="/compare/local-panda-vs-brightlocal" style={{ color: "#2563eb", fontWeight: 600 }}>
                  BrightLocal
                </Link>
                , and{" "}
                <Link href="/compare/local-panda-vs-birdeye" style={{ color: "#2563eb", fontWeight: 600 }}>
                  Birdeye
                </Link>
                .
              </p>
              <div style={{ marginTop: 14 }}>
                <Link href="/compare" className="lp-read-more">
                  Compare All Tools <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lp-card">
              <div className="lp-card-icon">
                <BookOpen size={20} />
              </div>
              <h2 className="lp-card-title">Step-by-Step Guides &amp; Pricing</h2>
              <p className="lp-card-text">
                Follow our visual{" "}
                <Link href="/guides" style={{ color: "#2563eb", fontWeight: 600 }}>
                  step-by-step playbooks
                </Link>{" "}
                or review flat monthly plans on our{" "}
                <Link href="/pricing" style={{ color: "#2563eb", fontWeight: 600 }}>
                  $50 / $70 / $99 pricing page
                </Link>
                .
              </p>
              <div style={{ marginTop: 14 }}>
                <Link href="/pricing" className="lp-read-more">
                  View Plans <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog Articles Hub (Direct 1-Click Crawl Links to Every Article) */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Latest Local SEO &amp; Google Business Profile Playbooks</h2>
            <p className="lp-section-sub">
              Practical guides written by the Local SEO team at{" "}
              <a
                href="https://rankved.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
              >
                RankVed Healthcare Martech Agency
              </a>
              .
            </p>
          </div>

          <div className="lp-grid-2">
            {BLOG_POSTS.map((post) => (
              <div key={post.slug} className="lp-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div className="lp-blog-meta">
                    <span className="lp-blog-tag">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="lp-card-title">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="lp-card-text">{post.excerpt}</p>
                </div>
                <Link href={`/blog/${post.slug}`} className="lp-read-more">
                  Read Full Article <ArrowRight size={14} />
                </Link>
              </div>
            ))}

            <div className="lp-card" style={{ background: "#f8fafc", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div>
                <div className="lp-blog-meta">
                  <span className="lp-blog-tag">About &amp; Support</span>
                </div>
                <h3 className="lp-card-title">Why 110+ Healthcare Clinics Trust Local Panda</h3>
                <p className="lp-card-text">
                  Read our story on{" "}
                  <Link href="/about" style={{ color: "#2563eb", fontWeight: 600 }}>
                    About Us
                  </Link>{" "}
                  or reach out directly on our{" "}
                  <Link href="/contact" style={{ color: "#2563eb", fontWeight: 600 }}>
                    Contact &amp; Plan Onboarding
                  </Link>{" "}
                  page.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <Link href="/about" className="lp-read-more">
                  Read Our Story <ArrowRight size={14} />
                </Link>
                <Link href="/contact" className="lp-read-more">
                  Contact Team <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="lp-container-md">
        <div className="lp-cta-banner">
          <h2 className="lp-cta-title">Start Growing Your Google Business Profiles Today</h2>
          <p className="lp-cta-sub">
            Choose Starter ($50/mo), Growth ($70/mo), or Agency Pro ($99/mo) with official Google API sync and zero enterprise lock-in.
          </p>
          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started Now <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/blog" className="lp-btn lp-btn-ghost-dark">
              Read All Blog Articles
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

import Link from "next/link";
import { CheckCircle2, ArrowRight, Scale, Sparkles } from "lucide-react";
import { PublicNav } from "./PublicNav";
import { PublicFooter } from "./PublicFooter";
import { GetStartedButton } from "./PlanInquiryContext";

export interface ComparisonRow {
  category: string;
  localPanda: string;
  competitor: string;
}

export interface ComparisonPageConfig {
  slug: string;
  competitorName: string;
  badgeText: string;
  headline: string;
  subheadline: string;
  quickVerdict: string;
  whereLocalPandaWins: string[];
  whereCompetitorFits: string[];
  rows: ComparisonRow[];
  screenshotUrl: string;
  screenshotAlt: string;
  screenshotCaption: string;
  researchNote: string;
  faqs: { q: string; a: string }[];
}

export function ComparisonTemplate({ config }: { config: ComparisonPageConfig }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Local Panda GMB Manager", item: "/features" },
      { "@type": "ListItem", position: 2, name: "Compare", item: "/compare" },
      {
        "@type": "ListItem",
        position: 3,
        name: `Local Panda vs ${config.competitorName}`,
        item: `/compare/${config.slug}`,
      },
    ],
  };

  return (
    <div className="lp-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PublicNav />

      {/* Hero */}
      <section className="lp-hero lp-hero-compact">
        <div className="lp-container-md">
          <div className="lp-breadcrumb">
            <Link href="/features">Home</Link>
            <span>/</span>
            <Link href="/compare">Compare</Link>
            <span>/</span>
            <span style={{ color: "#0f172a" }}>Local Panda vs {config.competitorName}</span>
          </div>

          <div className="lp-pill">
            <Scale size={13} /> {config.badgeText}
          </div>

          <h1 className="lp-h1 lp-h1-left">{config.headline}</h1>
          <p className="lp-lead lp-lead-left">{config.subheadline}</p>

          <div className="lp-verdict-box">
            <div className="lp-verdict-label">
              <Sparkles size={13} /> Quick Verdict
            </div>
            <p style={{ fontSize: 15, color: "#1e293b", lineHeight: 1.65 }}>{config.quickVerdict}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="lp-container-md lp-section lp-stack-lg">
        {/* Side-by-Side Comparison Table */}
        <section>
          <h2 className="lp-h2 lp-mb-md">
            Side-by-Side Comparison: Local Panda GMB Manager vs {config.competitorName}
          </h2>
          <div className="lp-table-wrap">
            <table className="lp-table">
              <thead>
                <tr>
                  <th style={{ width: "24%" }}>Capability</th>
                  <th style={{ width: "38%" }} className="lp-col-highlight">
                    <span className="lp-table-brand-cell">
                      <img
                        src="/local-panda-icon.png"
                        alt="Local Panda"
                        width={20}
                        height={20}
                        style={{ width: 20, height: 20, objectFit: "contain" }}
                      />
                      Local Panda GMB Manager
                    </span>
                  </th>
                  <th style={{ width: "38%" }}>{config.competitorName}</th>
                </tr>
              </thead>
              <tbody>
                {config.rows.map((row) => (
                  <tr key={row.category}>
                    <td style={{ fontWeight: 600, color: "#0f172a" }}>{row.category}</td>
                    <td className="lp-col-highlight">{row.localPanda}</td>
                    <td style={{ color: "#475569" }}>{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honest Fit Breakdown */}
        <section className="lp-grid-2">
          <div className="lp-fit-card-primary">
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#020617", marginBottom: 16 }}>
              Choose Local Panda GMB Manager If You Want
            </h2>
            <ul className="lp-checklist">
              {config.whereLocalPandaWins.map((item) => (
                <li key={item} className="lp-checklist-item">
                  <CheckCircle2 size={17} className="lp-icon-blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lp-fit-card-neutral">
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#020617", marginBottom: 16 }}>
              When {config.competitorName} May Be a Better Fit
            </h2>
            <ul className="lp-checklist">
              {config.whereCompetitorFits.map((item) => (
                <li key={item} className="lp-checklist-item">
                  <CheckCircle2 size={17} className="lp-icon-muted" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visual Product Proof */}
        <section>
          <h2 className="lp-h2" style={{ marginBottom: 10 }}>
            Inside Local Panda GMB Manager
          </h2>
          <p style={{ fontSize: 14.5, color: "#475569", marginBottom: 20 }}>
            {config.screenshotCaption}
          </p>
          <div className="lp-screenshot-card">
            <img
              src={config.screenshotUrl}
              alt={config.screenshotAlt}
              width={1280}
              height={800}
              loading="lazy"
              className="lp-screenshot-img"
            />
          </div>
          <div className="lp-note-box">
            <strong>External Local SEO Context:</strong> {config.researchNote}{" "}
            See primary research from{" "}
            <a
              href="https://www.brightlocal.com/research/local-consumer-review-survey/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
            >
              BrightLocal
            </a>
            ,{" "}
            <a
              href="https://whitespark.ca/local-search-ranking-factors/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
            >
              Whitespark
            </a>
            , and{" "}
            <a
              href="https://developers.google.com/my-business"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
            >
              Google Business Profile API Documentation
            </a>
            . Also explore our{" "}
            <Link href="/blog" style={{ color: "#2563eb", fontWeight: 600 }}>Local SEO Blog</Link>{" "}
            and{" "}
            <Link href="/about" style={{ color: "#2563eb", fontWeight: 600 }}>RankVed Agency Story</Link>.
          </div>
        </section>

        {/* FAQs */}
        <section>
          <h2 className="lp-h2 lp-mb-md">Frequently Asked Questions</h2>
          <div className="lp-faq-list">
            {config.faqs.map((faq) => (
              <div key={faq.q} className="lp-faq-item">
                <h3 className="lp-faq-q">{faq.q}</h3>
                <p className="lp-faq-a">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="lp-cta-banner-row">
          <div>
            <h2 className="lp-cta-title">Switch to Flat, Predictable GBP Automation</h2>
            <p className="lp-cta-sub">
              Manage 5, 15, or 50 Google Business Profiles with Local Panda GMB Manager starting at $50/month.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started With Local Panda <ArrowRight size={15} />
            </GetStartedButton>
            <Link href="/pricing" className="lp-btn lp-btn-ghost-dark">
              View Pricing
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

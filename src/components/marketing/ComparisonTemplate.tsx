import Link from "next/link";
import { CheckCircle2, ArrowRight, Scale, Sparkles } from "lucide-react";
import { PublicNav } from "./PublicNav";
import { PublicFooter } from "./PublicFooter";
import { GetStartedButton } from "./PlanInquiryContext";
import { AuthorBox, ExpertQuote, SourceList, KeyTakeaways, DataTable } from "./EeatBlocks";
import { pickSources, SOURCES, type SourceKey } from "@/lib/eeat-sources";

const SITE_URL = "https://gmb.rankved.com";

export interface ComparisonRow {
  category: string;
  localPanda: string;
  competitor: string;
}

export interface ComparisonDeepDive {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Source keys rendered as clickable citations under the section. */
  sourceKeys?: SourceKey[];
}

export interface ComparisonUseCase {
  /** Label shown in the example box, for example "Example scenario" or "Use case". */
  label: string;
  title: string;
  body: string;
  recommendation: string;
}

export interface ComparisonPageConfig {
  slug: string;
  competitorName: string;
  badgeText: string;
  headline: string;
  subheadline: string;
  quickVerdict: string;
  keyTakeaways: string[];
  methodology: {
    reviewedOn: string;
    paragraphs: string[];
    bullets: string[];
  };
  whereLocalPandaWins: string[];
  whereCompetitorFits: string[];
  competitorBetterChoice: {
    intro: string;
    paragraphs: string[];
  };
  rows: ComparisonRow[];
  deepDive: ComparisonDeepDive[];
  pricingTable: {
    caption: string;
    intro: string;
    headers: string[];
    rows: string[][];
    footnote: string;
  };
  expertQuote: string;
  useCases: ComparisonUseCase[];
  screenshotUrl: string;
  screenshotAlt: string;
  screenshotCaption: string;
  researchNote: string;
  migrationIntro: string;
  migrationSteps: string[];
  futureAngle: ComparisonDeepDive;
  faqs: { q: string; a: string }[];
  sourceKeys: SourceKey[];
}

function SourceInline({ keys }: { keys?: SourceKey[] }) {
  if (!keys || keys.length === 0) return null;
  return (
    <p style={{ fontSize: 13, color: "#64748b" }}>
      Sources:{" "}
      {keys.map((k, i) => (
        <span key={k}>
          <a href={SOURCES[k].url} target="_blank" rel="noopener noreferrer">
            {SOURCES[k].label}
          </a>
          {i < keys.length - 1 ? "; " : ""}
        </span>
      ))}
    </p>
  );
}

function splitShort(paragraphs: string[]): string[] {
  const out: string[] = [];
  for (const p of paragraphs) {
    const s = p.match(/[^.!?]+[.!?]+(?:\s+|$)/g);
    if (!s || s.length <= 2) {
      out.push(p);
    } else {
      for (let i = 0; i < s.length; i += 2) {
        out.push(s.slice(i, i + 2).join("").trim());
      }
    }
  }
  return out;
}

function DeepDiveBlock({ section, index = 0 }: { section: ComparisonDeepDive; index?: number }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: "20px 22px",
        borderRadius: 14,
        background: index % 2 === 0 ? "#ffffff" : "#f8fafc",
        border: "1px solid #e2e8f0",
      }}
    >
      <h5>Deep Dive {String(index + 1).padStart(2, "0")}</h5>
      <h3 style={{ marginTop: 2 }}>{section.heading}</h3>
      {splitShort(section.paragraphs).map((p, i) => (
        <p key={`${index}-${i}`}>{p}</p>
      ))}
      {section.bullets && section.bullets.length > 0 && (
        <div>
          <h4>Key Differences</h4>
          <ul>
            {section.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      )}
      <SourceInline keys={section.sourceKeys} />
    </div>
  );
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
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
      {
        "@type": "ListItem",
        position: 3,
        name: `Local Panda vs ${config.competitorName}`,
        item: `${SITE_URL}/compare/${config.slug}`,
      },
    ],
  };

  const otherComparisons = [
    { slug: "local-panda-vs-grexa", name: "Grexa AI" },
    { slug: "local-panda-vs-brightlocal", name: "BrightLocal" },
    { slug: "local-panda-vs-birdeye", name: "Birdeye" },
  ].filter((c) => c.slug !== config.slug);

  return (
    <div className="lp-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PublicNav />

      {/* Hero */}
      <section className="lp-hero lp-hero-compact">
        <div className="lp-container-md">
          <div className="lp-breadcrumb">
            <Link href="/">Home</Link>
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
        <KeyTakeaways points={config.keyTakeaways} />

        {/* Table of Contents */}
        <nav className="lp-toc-box" aria-label="Comparison sections">
          <h5 className="lp-toc-title" style={{ margin: "0 0 12px" }}>
            On This Page (Jump to Section)
          </h5>
          <div className="lp-toc-grid">
            <a href="#cmp-table" className="lp-toc-link"><span className="lp-toc-num">01</span><span>Side-by-Side Comparison Table</span></a>
            <a href="#cmp-fit" className="lp-toc-link"><span className="lp-toc-num">02</span><span>Which Tool Fits Your Team</span></a>
            <a href="#cmp-deepdive" className="lp-toc-link"><span className="lp-toc-num">03</span><span>Feature Deep Dive</span></a>
            <a href="#cmp-pricing" className="lp-toc-link"><span className="lp-toc-num">04</span><span>Pricing as You Scale</span></a>
            <a href="#cmp-scenarios" className="lp-toc-link"><span className="lp-toc-num">05</span><span>Example Scenarios</span></a>
            <a href="#cmp-migration" className="lp-toc-link"><span className="lp-toc-num">06</span><span>How to Switch &amp; FAQs</span></a>
          </div>
        </nav>

        {/* Methodology */}
        <section className="lp-prose-block">
          <h5>Section 01 &middot; Methodology</h5>
          <h2>How We Compared Local Panda GMB Manager and {config.competitorName}</h2>
          <p>
            <strong>Last reviewed: {config.methodology.reviewedOn}.</strong> This page is written by the team that
            builds Local Panda GMB Manager, so read it knowing we have a stake in the outcome. To keep it useful, we
            describe {config.competitorName} only from publicly listed information at the time of writing, we label
            anything we could not confirm, and we include a section on when {config.competitorName} is the better
            choice. Plans, features, and prices change often, so check the vendor&apos;s site for current pricing
            before you sign anything.
          </p>
          {config.methodology.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul>
            {config.methodology.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        {/* Side-by-Side Comparison Table */}
        <section id="cmp-table" style={{ scrollMarginTop: 84 }}>
          <h5 className="lp-h5">Section 02 &middot; Feature Matrix</h5>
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
          <p style={{ fontSize: 13, color: "#64748b", marginTop: 10 }}>
            {config.competitorName} column based on publicly listed information at the time of writing. Feature names
            and plan inclusions may have changed since our last review.
          </p>
        </section>

        {/* Honest Fit Breakdown */}
        <section id="cmp-fit" style={{ scrollMarginTop: 84 }} className="lp-grid-2">
          <div className="lp-fit-card-primary">
            <h5 className="lp-h5">Best Fit: Local Panda</h5>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "#020617", marginBottom: 16 }}>
              Choose Local Panda GMB Manager If You Want
            </h3>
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
            <h5 className="lp-h5" style={{ color: "#475569" }}>Best Fit: {config.competitorName}</h5>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "#020617", marginBottom: 16 }}>
              When {config.competitorName} May Be a Better Fit
            </h3>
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

        {/* When the competitor is the better choice */}
        <section className="lp-prose-block">
          <h2>When {config.competitorName} Is the Better Choice</h2>
          <p>{config.competitorBetterChoice.intro}</p>
          {config.competitorBetterChoice.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        {/* Deep dive */}
        <section id="cmp-deepdive" style={{ scrollMarginTop: 84 }} className="lp-prose-block">
          <h5>Section 03 &middot; Daily Workflow Breakdown</h5>
          <h2>Feature Deep Dive: Where the Two Tools Differ in Daily Work</h2>
          {config.deepDive.map((section, idx) => (
            <DeepDiveBlock key={section.heading} section={section} index={idx} />
          ))}
        </section>

        {/* Pricing */}
        <section id="cmp-pricing" style={{ scrollMarginTop: 84 }}>
          <h5 className="lp-h5">Section 04 &middot; Cost Scaling</h5>
          <h2 className="lp-h2" style={{ marginBottom: 10 }}>
            Pricing Compared: What You Pay as You Add Locations
          </h2>
          <p style={{ fontSize: 14.5, color: "#475569", marginBottom: 20 }}>{config.pricingTable.intro}</p>
          <DataTable
            caption={config.pricingTable.caption}
            headers={config.pricingTable.headers}
            rows={config.pricingTable.rows}
            highlightCol={1}
          />
          <p style={{ fontSize: 13, color: "#64748b", marginTop: 10 }}>
            {config.pricingTable.footnote} Local Panda GMB Manager prices are our own published rates: Starter $50 per
            month for up to 5 profiles, Growth $70 per month for up to 15 profiles, and Agency Pro $99 per month for up
            to 50 profiles. See the full breakdown on our <Link href="/pricing">pricing page</Link>.
          </p>
        </section>

        <ExpertQuote quote={config.expertQuote} />

        {/* Use cases */}
        <section id="cmp-scenarios" style={{ scrollMarginTop: 84 }}>
          <h5 className="lp-h5">Section 05 &middot; Real-World Fit</h5>
          <h2 className="lp-h2 lp-mb-md">Example Scenarios: Which Tool Fits Which Team</h2>
          <p style={{ fontSize: 14.5, color: "#475569", marginBottom: 20 }}>
            The scenarios below are illustrations built from the kinds of accounts we see, not case studies of named
            clients. Use them to test your own situation against each tool.
          </p>
          <div className="lp-stack-lg" style={{ gap: 20 }}>
            {config.useCases.map((u) => (
              <div key={u.title} className="lp-example-box">
                <h5 className="lp-example-label">{u.label}</h5>
                <h4 style={{ fontSize: 17, fontWeight: 700, color: "#020617", margin: "6px 0 8px" }}>{u.title}</h4>
                <p style={{ fontSize: 14.5, color: "#334155", lineHeight: 1.65 }}>{u.body}</p>
                <p style={{ fontSize: 14.5, color: "#0f172a", lineHeight: 1.65, marginTop: 8 }}>
                  <strong>Our read:</strong> {u.recommendation}
                </p>
              </div>
            ))}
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
            <strong>External local SEO context:</strong> {config.researchNote}{" "}
            See the primary research from{" "}
            <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
              BrightLocal
            </a>
            ,{" "}
            <a href={SOURCES.whitesparkLsrf.url} target="_blank" rel="noopener noreferrer">
              Whitespark
            </a>
            , and the{" "}
            <a href={SOURCES.gbpApi.url} target="_blank" rel="noopener noreferrer">
              Google Business Profile API documentation
            </a>
            . For hands on walkthroughs, browse the <Link href="/guides">guides</Link>, the{" "}
            <Link href="/blog">local SEO blog</Link>, and the <Link href="/about">RankVed agency story</Link>.
          </div>
        </section>

        {/* What every plan includes (shared) */}
        <section className="lp-prose-block">
          <h2>What Local Panda GMB Manager Does Day to Day</h2>
          <p>
            Local Panda GMB Manager started as the internal tool{" "}
            <a href={SOURCES.rankved.url} target="_blank" rel="noopener noreferrer">
              RankVed Healthcare Martech Agency
            </a>{" "}
            used to run Google Business Profiles for its 110+ healthcare clients. It was opened to other agencies and
            local businesses once the workflow held up across that client base. The tool connects through official
            Google OAuth and the{" "}
            <a href={SOURCES.gbpApi.url} target="_blank" rel="noopener noreferrer">
              Business Profile API
            </a>
            , so nothing relies on screen scraping or shared passwords. The core jobs it handles:
          </p>
          <ul>
            <li>
              Posting: AI Post Studio, bulk CSV import of post text and focus keyword, automatic compression to about
              160 KB JPEG, SEO filenames, GPS EXIF geo-tagging, and cadences from daily to weekly. See{" "}
              <Link href="/blog/how-to-automate-google-business-profile-posts-with-geo-tagging">
                our geo-tagging post guide
              </Link>
              .
            </li>
            <li>
              Policy checks: GBP Policy Guard flags phone numbers and URLs in post text, and a 48 hour duplicate guard
              stops the same post from going out twice.
            </li>
            <li>
              Reviews: a Review Centre with 1-click templates and AI Reply, a safe drip queue capped at 3 replies per
              day per profile with randomized delays, and a hold on 1 and 2 star reviews until a person reads them.
              Read the{" "}
              <Link href="/blog/ai-google-review-replies-safe-drip-throttling-guide">drip throttling guide</Link>.
            </li>
            <li>
              Review backup: the Review Drop Vault keeps a permanent copy of every review, detects when Google returns
              a 404, and moves removed reviews into a Removed Reviews view with copyable appeal evidence. See{" "}
              <Link href="/blog/how-to-recover-deleted-google-reviews-appeal-guide">the appeal guide</Link>.
            </li>
            <li>
              Measurement: a Performance dashboard on the official Performance API, plus a 5x5 rank grid with 25 GPS
              checkpoints explained in{" "}
              <Link href="/blog/google-maps-local-3-pack-rank-grid-guide">our rank grid guide</Link>.
            </li>
            <li>
              Reporting: white label monthly PDFs and WhatsApp alerts and weekly digests in English, Hindi, or
              Hinglish, covered in{" "}
              <Link href="/blog/whatsapp-automated-gbp-reporting-for-agencies">the WhatsApp reporting post</Link>.
            </li>
          </ul>
          <p>
            The full list lives on the <Link href="/features">features page</Link>.
          </p>
        </section>

        {/* Migration */}
        <section id="cmp-migration" style={{ scrollMarginTop: 84 }} className="lp-prose-block">
          <h5>Section 06 &middot; Switching Checklist</h5>
          <h2>How to Switch From {config.competitorName} or Run Both</h2>
          <p>{config.migrationIntro}</p>
          <ol>
            {config.migrationSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>
            Connecting a profile to a new tool does not change its rankings by itself. What changes rankings is what
            you then publish and how you handle reviews, so keep posting and replying through the switch rather than
            pausing for a few weeks.
          </p>
        </section>

        {/* 2026 to 2027 angle */}
        <section className="lp-prose-block">
          <h2>What Changed in 2026 and What to Plan for in 2027</h2>
          <DeepDiveBlock section={config.futureAngle} />
        </section>

        {/* Shared buyer questions */}
        <section className="lp-prose-block">
          <h2>Questions to Ask Before You Commit to Any GBP Tool</h2>
          <ul>
            <li>What does the bill look like at your current location count, and at double that count?</li>
            <li>Which features sit behind a higher tier, and which ones are paid add-ons?</li>
            <li>Is there an annual contract, and what is the notice period to cancel?</li>
            <li>Does the tool connect through official Google OAuth, and can clients revoke access themselves?</li>
            <li>How are AI review replies paced, and can negative reviews be held for a person to answer?</li>
            <li>If a genuine review disappears, does the tool keep a copy you can use in an appeal?</li>
            <li>Can you export your data if you leave?</li>
          </ul>
          <p>
            Our <Link href="/compare">comparison hub</Link> has a longer buyer checklist. You can also compare Local
            Panda GMB Manager with{" "}
            {otherComparisons.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/compare/${c.slug}`}>{c.name}</Link>
                {i < otherComparisons.length - 1 ? " and " : ""}
              </span>
            ))}
            , or <Link href="/contact">contact our team</Link> with a question about your setup.
          </p>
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
            <h2 className="lp-cta-title">Try Flat, Predictable GBP Automation</h2>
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

        <AuthorBox
          label="Written by"
          reviewNote="Reviewed against Google Business Profile policies and public vendor information, December 2026"
        />

        <SourceList sources={pickSources(config.sourceKeys)} />
      </main>

      <PublicFooter />
    </div>
  );
}

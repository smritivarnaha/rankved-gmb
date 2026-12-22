import Link from "next/link";
import type { Metadata } from "next";
import {
  CalendarDays,
  MessageSquare,
  ShieldCheck,
  MapPin,
  BarChart3,
  Bot,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  FileDown,
  Zap,
} from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";

export const metadata: Metadata = {
  title: "Features | Local Panda GMB Manager (AI Google Business Profile Automation)",
  description:
    "Explore how Local Panda GMB Manager automates Google Business Profile posts, geo-tagged photos, AI review replies, spam drop protection, local rank grids, and WhatsApp client digests.",
  keywords: [
    "Local Panda GMB Manager",
    "Google Business Profile automation",
    "AI GMB manager",
    "Google Business Profile post scheduler",
    "AI review auto reply software",
    "local SEO agency tool",
    "Google Maps rank grid tracker",
  ],
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    title: "Local Panda GMB Manager Features: AI Growth Engine for Google Business Profile",
    description:
      "Automate geo-tagged GBP posts, crisp AI review replies with safe daily throttling, review backup vaults, rank tracking, and WhatsApp reporting from one dashboard.",
    url: "/features",
    type: "website",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager multi-location Google Business Profile dashboard overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Local Panda GMB Manager Features",
    description:
      "AI-powered Google Business Profile scheduling, review automation, rank tracking, and client reporting.",
    images: ["/showcase/local-panda-gmb-manager-dashboard-overview.png"],
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Local Panda GMB Manager",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "AI-powered Google Business Profile management platform for local businesses, clinics, and marketing agencies.",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "50",
    highPrice: "99",
    offerCount: "3",
  },
  featureList: [
    "Automated Google Business Profile post scheduling and bulk CSV import",
    "GPS Geo-EXIF tagging and SEO filename optimization for uploaded photos",
    "AI and crisp template review auto-replies with safe 3 replies per day drip throttling",
    "Permanent review protection vault with Google Support appeal evidence",
    "5x5 Google Maps local rank grid tracking and search keyword analytics",
    "WhatsApp AI client reporting agent and white-label monthly PDF reports",
  ],
};

const RESEARCH_STATS = [
  {
    stat: "46%",
    label: "of all Google searches have local intent",
    source: "Local Search Industry Benchmarks (Think with Google)",
    url: "https://www.thinkwithgoogle.com/",
  },
  {
    stat: "88%",
    label: "of consumers choose businesses that reply to all reviews (vs 47% for no replies)",
    source: "BrightLocal Local Consumer Review Survey",
    url: "https://www.brightlocal.com/research/local-consumer-review-survey/",
  },
  {
    stat: "126%",
    label: "more traffic and 93% more actions go to Google Local 3-Pack listings",
    source: "Whitespark Local Search Ranking Factors",
    url: "https://whitespark.ca/local-search-ranking-factors/",
  },
  {
    stat: "76%",
    label: "of smartphone local searchers visit a related business within 24 hours",
    source: "Think with Google Mobile Research",
    url: "https://www.thinkwithgoogle.com/",
  },
];

const FEATURE_BLOCKS = [
  {
    badge: "AI Post Studio & Geo-SEO",
    title: "Schedule 30 Days of Geo-Tagged GBP Posts in Minutes",
    description:
      "Consistent Google updates signal freshness and give high-intent searchers an immediate reason to call or book. Local Panda GMB Manager pairs fast AI drafting with automatic image compression, custom SEO filenames, and embedded GPS EXIF coordinates so every post lands crisp and fast.",
    points: [
      "Built-in GBP policy check warns before phone numbers or prohibited links cause Google rejections.",
      "48-hour duplicate content guard stops accidental double posting across active profiles.",
      "Bulk CSV import turns a full content calendar into ready-to-schedule drafts in one upload.",
      "Sitemap URL autocomplete fills your Book, Order, or Learn More CTA links without copy-paste errors.",
    ],
    image: "/showcase/local-panda-gmb-ai-post-scheduler-geo-tagging.png",
    alt: "Local Panda GMB Manager AI post composer showing GPS geo-tagging, SEO filename keyword, and scheduling calendar",
    icon: CalendarDays,
  },
  {
    badge: "Reputation & Spam Defense",
    title: "Human-Sounding AI Review Replies With Safe Daily Drip Throttling",
    description:
      "BrightLocal research shows 97% of consumers read local reviews, and 58% actually prefer well-crafted AI responses over rushed manual replies. Local Panda lets you respond in one click using sentiment-matched crisp templates or full AI personalization, while keeping every review permanently backed up.",
    points: [
      "Safe 3 replies per day drip queue spreads responses naturally to protect account trust.",
      "Hold 1-star and 2-star reviews in Pending automatically for sensitive human escalation.",
      "Individual doctor and clinic brand phrasing adapts replies to solo practitioners or multi-doctor centers.",
      "Automatic Review Drop Vault backs up every review and builds 1-click Google Support appeal evidence if spam filters delete legitimate feedback.",
    ],
    image: "/showcase/local-panda-gmb-review-centre-auto-reply.png",
    alt: "Local Panda GMB Manager Review Centre with 1-click crisp templates, AI reply generator, drip queue, and removed review vault",
    icon: MessageSquare,
  },
  {
    badge: "Analytics & Local Pack Tracking",
    title: "See Real Calls, Top Search Queries, and Hyperlocal Map Rankings",
    description:
      "Whitespark Local Search Ranking Factors consistently show that primary categories, steady review velocity, and profile activity drive Local Pack positions. Local Panda connects straight to the official Google Business Profile Performance API so you track real business outcomes instead of vanity numbers.",
    points: [
      "Track desktop and mobile Search impressions, Maps impressions, call clicks, and direction requests.",
      "Discover the exact local search keywords patients and buyers typed before finding your listing.",
      "Run visual 5x5 Google Maps local rank grids to spot neighborhoods where competitors outrank you.",
      "Export clean, branded Monthly PDF Reports with custom date ranges, live posts, reviews, and keywords.",
    ],
    image: "/showcase/local-panda-gmb-performance-local-rank-grid.png",
    alt: "Local Panda GMB Manager performance analytics dashboard displaying Search and Maps views, top search queries, and 5x5 Google Maps rank grid",
    icon: BarChart3,
  },
  {
    badge: "Client Communication Automation",
    title: "Keep Clients Informed Automatically With a WhatsApp AI Agent",
    description:
      "Agency retention drops when clients forget the work happening behind the scenes. Local Panda GMB Manager sends instant WhatsApp confirmations when posts go live, alerts owners on new reviews, and delivers weekly performance digests automatically.",
    points: [
      "Scheduled weekly or daily WhatsApp digests summarize views, calls, directions, and review wins.",
      "Supports English, Hindi, and Hinglish messaging tones tailored to each client.",
      "Instant review alert notifications help clinic and store owners celebrate 5-star feedback immediately.",
      "Clients can ask follow-up questions in WhatsApp using each profile's saved knowledge base.",
    ],
    image: "/showcase/local-panda-gmb-whatsapp-ai-agent-reports.png",
    alt: "Local Panda GMB Manager WhatsApp AI client reporting agent showing automated weekly performance digest and alert triggers",
    icon: Bot,
  },
];

const AGENCY_CAPABILITIES = [
  {
    icon: Layers,
    title: "Multi-Account Google OAuth",
    desc: "Manage profiles spread across multiple client Gmail accounts in one unified workspace with automatic token refresh.",
  },
  {
    icon: ShieldCheck,
    title: "Role Permissions & Approvals",
    desc: "Assign team members to specific clients, restrict direct publishing if needed, and keep full audit control.",
  },
  {
    icon: Zap,
    title: "Instant Ctrl+K Navigation & Fast Media",
    desc: "Jump straight to any doctor, clinic, or store in milliseconds with automatic WebP thumbnails and instant draft previews.",
  },
  {
    icon: FileDown,
    title: "White-Label Monthly PDF Reports",
    desc: "Generate clean print-ready client reports featuring published posts, customer reviews, call stats, and top keywords.",
  },
  {
    icon: MapPin,
    title: "Instant Profile Health Audits",
    desc: "Scan any local business profile to highlight missing optimization signals and onboard prospects in one click.",
  },
  {
    icon: Bot,
    title: "Multi-Model AI & API Keys",
    desc: "Connect your preferred AI provider and trigger automated post workflows from n8n, Zapier, or custom scripts.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <PublicNav />

      {/* Hero Section */}
      <section className="lp-hero lp-text-center">
        <div className="lp-container">
          <div className="lp-pill">
            <Sparkles size={13} /> Automated AI Software for Google Business Profile Growth
          </div>

          <h1 className="lp-h1">
            Grow Every Google Business Profile on Autopilot With{" "}
            <span className="lp-accent">Local Panda GMB Manager</span>
          </h1>

          <p className="lp-lead">
            One fast workspace to schedule geo-tagged posts, reply to every customer review with crisp AI, protect ratings from Google spam removals, track local map rankings, and send automatic WhatsApp updates to clients.
          </p>

          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started From $50/mo <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/blog" className="lp-btn lp-btn-outline">
              Read Blog &amp; Playbooks
            </Link>
            <Link href="/compare/local-panda-vs-grexa" className="lp-btn lp-btn-text">
              Compare vs Grexa AI &rarr;
            </Link>
          </div>

          {/* Hero Dashboard Screenshot */}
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
              alt="Local Panda GMB Manager main dashboard showing 18 synced Google Business Profiles, published posts, scheduled queue, and auto-replies"
              width={1280}
              height={800}
              className="lp-screenshot-img"
            />
          </div>
        </div>
      </section>

      {/* External Research Proof Strip */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Why Active Google Business Profile Management Pays Off</h2>
            <p className="lp-section-sub">
              Independent local search studies confirm that complete, responsive, and consistently updated Google profiles capture the majority of local calls and clinic visits.
            </p>
          </div>

          <div className="lp-stats-grid">
            {RESEARCH_STATS.map((item) => (
              <div key={item.stat} className="lp-stat-card">
                <div>
                  <div className="lp-stat-num">{item.stat}</div>
                  <p className="lp-stat-label">{item.label}</p>
                </div>
                <p className="lp-stat-source">
                  Source:{" "}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#2563eb", textDecoration: "underline" }}
                  >
                    {item.source}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Feature Walkthrough Blocks */}
      <section className="lp-section-sm">
        <div className="lp-container lp-feature-stack">
          {FEATURE_BLOCKS.map((block, index) => {
            const Icon = block.icon;
            const reverse = index % 2 === 1;
            return (
              <div
                key={block.title}
                className={`lp-feature-row ${reverse ? "reverse" : ""}`}
              >
                <div className="lp-feature-copy">
                  <div>
                    <span className="lp-pill" style={{ marginBottom: 0 }}>
                      <Icon size={13} /> {block.badge}
                    </span>
                  </div>
                  <h2 className="lp-h2">{block.title}</h2>
                  <p className="lp-feature-desc">{block.description}</p>
                  <ul className="lp-checklist">
                    {block.points.map((pt) => (
                      <li key={pt} className="lp-checklist-item">
                        <CheckCircle2 size={17} className="lp-icon-green" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lp-feature-media">
                  <div className="lp-screenshot-card">
                    <img
                      src={block.image}
                      alt={block.alt}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="lp-screenshot-img"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Built-in Agency & Reliability Capabilities Grid */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Built for Fast Daily Agency Operations</h2>
            <p className="lp-section-sub">
              Every workflow inside Local Panda GMB Manager is engineered to eliminate manual busywork and prevent costly mistakes.
            </p>
          </div>

          <div className="lp-grid-3">
            {AGENCY_CAPABILITIES.map((card) => {
              const CardIcon = card.icon;
              return (
                <div key={card.title} className="lp-card">
                  <div className="lp-card-icon">
                    <CardIcon size={20} />
                  </div>
                  <h3 className="lp-card-title">{card.title}</h3>
                  <p className="lp-card-text">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="lp-container-md">
        <div className="lp-cta-banner">
          <h2 className="lp-cta-title">Ready to Automate Your Google Business Profiles?</h2>
          <p className="lp-cta-sub">
            Start with transparent monthly pricing at $50, $70, or $99 per month with zero surprise per-location lock-in.
          </p>
          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started Now <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/pricing" className="lp-btn lp-btn-ghost-dark">
              Compare $50 / $70 / $99 Plans
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

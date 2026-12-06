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
  },
  {
    stat: "88%",
    label: "of consumers choose businesses that reply to all reviews (vs 47% for no replies)",
    source: "BrightLocal Local Consumer Review Survey",
  },
  {
    stat: "126%",
    label: "more traffic and 93% more actions go to Google Local 3-Pack listings",
    source: "Local Pack Engagement Research",
  },
  {
    stat: "76%",
    label: "of smartphone local searchers visit a related business within 24 hours",
    source: "Think with Google Mobile Research",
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

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <PublicNav />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles size={13} /> Automated AI Software for Google Business Profile Growth
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 max-w-4xl mx-auto leading-[1.1]">
            Grow Every Google Business Profile on Autopilot With{" "}
            <span className="text-blue-600">Local Panda GMB Manager</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            One fast workspace to schedule geo-tagged posts, reply to every customer review with crisp AI, protect ratings from Google spam removals, track local map rankings, and send automatic WhatsApp updates to clients.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/pricing"
              className="px-7 py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-base hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 inline-flex items-center gap-2"
            >
              View Plans From $50/mo <ArrowRight size={17} />
            </Link>
            <Link
              href="/guides"
              className="px-7 py-3.5 rounded-xl bg-white text-slate-800 border border-slate-300 font-semibold text-base hover:bg-slate-50 transition-colors"
            >
              Read Walkthrough Guides
            </Link>
            <Link
              href="/compare/local-panda-vs-grexa"
              className="px-6 py-3.5 rounded-xl text-slate-700 font-semibold text-base hover:text-blue-700 transition-colors"
            >
              Compare vs Grexa AI &rarr;
            </Link>
          </div>

          {/* Hero Dashboard Screenshot */}
          <div className="mt-14 max-w-5xl mx-auto rounded-2xl border border-slate-200/90 shadow-2xl shadow-slate-900/10 overflow-hidden bg-slate-100">
            <div className="h-9 bg-slate-100 border-b border-slate-200 px-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs font-medium text-slate-500">
                Local Panda GMB Manager: Multi-Location Command Centre
              </span>
            </div>
            <img
              src="/showcase/local-panda-gmb-manager-dashboard-overview.png"
              alt="Local Panda GMB Manager main dashboard showing 18 synced Google Business Profiles, published posts, scheduled queue, and auto-replies"
              width={1280}
              height={800}
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* External Research Proof Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Why Active Google Business Profile Management Pays Off
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Independent local search studies confirm that complete, responsive, and consistently updated Google profiles capture the majority of local calls and clinic visits.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESEARCH_STATS.map((item) => (
            <div
              key={item.stat}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl font-extrabold text-blue-600 tracking-tight">{item.stat}</div>
                <p className="mt-3 text-sm font-medium text-slate-800 leading-relaxed">{item.label}</p>
              </div>
              <p className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] font-semibold text-slate-500">
                Source: {item.source}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Feature Walkthrough Blocks */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-24">
        {FEATURE_BLOCKS.map((block, index) => {
          const Icon = block.icon;
          const reverse = index % 2 === 1;
          return (
            <div
              key={block.title}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                reverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`lg:col-span-5 space-y-5 ${reverse ? "lg:order-2" : ""}`}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                  <Icon size={14} /> {block.badge}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-tight">
                  {block.title}
                </h2>
                <p className="text-slate-600 leading-relaxed text-[15.5px]">{block.description}</p>
                <ul className="space-y-3 pt-1">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
                <div className="rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden bg-slate-50">
                  <img
                    src={block.image}
                    alt={block.alt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Built-in Agency & Reliability Capabilities Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Built for Fast Daily Agency Operations
          </h2>
          <p className="mt-3 text-slate-600">
            Every workflow inside Local Panda GMB Manager is engineered to eliminate manual busywork and prevent costly mistakes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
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
          ].map((card) => {
            const CardIcon = card.icon;
            return (
              <div
                key={card.title}
                className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <CardIcon size={20} />
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-8">
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ready to Automate Your Google Business Profiles?
          </h2>
          <p className="mt-3 text-slate-300 max-w-2xl mx-auto text-base">
            Start with transparent monthly pricing at $50, $70, or $99 per month with zero surprise per-location lock-in.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/pricing"
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-500 transition-colors inline-flex items-center gap-2"
            >
              See Pricing Plans <ArrowRight size={16} />
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors"
            >
              Sign In to Your Workspace
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

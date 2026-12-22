import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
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
import {
  AuthorBox,
  ExpertQuote,
  SourceList,
  KeyTakeaways,
  DataTable,
} from "@/components/marketing/EeatBlocks";
import { pickSources, SOURCES } from "@/lib/eeat-sources";

export const metadata: Metadata = {
  title: "Features | Local Panda GMB Manager (AI Google Business Profile Automation)",
  description:
    "See how Local Panda GMB Manager handles Google Business Profile posts, geo-tagged photos, AI review replies, review backup, local rank grids, and WhatsApp client digests, with notes on what changed in 2026 and what to plan for in 2027.",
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
      "Automate geo-tagged GBP posts, AI review replies with safe daily throttling, review backup vaults, rank tracking, and WhatsApp reporting from one dashboard.",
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
    "AI and 1-click template review replies with safe 3 replies per day drip throttling",
    "Permanent review protection vault with Google Support appeal evidence",
    "5x5 Google Maps local rank grid tracking and search keyword analytics",
    "WhatsApp AI client reporting agent and white-label monthly PDF reports",
  ],
};

const RESEARCH_STATS = [
  {
    stat: "68%",
    label: "of tracked local searches showed an AI Overview, versus 39% that showed a traditional local pack",
    source: "Search Engine Journal, citing Whitespark data",
    url: SOURCES.sejAiOverviewsLocal.url,
  },
  {
    stat: "74%",
    label: "of consumers focus on reviews written in the last 3 months",
    source: "BrightLocal Local Consumer Review Survey",
    url: SOURCES.brightlocalLcrs.url,
  },
  {
    stat: "31%",
    label: "of consumers only use businesses rated 4.5 stars or higher (up from 17%)",
    source: "BrightLocal Local Consumer Review Survey",
    url: SOURCES.brightlocalLcrs.url,
  },
  {
    stat: "45%",
    label: "of consumers now use AI tools such as ChatGPT, Gemini, or Perplexity for local recommendations (up from 6%)",
    source: "BrightLocal AI trust research",
    url: SOURCES.brightlocalAiTrust.url,
  },
];

type FeatureBlock = {
  badge: string;
  title: string;
  problem: ReactNode;
  description: string;
  howItWorks: string[];
  points: string[];
  whoUses: string;
  image: string;
  alt: string;
  icon: typeof CalendarDays;
};

const FEATURE_BLOCKS: FeatureBlock[] = [
  {
    badge: "AI Post Studio & Geo-SEO",
    title: "Schedule 30 Days of Geo-Tagged GBP Posts in Minutes",
    problem: (
      <>
        AI answers now sit above the map for most local queries. Whitespark data reported by{" "}
        <a href={SOURCES.sejAiOverviewsLocal.url} target="_blank" rel="noopener noreferrer">
          Search Engine Journal
        </a>{" "}
        found AI Overviews in 68% of tracked local searches, and{" "}
        <a href={SOURCES.selAiLocalGuide.url} target="_blank" rel="noopener noreferrer">
          Search Engine Land
        </a>{" "}
        explains how Gemini grounds answers in Maps data. A profile that has not been updated in months gives those systems
        little fresh, specific information about your services.
      </>
    ),
    description:
      "Regular posts keep your services, offers, and location details current, and give searchers a direct reason to call or book. Local Panda GMB Manager pairs AI drafting with automatic image compression, keyword based filenames, and embedded GPS EXIF coordinates, so each post is ready for Google without manual cleanup.",
    howItWorks: [
      "Write a post in AI Post Studio, or upload a CSV with two columns: post text and focus keyword.",
      "Attach an image. Local Panda compresses it to roughly a 160 KB JPEG and renames the file with your focus keyword.",
      "Turn on geo-tagging to write the saved GPS coordinates for that location into the image EXIF data.",
      "Policy Guard flags phone numbers or URLs in the post text, and the 48 hour duplicate guard blocks repeat posts.",
      "Pick a CTA link from sitemap autocomplete and schedule daily, on alternate days, every 3 days, or weekly.",
    ],
    points: [
      "Policy check warns before phone numbers or prohibited links cause Google rejections.",
      "48 hour duplicate content guard stops accidental double posting across active profiles.",
      "Bulk CSV import turns a full content calendar into ready to schedule drafts in one upload.",
      "Sitemap URL autocomplete fills Book, Order, or Learn More CTA links without copy and paste errors.",
    ],
    whoUses:
      "Clinic marketing coordinators who plan a month of service posts at once, and agency content teams who load one CSV per client.",
    image: "/showcase/local-panda-gmb-ai-post-scheduler-geo-tagging.png",
    alt: "Local Panda GMB Manager AI post composer showing GPS geo-tagging, SEO filename keyword, and scheduling calendar",
    icon: CalendarDays,
  },
  {
    badge: "Reputation & Review Replies",
    title: "Human Sounding AI Review Replies With Safe Daily Drip Throttling",
    problem: (
      <>
        The rating bar keeps rising. The{" "}
        <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
          BrightLocal Local Consumer Review Survey
        </a>{" "}
        reports that 68% of consumers require at least 4.0 stars (up from 55%), 31% only use businesses rated 4.5 or higher,
        74% focus on reviews from the last 3 months, and 89% expect owners to respond. A backlog of unanswered reviews, or a
        quiet quarter with no new ones, shows up directly in who calls you.
      </>
    ),
    description:
      "Local Panda lets your team answer every review in one click using sentiment matched templates or a full AI reply that mentions the service the customer described. Replies go out through a throttled queue, and every review is backed up the moment it syncs.",
    howItWorks: [
      "Open Review Centre and filter by profile, rating, or reply status.",
      "Click 1-Click Crisp Template for a short reply, or AI Reply for a personalized answer.",
      "Set a brand or doctor name per profile so replies read correctly for a solo practitioner or a multi doctor center.",
      "Approved replies enter the drip queue: at most 3 per day per profile, with randomized delays.",
      "1 and 2 star reviews are held in Pending so a person writes or approves the response.",
    ],
    points: [
      "Safe 3 replies per day drip queue spreads responses over time instead of posting dozens at once.",
      "1 star and 2 star reviews wait in Pending for a human decision.",
      "Per profile doctor and brand phrasing avoids generic wording.",
      "Review Drop Vault backs up every review and builds appeal evidence if spam filters remove real feedback.",
    ],
    whoUses:
      "Front desk managers at clinics, practice owners who want to approve sensitive replies, and agency account managers handling many review queues.",
    image: "/showcase/local-panda-gmb-review-centre-auto-reply.png",
    alt: "Local Panda GMB Manager Review Centre with 1-Click Crisp Template, AI reply generator, drip queue, and removed review vault",
    icon: MessageSquare,
  },
  {
    badge: "Analytics & Local Pack Tracking",
    title: "See Real Calls, Top Search Queries, and Hyperlocal Map Rankings",
    problem: (
      <>
        Rank position alone no longer tells the full story.{" "}
        <a href={SOURCES.sejLocalKpis2027.url} target="_blank" rel="noopener noreferrer">
          Search Engine Journal
        </a>{" "}
        recommends that local teams track mentions, citations, and recommendations per location and per AI platform. You
        still need the ground truth: calls, direction requests, and the search terms that triggered your listing.
      </>
    ),
    description:
      "The Whitespark Local Search Ranking Factors report keeps primary category, review signals, and profile relevance at the top of the list. Local Panda connects to the official Google Business Profile Performance API so you can see which of those efforts turn into calls and visits, location by location.",
    howItWorks: [
      "Connect profiles through Google OAuth. The dashboard pulls Search and Maps impressions, calls, direction requests, and website clicks.",
      "Review the top search keywords to see which service terms bring people to each listing.",
      "Run a 5x5 rank grid: 25 GPS checkpoints around the location show where you appear in the map results.",
      "Export a white label monthly PDF with posts, reviews, keywords, and actions for the period.",
    ],
    points: [
      "Track Search impressions, Maps impressions, call clicks, and direction requests.",
      "See the local search keywords people typed before finding your listing.",
      "Spot neighborhoods where competitors outrank you on the 5x5 grid.",
      "Export branded monthly PDF reports with custom date ranges.",
    ],
    whoUses:
      "Agency strategists preparing monthly reviews, multi location owners comparing branches, and consultants proving results to a client.",
    image: "/showcase/local-panda-gmb-performance-local-rank-grid.png",
    alt: "Local Panda GMB Manager performance analytics dashboard displaying Search and Maps views, top search queries, and 5x5 Google Maps rank grid",
    icon: BarChart3,
  },
  {
    badge: "Client Communication Automation",
    title: "Keep Clients Informed Automatically With a WhatsApp AI Agent",
    problem: (
      <>
        Owners are busy, and most of the work on a profile is invisible to them. When a new review arrives, a fast owner
        reply matters because 89% of consumers expect one, according to{" "}
        <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
          BrightLocal
        </a>
        . Email reports often go unread. WhatsApp is where many clinic owners and shop owners already reply within minutes.
      </>
    ),
    description:
      "Local Panda GMB Manager sends WhatsApp confirmations when posts go live, alerts owners about new reviews, and delivers weekly performance digests, so clients see the work without logging in.",
    howItWorks: [
      "Add the owner's WhatsApp number to the profile and choose English, Hindi, or Hinglish.",
      "Pick which alerts to send: post published, new review, or weekly digest.",
      "Each digest summarizes views, calls, directions, and new reviews for the week.",
      "Owners can reply with follow up questions, answered from the profile's saved knowledge base.",
    ],
    points: [
      "Weekly or daily WhatsApp digests summarize views, calls, directions, and review wins.",
      "English, Hindi, and Hinglish messaging for each client.",
      "Instant review alerts help owners respond while the visit is still fresh.",
      "Follow up questions are answered from the profile's knowledge base.",
    ],
    whoUses:
      "Agencies that want fewer status calls, and clinic groups where the owner is a practicing doctor with little time for dashboards.",
    image: "/showcase/local-panda-gmb-whatsapp-ai-agent-reports.png",
    alt: "Local Panda GMB Manager WhatsApp AI client reporting agent showing automated weekly performance digest and alert triggers",
    icon: Bot,
  },
];

const AGENCY_CAPABILITIES = [
  {
    icon: Layers,
    title: "Multi-Account Google OAuth",
    desc: "Manage profiles spread across multiple client Gmail accounts in one workspace with automatic token refresh.",
  },
  {
    icon: ShieldCheck,
    title: "Role Permissions & Approvals",
    desc: "Assign team members to specific clients, restrict direct publishing if needed, and keep an approval trail.",
  },
  {
    icon: Zap,
    title: "Ctrl+K Navigation & Fast Media",
    desc: "Jump to any doctor, clinic, or store from the keyboard, with automatic WebP thumbnails and instant draft previews.",
  },
  {
    icon: FileDown,
    title: "White-Label Monthly PDF Reports",
    desc: "Generate print ready client reports with published posts, customer reviews, call stats, and top keywords.",
  },
  {
    icon: MapPin,
    title: "Client Onboarding Link",
    desc: "Send clients the /connect link so they grant access from their own Google account without sharing a password.",
  },
  {
    icon: Bot,
    title: "Multi-Model AI & API Keys",
    desc: "Connect your preferred AI provider and trigger post workflows from n8n, Zapier, or custom scripts.",
  },
];

const PLAN_ROWS = [
  ["Connected Google Business Profiles", "Up to 5", "Up to 15", "Up to 50"],
  ["Geo-tagged post scheduling, Policy Guard, duplicate guard", "Included", "Included", "Included"],
  ["Bulk CSV import and bulk scheduling", "Basic", "Full", "Full"],
  ["Review replies", "1-click templates", "AI Reply and templates", "AI Reply and templates"],
  ["3 per day drip queue and 1 to 2 star hold", "Included", "Included", "Included"],
  ["Review Drop Vault (backup and Removed Reviews view)", "Included", "Included", "Included plus appeal evidence"],
  ["Performance dashboard (Performance API)", "Included", "Included", "Included"],
  ["5x5 Google Maps rank grid", "Not included", "5 scans per month", "Unlimited"],
  ["WhatsApp alerts and weekly digests", "Add-on", "Included", "Included"],
  ["Monthly PDF reports", "Standard", "White label", "White label"],
  ["Team members, roles, approvals, API keys", "1 user", "Up to 5 users", "Unlimited users plus API"],
];

const SIGNAL_ROWS = [
  [
    "Profile health audit",
    "Primary category and profile accuracy",
    "Ranking",
    "Whitespark lists primary category as the top local pack factor. Check it matches your main service.",
  ],
  [
    "Review Centre and drip queue",
    "Review quantity, recency, and velocity",
    "Ranking and conversion",
    "A steady flow of new reviews each month, not bursts followed by silence.",
  ],
  [
    "AI Reply with doctor or brand name",
    "Owner responses to reviews",
    "Conversion",
    "Reply rate close to 100%, with 1 and 2 star replies approved by a person.",
  ],
  [
    "Review Drop Vault",
    "Protecting earned review count",
    "Ranking and trust",
    "Removed reviews logged with evidence so real feedback can be appealed.",
  ],
  [
    "Geo-tagged posts and photos",
    "Profile activity and freshness",
    "Conversion (supporting)",
    "Posts that answer real questions and link to the right service page.",
  ],
  [
    "Sitemap CTA links",
    "Landing page relevance",
    "Conversion",
    "Each post points to the page that matches the service it describes.",
  ],
  [
    "Performance dashboard and keywords",
    "Measuring calls, directions, clicks",
    "Measurement",
    "Month over month change in actions, not only impressions.",
  ],
  [
    "5x5 rank grid",
    "Proximity and map visibility",
    "Measurement",
    "Which of the 25 checkpoints sit outside the top 3, and why.",
  ],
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
            One workspace to schedule geo-tagged posts, reply to every customer review with AI or 1-click templates, back up
            reviews before Google filters remove them, track local map rankings, and send automatic WhatsApp updates to clients.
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
            <h2 className="lp-h2">Why Active Google Business Profile Management Matters in 2026</h2>
            <p className="lp-section-sub">
              Consumers check ratings, recency, and AI answers before they pick a business. These are the published numbers we
              plan around, each linked to its source.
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

      {/* Why we built it */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>01 &middot; Origin &amp; Architecture</h5>
          <h2>Built inside an agency before it was a product</h2>
          <p>
            Local Panda GMB Manager started as the internal tool at{" "}
            <a href={SOURCES.rankved.url} target="_blank" rel="noopener noreferrer">
              RankVed Healthcare Martech Agency
            </a>
            , where the team runs Google Business Profiles for 110+ healthcare clients. Every feature on this page exists because
            a recurring task was eating hours: resizing images, rewriting replies for each doctor, chasing owners for approvals,
            or proving to a client that the work was happening. Once it worked for our own clinics, we opened it to agencies and
            local businesses.
          </p>
          <p>
            Below, each feature block explains the 2026 problem it addresses, how it works step by step, and who on a typical
            team uses it. Further down you will find a feature by plan table, a map of features to ranking and conversion
            signals, three labeled example scenarios, and a short section on planning for 2027.
          </p>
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
                  <div className="lp-note-box">
                    <p>
                      <strong>The 2026 problem:</strong> {block.problem}
                    </p>
                  </div>
                  <p className="lp-feature-desc">{block.description}</p>
                  <div className="lp-prose-block">
                    <h3>How it works</h3>
                    <ol>
                      {block.howItWorks.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <ul className="lp-checklist">
                    {block.points.map((pt) => (
                      <li key={pt} className="lp-checklist-item">
                        <CheckCircle2 size={17} className="lp-icon-green" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="lp-feature-desc">
                    <strong>Who uses it:</strong> {block.whoUses}
                  </p>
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

      {/* Review Drop Vault deep dive */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>02 &middot; Review Drop Protection</h5>
          <h2>Review Drop Vault: when Google removes or pauses reviews</h2>
          <p>
            Google is filtering more aggressively than ever. Its{" "}
            <a href={SOURCES.googleMapsEnforcement.url} target="_blank" rel="noopener noreferrer">
              Maps content enforcement report
            </a>{" "}
            lists about 292 million policy violating reviews blocked or removed in the latest reporting period, along with
            millions of fake profiles. Google also{" "}
            <a href={SOURCES.googleMapsProtectBlog.url} target="_blank" rel="noopener noreferrer">
              now pauses new reviews
            </a>
            , alerts the owner, and shows a public warning banner when it detects coordinated suspicious activity on a profile.
            Most of that work removes genuine spam, but real patient and customer reviews sometimes get caught too, and{" "}
            <a href={SOURCES.googleMissingReviews.url} target="_blank" rel="noopener noreferrer">
              Google&apos;s own help page
            </a>{" "}
            explains that filtered reviews can be reconsidered when you ask.
          </p>
          <h3>How the vault works, step by step</h3>
          <ol>
            <li>Every review is copied into Local Panda the first time it syncs: reviewer name, date, rating, text, and Google review ID.</li>
            <li>On later syncs, Local Panda checks whether each stored review still exists on Google.</li>
            <li>When Google returns a 404 for a review, it moves out of Pending into the Removed Reviews view.</li>
            <li>Click copy to get the full appeal evidence in one block, ready to paste into a Google Support request.</li>
          </ol>
          <h3>What it does not do</h3>
          <ul>
            <li>It does not restore reviews on its own. Only Google can reinstate a review.</li>
            <li>It cannot help with reviews that broke policy, such as incentivized or staff written reviews.</li>
            <li>It does not lift a review pause. It gives you a record of what existed before the pause.</li>
          </ul>
        </div>
      </section>

      {/* Built-in Agency & Reliability Capabilities Grid */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Built for Fast Daily Agency Operations</h2>
            <p className="lp-section-sub">
              The smaller tools that save the most time once you manage more than a handful of profiles.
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

      {/* Feature by plan and signal tables */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h2>Which features come with which plan</h2>
          <p>
            Every plan includes post scheduling, geo-tagging, Policy Guard, the review drip queue, and the Review Drop Vault.
            The higher tiers add AI replies, WhatsApp digests, rank grid scans, and team controls. Full pricing details and a
            plan picker live on the <Link href="/pricing">pricing page</Link>.
          </p>
          <DataTable
            caption="Local Panda GMB Manager features by plan (December 2026)"
            headers={["Feature", "Starter $50", "Growth $70", "Agency Pro $99"]}
            rows={PLAN_ROWS}
            highlightCol={2}
          />

          <h2>How each feature maps to a Whitespark ranking or conversion signal</h2>
          <p>
            The{" "}
            <a href={SOURCES.whitesparkLsrf.url} target="_blank" rel="noopener noreferrer">
              Whitespark Local Search Ranking Factors
            </a>{" "}
            survey groups local signals into categories such as Google Business Profile, reviews, on page, links, and
            behavioral signals, and recently added AI search visibility. The table below is our own mapping of Local Panda
            features to those groups. Whitespark does not rate tools, and no feature can guarantee a ranking.
          </p>
          <DataTable
            caption="Feature to signal mapping (Local Panda interpretation of Whitespark factor groups)"
            headers={["Local Panda feature", "Signal it supports", "Impact type", "What to watch"]}
            rows={SIGNAL_ROWS}
          />
        </div>
      </section>

      {/* Expert quote */}
      <section className="lp-section-sm">
        <div className="lp-container-md">
          <ExpertQuote quote="Most clinics we audit do not have a ranking problem first. They have a recency problem: the last review reply was months ago and the last post was a holiday greeting. Fix the weekly rhythm and the rankings work usually gets easier." />
        </div>
      </section>

      {/* Use cases */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>03 &middot; Real-World Use Cases</h5>
          <h2>Use cases: how different teams run Local Panda</h2>
          <p>
            These are illustrative scenarios built from common setups we see. They are not client case studies, and the
            outcomes depend on your market, category, and starting point.
          </p>

          <div className="lp-example-box">
            <h5 className="lp-example-label">Use case 01 &middot; Dental group</h5>
            <h4>A three location dental group</h4>
            <p>
              The practice manager uploads one CSV per month with 12 posts per location (implants, aligners, emergency
              visits) and schedules them every 3 days. Each location has its own GPS coordinates, so images carry the right
              geo-tag. Replies use each lead dentist&apos;s name, and 1 and 2 star reviews wait for the manager to approve.
              The Growth plan covers it, with room for future branches.
            </p>
            <ul>
              <li>Weekly: approve held reviews, check the Removed Reviews view.</li>
              <li>Monthly: compare calls and direction requests across the three locations.</li>
            </ul>
          </div>

          <div className="lp-example-box">
            <h5 className="lp-example-label">Use case 02 &middot; Solo clinic</h5>
            <h4>A solo physiotherapy clinic</h4>
            <p>
              The physiotherapist owns one profile and has no marketing staff. Starter handles weekly posts and 1-click
              template replies. The weekly WhatsApp digest (an add-on on Starter) tells the owner how many calls and direction
              requests came in, without logging in. The main goal is simple: keep reviews from the last 3 months visible and
              answered, since that is the window most readers focus on according to{" "}
              <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
                BrightLocal
              </a>
              .
            </p>
          </div>

          <div className="lp-example-box">
            <h5 className="lp-example-label">Use case 03 &middot; Agency</h5>
            <h4>An agency managing 30 clinic profiles</h4>
            <p>
              The agency connects clients through the /connect onboarding link, assigns each account manager their own clients
              with team roles, and requires approval before posts publish. Agency Pro runs unlimited 5x5 grid scans for monthly
              reviews, white label PDFs go out on the first working day of the month, and an n8n workflow uses API keys to push
              new blog articles into post drafts.
            </p>
            <ul>
              <li>Account managers: post approvals and review replies.</li>
              <li>Strategist: rank grids, keyword review, and category checks.</li>
              <li>Owner of the agency: monthly PDF review before sending.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2026 / 2027 section */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>04 &middot; 2026 to 2027 Outlook</h5>
          <h2>What changed in 2026 and what to plan for in 2027</h2>
          <p>
            For feature planning, three shifts matter most. Discovery moved into AI answers,{" "}
            <a href={SOURCES.sej2026Era.url} target="_blank" rel="noopener noreferrer">
              being cited inside those answers
            </a>{" "}
            started to matter as much as a blue link, and Google got stricter about reviews. Here is how we think about each
            one heading into 2027.
          </p>
          <h3>1. AI visibility KPIs per location</h3>
          <p>
            <a href={SOURCES.selAiUsage6x.url} target="_blank" rel="noopener noreferrer">
              Search Engine Land
            </a>{" "}
            reports that AI usage for local search grew about 6x, with people finding a business through an assistant and then
            checking it on Maps. Its{" "}
            <a href={SOURCES.selAiVisibility2026.url} target="_blank" rel="noopener noreferrer">
              2026 AI local visibility report
            </a>{" "}
            adds that assistants recommend far fewer businesses than a map pack and favor higher rated, well reviewed
            locations. For 2027,{" "}
            <a href={SOURCES.sejLocalKpis2027.url} target="_blank" rel="noopener noreferrer">
              Search Engine Journal
            </a>{" "}
            suggests tracking mentions, citations, and recommendations per location and per AI platform.
          </p>
          <ul>
            <li>Keep rating and review recency strong per location, since that is what assistants appear to favor.</li>
            <li>Log a short monthly prompt check per location (for example, best physiotherapist near a neighborhood) alongside your Performance API numbers.</li>
            <li>Use the top search keywords in Local Panda to choose which prompts to test.</li>
          </ul>
          <h3>2. Entity accuracy</h3>
          <p>
            The{" "}
            <a href={SOURCES.sejExperts2027.url} target="_blank" rel="noopener noreferrer">
              SEJ expert roundup for 2027
            </a>{" "}
            returns again and again to entity accuracy: the same name, address, categories, and services everywhere your
            business appears. Inconsistent data makes it harder for AI systems to be confident about you.
          </p>
          <ul>
            <li>Match your business name to Google&apos;s <a href={SOURCES.googleRepresentBusiness.url} target="_blank" rel="noopener noreferrer">representation guidelines</a>, with no keyword stuffing.</li>
            <li>Use the per profile doctor or brand name setting so replies and posts name the practice consistently.</li>
            <li>Point post CTAs at the matching service page using sitemap autocomplete.</li>
          </ul>
          <h3>3. Structured data on the pages your profile links to</h3>
          <p>
            Your profile and your website should describe the same business. Mark up location pages with{" "}
            <a href={SOURCES.schemaLocalBusiness.url} target="_blank" rel="noopener noreferrer">
              Schema.org LocalBusiness
            </a>{" "}
            (or a more specific type such as Dentist or MedicalClinic) with address, hours, and services that match the profile.
            Then make sure your Local Panda posts link to those pages, not the home page.
          </p>
          <p>
            Sarthak Jain, who leads RankVed&apos;s local search programs, frames this as the{" "}
            <a href={SOURCES.rankvedSarthak.url} target="_blank" rel="noopener noreferrer">
              3:3 Framework
            </a>
            : plan visibility across AI assistants, the Google Maps local pack, and symptom based Google results at the same
            time, because patients move between all three before booking.
          </p>
          <KeyTakeaways
            points={[
              "Review recency and a rating of 4.0 or higher are now the baseline many consumers expect.",
              "AI Overviews appear on most tracked local searches, so profile accuracy feeds more than the map pack.",
              "Back up reviews before filters or pauses hit, and keep evidence ready for appeals.",
              "In 2027, add AI mentions and recommendations per location to your monthly KPIs.",
            ]}
          />
          <p>
            Want the step by step setup? Read the <Link href="/guides">Local Panda guides</Link>, the{" "}
            <Link href="/blog/ai-google-review-replies-safe-drip-throttling-guide">safe AI review reply guide</Link>, or the{" "}
            <Link href="/blog/google-maps-local-3-pack-rank-grid-guide">5x5 rank grid guide</Link>. Comparing tools? See{" "}
            <Link href="/compare/local-panda-vs-brightlocal">Local Panda vs BrightLocal</Link> and{" "}
            <Link href="/compare/local-panda-vs-birdeye">Local Panda vs Birdeye</Link>.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="lp-container-md">
        <div className="lp-cta-banner">
          <h2 className="lp-cta-title">Ready to Automate Your Google Business Profiles?</h2>
          <p className="lp-cta-sub">
            Start with flat monthly pricing at $50, $70, or $99 per month, with no per location contract.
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

      <section className="lp-section-sm">
        <div className="lp-container-md">
          <AuthorBox
            label="Written by"
            reviewNote="Reviewed against Google Business Profile policies, December 2026"
          />
          <SourceList
            sources={pickSources([
              "sejAiOverviewsLocal",
              "brightlocalLcrs",
              "brightlocalAiTrust",
              "whitesparkLsrf",
              "googleMapsEnforcement",
              "googleMapsProtectBlog",
              "selAiVisibility2026",
              "sejLocalKpis2027",
            ])}
          />
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

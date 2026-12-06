import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, CheckCircle2, ArrowRight, Clock, Shield, Sparkles } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";

export const metadata: Metadata = {
  title: "Guides & Playbooks | Local Panda GMB Manager",
  description:
    "Step-by-step visual guides on using Local Panda GMB Manager to schedule geo-tagged Google Business Profile posts, automate safe review replies, recover deleted reviews, and build client PDF reports.",
  keywords: [
    "Local Panda GMB Manager guide",
    "how to automate Google Business Profile posts",
    "Google Business Profile geo tagging guide",
    "how to reply to Google reviews with AI",
    "recover deleted Google reviews appeal",
  ],
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "Local Panda GMB Manager Guides: Complete Playbook for Local SEO Growth",
    description:
      "Learn step by step how agencies and local businesses automate GBP posts, reviews, rank grids, and monthly reporting inside Local Panda GMB Manager.",
    url: "/guides",
    type: "article",
    images: [
      {
        url: "/showcase/local-panda-gmb-ai-post-scheduler-geo-tagging.png",
        width: 1280,
        height: 800,
        alt: "Step-by-step guide to scheduling geo-tagged Google Business Profile posts in Local Panda GMB Manager",
      },
    ],
  },
};

const GUIDES = [
  {
    id: "connect-profiles",
    step: "Guide 01",
    readTime: "3 min read",
    title: "Connect Multiple Google Business Profiles Safely in Under 2 Minutes",
    summary:
      "Whether you run one clinic or manage 40 local brands across separate Gmail logins, Local Panda GMB Manager keeps every OAuth connection refreshed automatically.",
    steps: [
      "Sign in to Local Panda GMB Manager and open Settings to connect your primary agency or business Google account via official OAuth 2.0.",
      "Need to onboard a client without sharing passwords? Send them your dedicated onboarding link (/connect) so they grant Google Business Profile permissions directly.",
      "Click Sync Profiles to pull all verified locations, addresses, logos, and existing review history into your central Profiles & Posts hub.",
      "Hide inactive or test locations anytime so your daily monitoring and sidebar search stay focused only on live client listings.",
    ],
    proTip:
      "Use Ctrl+K (or press F anywhere outside a text box) in the sidebar to jump directly to any business profile, its drafts, or its review queue in one keystroke.",
    blogHref: "/blog/how-to-automate-google-business-profile-posts-with-geo-tagging",
    image: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
    alt: "Local Panda GMB Manager dashboard showing connected Google Business Profiles and quick search bar",
  },
  {
    id: "geo-tagged-posts",
    step: "Guide 02",
    readTime: "4 min read",
    title: "Bulk Draft, Geo-Tag, and Schedule 30 Days of GBP Posts",
    summary:
      "Active profiles win more calls and direction clicks. Here is how to build an entire month of compliant, visually sharp updates without touching Google manually every week.",
    steps: [
      "Open any profile and click Bulk Import to upload a two-column CSV (Post Content + Focus Keyword), or click Create Post to compose individually.",
      "Upload your graphic (PNG or JPEG). Local Panda automatically optimizes heavy Canva exports down to crisp ~160 KB JPEGs so previews load immediately.",
      "Turn on GPS Geo-Tagging and select your saved clinic or store coordinates. Local Panda embeds clean EXIF GPS metadata and names the file using your SEO focus keyword.",
      "Check the real-time Policy Guard banner (to avoid phone numbers or URLs inside post copy that trigger Google rejections), pick your CTA button from sitemap autocomplete, and schedule across your preferred cadence.",
    ],
    proTip:
      "Select multiple drafts in a profile and click Bulk Schedule (Daily, Alternate Days, Every 3 Days, or Weekly) to fill an entire month in 10 seconds.",
    blogHref: "/blog/how-to-automate-google-business-profile-posts-with-geo-tagging",
    image: "/showcase/local-panda-gmb-ai-post-scheduler-geo-tagging.png",
    alt: "Local Panda GMB Manager post composer with SEO filename keyword, GPS geo-tagging coordinates, and policy check",
  },
  {
    id: "ai-review-replies",
    step: "Guide 03",
    readTime: "4 min read",
    title: "Automate Crisp, Human-Sounding Review Replies (With 3/Day Drip Safety)",
    summary:
      "According to BrightLocal, 88% of customers are likely to choose a business that replies to all reviews compared to just 47% for businesses that stay silent. Here is how to reply consistently without sounding robotic.",
    steps: [
      "Open Review Centre from the sidebar. Use the profile pills to focus on one client or review every pending message across all profiles in one stream.",
      "Click 1-Click Crisp Template for instant sentiment-matched replies (short, natural 15 to 30 word responses), or click AI Reply to tailor the answer to specific services mentioned by the customer.",
      "Set a custom Brand or Doctor Name per profile inside Auto-Reply Settings so solo doctors never get generic 'our clinic' wording.",
      "Enable the safe Drip Queue (capped at 3 replies per day per profile with randomized delays) and turn on Hold 1-2 Star Negative Reviews so sensitive feedback always gets human attention first.",
    ],
    proTip:
      "If Google ever deletes a review after you backed it up, Local Panda detects the 404 automatically, moves it cleanly out of Pending into Removed Reviews, and generates ready-to-paste Google Support appeal evidence.",
    blogHref: "/blog/ai-google-review-replies-safe-drip-throttling-guide",
    image: "/showcase/local-panda-gmb-review-centre-auto-reply.png",
    alt: "Local Panda GMB Manager Review Centre illustrating 1-click crisp templates, AI reply, and safe 3 per day drip queue",
  },
  {
    id: "rank-grid-and-reports",
    step: "Guide 04",
    readTime: "3 min read",
    title: "Track Local Rankings, Top Keywords, and Deliver Monthly PDF & WhatsApp Reports",
    summary:
      "Clients stay when they see proof of growth. Local Panda turns live Google Performance API metrics into clear visuals and automated updates.",
    steps: [
      "Open Performance & Reports to view Search views, Maps views, phone calls, website clicks, and direction requests for any month or custom date range.",
      "Inspect the Top Search Queries table to see the exact local terms bringing impressions, then feed those winning phrases back into next month's post keywords.",
      "Run a 5x5 Google Maps Rank Grid scan around your client's coordinates to visualize where you rank in the Local 3-Pack versus nearby competitors.",
      "Click Monthly Report inside any profile to export a white-label PDF, or configure the WhatsApp AI Agent to send automated weekly performance digests straight to the business owner.",
    ],
    proTip:
      "Pair the Monthly PDF Report with weekly WhatsApp post confirmations so clients feel ongoing momentum every single week, not just at month end.",
    blogHref: "/blog/google-maps-local-3-pack-rank-grid-guide",
    image: "/showcase/local-panda-gmb-performance-local-rank-grid.png",
    alt: "Local Panda GMB Manager performance insights and 5x5 Google Maps local rank grid tracker",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Automate Google Business Profile Growth With Local Panda GMB Manager",
  description:
    "A practical 4-part guide to connecting Google Business Profiles, scheduling geo-tagged posts, automating safe review replies, and delivering client reports.",
  step: GUIDES.map((g, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: g.title,
    text: g.summary,
  })),
};

export default function GuidesPage() {
  return (
    <div className="lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <PublicNav />

      {/* Header */}
      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <BookOpen size={13} /> Step-by-Step Playbooks
          </div>
          <h1 className="lp-h1">
            Practical Guides to Master{" "}
            <span className="lp-accent">Local Panda GMB Manager</span>
          </h1>
          <p className="lp-lead">
            Real visual walkthroughs showing how agencies, doctors, clinics, and local businesses turn Google Business Profile management into a repeatable 15-minute weekly system.
          </p>

          {/* Quick Jump Pills */}
          <div className="lp-jump-pills">
            {GUIDES.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="lp-jump-pill">
                {g.step}: {g.title.split(",")[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Guides List */}
      <main className="lp-container-md lp-section lp-stack-lg">
        {GUIDES.map((guide) => (
          <article key={guide.id} id={guide.id} className="lp-guide-article">
            <div className="lp-guide-meta">
              <span className="lp-step-tag">{guide.step}</span>
              <span className="lp-read-time">
                <Clock size={13} /> {guide.readTime}
              </span>
            </div>

            <h2 className="lp-h2">{guide.title}</h2>
            <p className="lp-section-sub" style={{ marginTop: 10 }}>
              {guide.summary}
            </p>

            {/* Screenshot Visual */}
            <div className="lp-screenshot-card lp-mt-md">
              <img
                src={guide.image}
                alt={guide.alt}
                width={1280}
                height={800}
                loading="lazy"
                className="lp-screenshot-img"
              />
            </div>

            {/* Numbered Steps */}
            <div className="lp-mt-lg">
              <h3
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  color: "#64748b",
                }}
              >
                Step-by-Step Workflow
              </h3>
              <ol className="lp-step-list">
                {guide.steps.map((stepText, idx) => (
                  <li key={stepText} className="lp-step-item">
                    <span className="lp-step-num">{idx + 1}</span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Pro Tip */}
            <div className="lp-protip">
              <Sparkles size={18} style={{ color: "#047857", flexShrink: 0, marginTop: 2 }} />
              <p>
                <strong>Pro Tip:</strong> {guide.proTip}
              </p>
            </div>

            <div style={{ marginTop: 18 }}>
              <Link href={guide.blogHref} className="lp-read-more">
                Read Full In-Depth Blog Guide <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        ))}

        {/* Quick Reference Checklist */}
        <section className="lp-cta-banner" style={{ textAlign: "left" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "#60a5fa",
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              marginBottom: 10,
            }}
          >
            <Shield size={14} /> Weekly Local SEO Habit
          </div>
          <h2 className="lp-cta-title">The 15-Minute Weekly Google Business Profile Checklist</h2>
          <div className="lp-dark-check-grid">
            {[
              "Publish 2 to 3 geo-tagged posts with clear service keywords and a CTA button.",
              "Reply to 100% of new customer reviews within 24 hours using AI or crisp templates.",
              "Review your Removed Vault once a week and appeal any wrongly filtered reviews.",
              "Check top search impressions and share the automated WhatsApp or PDF digest.",
            ].map((item) => (
              <div key={item} className="lp-dark-check-item">
                <CheckCircle2 size={16} style={{ color: "#34d399", flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <GetStartedButton plan="Starter ($50/mo)" className="lp-btn lp-btn-primary">
              Start With Local Panda ($50/mo) <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/blog" className="lp-btn lp-btn-ghost-dark">
              Read All Blog Articles
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

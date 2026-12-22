import Link from "next/link";
import type { Metadata } from "next";
import { Check, Sparkles, ShieldCheck, ArrowRight, HelpCircle } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import { PlanInquiryForm } from "@/components/marketing/PlanInquiryForm";
import {
  AuthorBox,
  ExpertQuote,
  SourceList,
  DataTable,
} from "@/components/marketing/EeatBlocks";
import { pickSources, SOURCES } from "@/lib/eeat-sources";

export const metadata: Metadata = {
  title: "Pricing ($50, $70, $99/mo) | Local Panda GMB Manager",
  description:
    "Simple, transparent pricing for Local Panda GMB Manager. Starter at $50/month, Growth at $70/month, or Agency Pro at $99/month, with cost per profile math, a plan picker, and 2026 to 2027 context.",
  keywords: [
    "Local Panda GMB Manager pricing",
    "Google Business Profile management software pricing",
    "affordable GMB automation tool",
    "agency Google Business Profile pricing",
  ],
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Local Panda GMB Manager Pricing: $50, $70 & $99 Monthly Plans",
    description:
      "Flat monthly plans built for clinics, local brands, and growing agencies. Automate GBP posts, AI review replies, rank tracking, and client reporting.",
    url: "/pricing",
    type: "website",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager pricing and dashboard overview",
      },
    ],
  },
};

const PLANS = [
  {
    name: "Starter",
    price: 50,
    planValue: "Starter ($50/mo)",
    tagline: "Best for local businesses, solo clinics, and consultants getting started.",
    highlight: false,
    cta: "Get Started With Starter",
    features: [
      "Up to 5 Google Business Profiles",
      "Unlimited scheduled & published GBP posts",
      "Automatic JPEG compression & SEO filenames",
      "GPS Geo-EXIF image tagging & policy guard",
      "1-Click Crisp Template review replies",
      "Permanent Review Backup Vault",
      "Performance dashboard (views, calls, directions)",
      "Email notifications & publish alerts",
    ],
  },
  {
    name: "Growth",
    price: 70,
    planValue: "Growth ($70/mo)",
    tagline: "Most popular for multi-location practices and growing local SEO teams.",
    highlight: true,
    badge: "Most Popular",
    cta: "Choose Growth Plan",
    features: [
      "Up to 15 Google Business Profiles",
      "Everything in Starter included",
      "AI Post Studio & AI Review Auto-Replies",
      "Safe 3 replies/day drip throttling queue",
      "Negative review hold (1 to 2 star safety queue)",
      "Bulk CSV post import & bulk scheduling",
      "White-label Monthly PDF Client Reports",
      "WhatsApp AI Agent alerts & weekly digests",
      "Multi-account Google OAuth support",
    ],
  },
  {
    name: "Agency Pro",
    price: 99,
    planValue: "Agency Pro ($99/mo)",
    tagline: "Full-scale automation for agencies managing dozens of client profiles.",
    highlight: false,
    cta: "Scale With Agency Pro",
    features: [
      "Up to 50 Google Business Profiles",
      "Everything in Growth included",
      "5x5 Google Maps Local Rank Grid Tracker",
      "Team member roles, assignments & approvals",
      "Custom agency branding on dashboard & reports",
      "Removed review 1-click Google Appeal Evidence",
      "REST API keys for n8n, Zapier & webhooks",
      "Priority onboarding & dedicated support",
    ],
  },
];

const COMPARISON_ROWS = [
  { feature: "Connected Google Business Profiles", starter: "Up to 5", growth: "Up to 15", pro: "Up to 50" },
  { feature: "Scheduled & Instant GBP Posts", starter: "Unlimited", growth: "Unlimited", pro: "Unlimited" },
  { feature: "GPS Geo-EXIF Tagging & Policy Check", starter: "Included", growth: "Included", pro: "Included" },
  { feature: "Bulk CSV Import & Bulk Scheduler", starter: "Basic", growth: "Full", pro: "Full" },
  { feature: "AI & 1-Click Template Review Replies", starter: "Templates", growth: "AI + Templates", pro: "AI + Templates" },
  { feature: "Safe 3/Day Drip Queue & Negative Hold", starter: "Included", growth: "Included", pro: "Included" },
  { feature: "Deleted Review Protection Vault", starter: "Included", growth: "Included", pro: "Included + Appeals" },
  { feature: "White-Label Monthly PDF Reports", starter: "Standard", growth: "White-Label", pro: "White-Label" },
  { feature: "WhatsApp AI Client Agent & Digests", starter: "Add-on", growth: "Included", pro: "Included" },
  { feature: "5x5 Local Map Rank Grid Tracker", starter: "Not included", growth: "5 scans/mo", pro: "Unlimited" },
  { feature: "Team Members & API Keys", starter: "1 user", growth: "Up to 5 users", pro: "Unlimited + API" },
];

const DECISION_ROWS = [
  ["Solo clinic or single shop, owner runs it", "1 to 2", "1 person", "Starter $50", "Templates, posts, and the review vault cover the weekly basics."],
  ["Practice with several doctors who each have a profile", "3 to 5", "1 to 2 people", "Starter $50", "Each doctor profile counts as one profile. Move up if you want AI replies."],
  ["Multi location clinic or retail group", "6 to 15", "2 to 5 people", "Growth $70", "AI replies, bulk scheduling, WhatsApp digests, and white label PDFs."],
  ["Freelancer or small agency", "8 to 15", "Up to 5 people", "Growth $70", "Enough seats and profiles for a starter client roster."],
  ["Agency with a growing roster", "16 to 50", "5 or more people", "Agency Pro $99", "Team roles, approvals, unlimited rank grids, API keys, appeal evidence."],
  ["Franchise or hospital network", "50 or more", "Large team", "Talk to us", "Use the contact page so we can discuss options for your setup."],
];

const COST_ROWS = [
  ["Starter", "$50", "5", "$10.00", "$16.67 (3 profiles)"],
  ["Growth", "$70", "15", "about $4.67", "$8.75 (8 profiles)"],
  ["Agency Pro", "$99", "50", "about $1.98", "$3.96 (25 profiles)"],
];

const WORKSHEET_ROWS = [
  ["A", "Hours per week your team spends on posts, review replies, and reports today", "Your number"],
  ["B", "Loaded hourly cost of that person (salary plus overhead)", "Your number"],
  ["C", "Hours per week you expect to save with scheduling, templates, and automatic reports", "Your estimate"],
  ["D", "Monthly time value: C multiplied by B multiplied by 4.3 weeks", "Calculated"],
  ["E", "Average value of one new patient or customer", "Your number"],
  ["F", "New patients or customers per month needed to cover the plan: plan price divided by E", "Calculated"],
  ["G", "Does D alone cover the plan price? If not, is F realistic for your market?", "Your judgment"],
];

const FAQS = [
  {
    q: "Are there any long-term annual contracts or per-location surprise fees?",
    a: "No. Local Panda GMB Manager uses flat monthly billing at $50, $70, or $99 per month, and each plan covers a set number of profiles (5, 15, or 50). Many local SEO tools price per location instead, so check each vendor's site for its current pricing before you compare.",
  },
  {
    q: "Can I connect profiles owned by different client Gmail accounts?",
    a: "Yes. Local Panda supports multi-account Google OAuth and includes a client onboarding link (/connect) so clients can connect their profile securely without ever sharing their Google password.",
  },
  {
    q: "How does Local Panda keep automated review replies safe?",
    a: "The drip queue spaces responses at a maximum of 3 replies per day per profile with randomized wait times. You can also hold 1 star and 2 star reviews automatically so a team member reviews them first.",
  },
  {
    q: "Can I upgrade from $50 Starter to $70 Growth or $99 Agency Pro anytime?",
    a: "Yes. You can move up or down between plans as your client roster changes, with scheduled posts, templates, and backed up review history staying intact.",
  },
  {
    q: "Does a doctor's individual profile count as a separate profile?",
    a: "Yes. Every Google Business Profile you connect counts toward your plan limit, whether it is a clinic location or an individual practitioner listing. A clinic with four doctor profiles and one practice profile uses five profiles, which fits Starter.",
  },
  {
    q: "Is the WhatsApp AI agent included in Starter?",
    a: "WhatsApp alerts and weekly digests are an add-on on Starter and are included in Growth and Agency Pro. The digests summarize views, calls, directions, and new reviews, in English, Hindi, or Hinglish.",
  },
  {
    q: "Does Local Panda guarantee higher rankings or more reviews?",
    a: "No tool can honestly guarantee rankings. Local Panda helps your team keep posts, replies, and reporting consistent, and it backs up reviews. It never creates, buys, or gates reviews, because Google's policies prohibit fake engagement and review gating.",
  },
  {
    q: "Where does the performance data come from?",
    a: "Calls, direction requests, website clicks, Search and Maps impressions, and top search keywords come from Google's official Business Profile Performance API, the same source Google uses for the Performance view inside a profile.",
  },
  {
    q: "What if I need more than 50 profiles?",
    a: "Agency Pro covers up to 50 profiles. If you manage a franchise, hospital network, or larger agency roster, reach out through the contact page so we can discuss options.",
  },
];

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function PricingPage() {
  return (
    <div className="lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />
      <PublicNav />

      {/* Hero + 3 Pricing Cards */}
      <section className="lp-hero">
        <div className="lp-container">
          <div className="lp-text-center">
            <div className="lp-pill lp-pill-green">
              <ShieldCheck size={14} /> Flat Monthly Pricing, Zero Hidden Lock-In
            </div>
            <h1 className="lp-h1">Simple Pricing Built to Grow With You</h1>
            <p className="lp-lead">
              Every plan includes official Google Business Profile API sync, geo-tagged post scheduling, and review protection. Pick the tier that matches your profile volume.
            </p>
          </div>

          <div className="lp-pricing-grid">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`lp-price-card ${plan.highlight ? "featured" : ""}`}
              >
                <div>
                  <div className="lp-price-head">
                    <h2 className="lp-price-name">{plan.name}</h2>
                    {plan.badge && (
                      <span className="lp-price-badge">
                        <Sparkles size={12} /> {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="lp-price-amount-row">
                    <span className="lp-price-amount">${plan.price}</span>
                    <span className="lp-price-unit">USD / month</span>
                  </div>

                  <p className="lp-price-tagline">{plan.tagline}</p>

                  <div className="lp-price-divider" />

                  <ul className="lp-price-features">
                    {plan.features.map((feat) => (
                      <li key={feat} className="lp-price-feature">
                        <Check
                          size={16}
                          style={{
                            color: plan.highlight ? "#34d399" : "#2563eb",
                            flexShrink: 0,
                            marginTop: 2,
                          }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lp-price-footer">
                  <GetStartedButton
                    plan={plan.planValue}
                    className={`lp-btn lp-btn-full ${
                      plan.highlight ? "lp-btn-primary" : "lp-btn-dark"
                    }`}
                  >
                    {plan.cta} <ArrowRight size={15} />
                  </GetStartedButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Plan Request Form */}
      <section className="lp-section-sm">
        <div className="lp-container-md">
          <div className="lp-inquiry-box">
            <div>
              <div className="lp-pill" style={{ marginBottom: 12 }}>
                Fast Onboarding
              </div>
              <h2 className="lp-h2" style={{ fontSize: 26 }}>
                Ready to Start Your Plan?
              </h2>
              <p className="lp-section-sub" style={{ marginTop: 10 }}>
                Submit your name, phone number, and choose your plan ($50 Starter, $70 Growth, or $99 Agency Pro). We will activate your workspace and help connect your Google Business Profiles.
              </p>
            </div>
            <div className="lp-inquiry-box-form">
              <PlanInquiryForm
                defaultPlan="Growth ($70/mo)"
                sourcePage="/pricing"
                submitLabel="Get Started Now"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How to pick a plan */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>01 &middot; Plan Selection Guide</h5>
          <h2>How to pick a plan by profile count and team size</h2>
          <p>
            Two questions decide most plan choices: how many Google Business Profiles you need to run, and how many people
            touch them each week. Count every listing you will connect, including individual doctor or practitioner profiles,
            then count the people who will write posts, approve replies, or send reports.
          </p>
          <DataTable
            caption="Plan picker: match your situation to a plan"
            headers={["Your situation", "Profiles", "Team", "Suggested plan", "Why"]}
            rows={DECISION_ROWS}
            highlightCol={3}
          />
          <ul>
            <li>
              <strong>Pick Starter</strong> if one person runs up to 5 profiles and 1-click templates are enough for replies.
            </li>
            <li>
              <strong>Pick Growth</strong> if you want AI replies, bulk scheduling, white label PDFs, or WhatsApp digests for
              owners, or if you manage 6 to 15 profiles.
            </li>
            <li>
              <strong>Pick Agency Pro</strong> if you need approvals between team members, unlimited rank grid scans, API
              access for n8n or Zapier, or room for up to 50 profiles.
            </li>
          </ul>
        </div>
      </section>

      {/* Cost per profile */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>02 &middot; Per-Profile Math</h5>
          <h2>Cost per profile: the simple math</h2>
          <p>
            Flat pricing gets cheaper per profile as you fill the plan. At full use, Starter works out to $50 divided by 5,
            which is $10 per profile per month. Growth is $70 divided by 15, about $4.67 per profile. Agency Pro is $99 divided
            by 50, about $1.98 per profile. The last column shows what happens if you only use part of the plan, which is
            normal while an agency is still adding clients.
          </p>
          <DataTable
            caption="Cost per profile per month (USD)"
            headers={["Plan", "Monthly price", "Profile limit", "Per profile at full use", "Per profile at partial use"]}
            rows={COST_ROWS}
            highlightCol={3}
          />
          <p>
            A practical rule: if you are paying for a higher plan mainly for its profile limit, check that you expect to fill
            at least half of it within a few months. If you are paying for it mainly for a feature (AI replies, team approvals,
            rank grids), the per profile number matters less than the time that feature saves.
          </p>
        </div>
      </section>

      {/* Full Feature Breakdown Table */}
      <section className="lp-section">
        <div className="lp-container-md">
          <h2 className="lp-h2 lp-text-center lp-mb-lg">
            Compare Local Panda GMB Manager Plans
          </h2>
          <div className="lp-table-wrap">
            <table className="lp-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="lp-col-center">Starter ($50)</th>
                  <th className="lp-col-center lp-col-highlight">Growth ($70)</th>
                  <th className="lp-col-center">Agency Pro ($99)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td style={{ fontWeight: 600, color: "#0f172a" }}>{row.feature}</td>
                    <td className="lp-col-center" style={{ color: "#475569" }}>{row.starter}</td>
                    <td className="lp-col-center lp-col-highlight">{row.growth}</td>
                    <td className="lp-col-center" style={{ fontWeight: 600, color: "#0f172a" }}>{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Included vs not included */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h2>What is included, and what is not</h2>
          <p>
            We would rather you know the limits before you sign up. Local Panda is software that runs the weekly Google
            Business Profile routine. It is not a review generation service and not a full local SEO suite.
          </p>
          <div className="lp-grid-2">
            <div className="lp-card">
              <h3 className="lp-card-title">Included in every plan</h3>
              <ul>
                <li>Official Google OAuth connection and profile sync</li>
                <li>Unlimited scheduled and instant posts</li>
                <li>Image compression to about 160 KB, keyword filenames, and GPS EXIF geo-tagging</li>
                <li>Policy Guard for phone numbers and URLs in post text, plus the 48 hour duplicate guard</li>
                <li>Review Centre with 1-click templates, the 3 per day drip queue, and the 1 to 2 star hold</li>
                <li>Review Drop Vault with a Removed Reviews view</li>
                <li>Performance dashboard from the Business Profile Performance API</li>
              </ul>
            </div>
            <div className="lp-card">
              <h3 className="lp-card-title">Not included</h3>
              <ul>
                <li>Buying, writing, or gating reviews (prohibited by Google policy)</li>
                <li>Citation building or directory syndication across other sites</li>
                <li>Website hosting, design, or on page SEO work</li>
                <li>Guaranteed rankings, call volumes, or review counts</li>
                <li>Reinstating removed reviews directly (only Google can do that)</li>
              </ul>
            </div>
          </div>
          <p>
            For the review policy details, read Google&apos;s{" "}
            <a href={SOURCES.googleFakeEngagementPolicy.url} target="_blank" rel="noopener noreferrer">
              user contributed content policy
            </a>
            , which prohibits fake engagement, incentivized reviews, review gating, and conflict of interest reviews.
          </p>
        </div>
      </section>

      {/* Fair cost comparison */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h2>A fair way to compare against per location tools</h2>
          <p>
            Many local SEO platforms price each location separately. That is not wrong: per location tools often bundle
            things Local Panda does not do. The fair comparison is to list the jobs you actually need done, then price each
            tool for your real profile count. Based on publicly listed information at the time of writing:
          </p>
          <ul>
            <li>
              <strong>BrightLocal</strong> is strong at audits, citation building, and rank tracking, with per location tiers.
              If citations are your main need, it may be the better fit. See{" "}
              <Link href="/compare/local-panda-vs-brightlocal">Local Panda vs BrightLocal</Link>.
            </li>
            <li>
              <strong>Birdeye</strong> uses quote led enterprise pricing, often reported in the hundreds of dollars per location
              per month on annual contracts. Check the vendor&apos;s site for current pricing. See{" "}
              <Link href="/compare/local-panda-vs-birdeye">Local Panda vs Birdeye</Link>.
            </li>
            <li>
              <strong>Grexa AI</strong> is a mobile first AI assistant aimed at single small businesses. See{" "}
              <Link href="/compare/local-panda-vs-grexa">Local Panda vs Grexa AI</Link>.
            </li>
          </ul>
          <p>
            To compare, take the other tool&apos;s listed per location price, multiply it by your profile count, and set that
            next to the Local Panda plan that covers the same count. Then subtract the features you would not use. All three
            comparisons are collected on the <Link href="/compare">compare page</Link>.
          </p>
          <div className="lp-example-box">
            <h5 className="lp-example-label">Example scenario</h5>
            <h4>Comparing flat tier pricing at 15 profiles</h4>
            <p>
              An agency manages 12 clinic profiles. On a per location tool, the monthly cost is that tool&apos;s per location
              price multiplied by 12. On Local Panda, 12 profiles fit inside Growth at $70 per month, about $5.83 per profile.
              If the agency also needs citation building, it might keep a citation tool for those clients and use Local Panda
              for the weekly posting, reply, and reporting work.
            </p>
          </div>
        </div>
      </section>

      {/* ROI worksheet */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h2>ROI worksheet: fill in your own numbers</h2>
          <p>
            We do not publish average return figures, because results depend on your category, city, and starting point.
            Instead, use this worksheet. Fill in the lines marked as your number, calculate the rest, and decide whether the
            plan pays for itself in time saved alone or needs new business to justify it.
          </p>
          <DataTable
            caption="Local Panda ROI worksheet"
            headers={["Line", "What to fill in", "Source"]}
            rows={WORKSHEET_ROWS}
          />
          <div className="lp-example-box">
            <h5 className="lp-example-label">How to read it (example only)</h5>
            <h4>Quick monthly ROI check</h4>
            <p>
              Suppose a clinic&apos;s value per new patient (line E) is $100 and it picks Growth at $70. Line F is $70 divided
              by $100, so the plan covers its cost if it brings in less than one extra patient per month, before counting any
              staff time saved. These numbers are placeholders. Use your own.
            </p>
          </div>
        </div>
      </section>

      {/* Expert quote */}
      <section className="lp-section-sm">
        <div className="lp-container-md">
          <ExpertQuote quote="We priced Local Panda by profile count because that is how our own agency work scales. A clinic with five doctor profiles needs five review queues and five posting calendars, and the software should make the fifth one as easy as the first." />
        </div>
      </section>

      {/* 2026 pricing context */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h2>What changed in 2026 and what to plan for in 2027: why more profiles need active management</h2>
          <p>
            A few years ago, many businesses set up a profile once and left it. In 2026 that stopped working, and it changes
            how you should budget. Each location now needs its own weekly routine, which is why per profile cost matters.
          </p>
          <ul>
            <li>
              <strong>Recency is a buying filter.</strong> The{" "}
              <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
                BrightLocal Local Consumer Review Survey
              </a>{" "}
              found that 74% of consumers focus on reviews from the last 3 months and 68% require at least 4.0 stars. A
              location without recent, answered reviews loses calls even if its overall rating is fine.
            </li>
            <li>
              <strong>AI discovery is growing.</strong>{" "}
              <a href={SOURCES.brightlocalAiTrust.url} target="_blank" rel="noopener noreferrer">
                BrightLocal
              </a>{" "}
              reports 45% of consumers use AI tools for local recommendations, up from 6%, and{" "}
              <a href={SOURCES.selAiUsage6x.url} target="_blank" rel="noopener noreferrer">
                Search Engine Land
              </a>{" "}
              describes AI usage for local search growing about 6x. People find a business in an assistant and then check it
              on Maps.
            </li>
            <li>
              <strong>Google is stricter about reviews.</strong> About 292 million policy violating reviews were blocked or
              removed in the latest period of the{" "}
              <a href={SOURCES.googleMapsEnforcement.url} target="_blank" rel="noopener noreferrer">
                Google Maps enforcement report
              </a>
              , and Google can now pause new reviews on a profile during suspicious activity. Backups and clean review
              practices are part of the cost of running a profile.
            </li>
          </ul>
          <p>
            For 2027 budgeting,{" "}
            <a href={SOURCES.sejLocalKpis2027.url} target="_blank" rel="noopener noreferrer">
              Search Engine Journal
            </a>{" "}
            recommends tracking AI mentions, citations, and recommendations per location, and the{" "}
            <a href={SOURCES.whitesparkLsrf.url} target="_blank" rel="noopener noreferrer">
              Whitespark ranking factors report
            </a>{" "}
            now includes an AI search visibility section. Plan for some team time per location each month on those checks,
            on top of the posting and reply routine that Local Panda handles. If you expect to add locations or clients next
            year, choose the plan that fits where you will be in six months, not only today.
          </p>
          <p>
            Sarthak Jain, who leads RankVed&apos;s local search programs, plans this work with the{" "}
            <a href={SOURCES.rankvedSarthak.url} target="_blank" rel="noopener noreferrer">
              3:3 Framework
            </a>
            , covering AI assistants, the Google Maps local pack, and symptom based Google results. See the full feature list
            on the <Link href="/features">features page</Link> and setup steps in the <Link href="/guides">guides</Link>.
          </p>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="lp-section-sm">
        <div className="lp-container-sm">
          <div className="lp-text-center lp-mb-lg">
            <div className="lp-pill">
              <HelpCircle size={13} /> Common Questions
            </div>
            <h2 className="lp-h2">Pricing &amp; Billing FAQ</h2>
          </div>

          <div className="lp-faq-list">
            {FAQS.map((item) => (
              <div key={item.q} className="lp-faq-item">
                <h4 className="lp-faq-q">{item.q}</h4>
                <p className="lp-faq-a">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="lp-text-center lp-mt-lg">
            <p style={{ fontSize: 14, color: "#475569", marginBottom: 10 }}>
              Want to see how our $50 to $99 plans stack up against other Google Business Profile tools?
            </p>
            <Link
              href="/compare"
              style={{
                fontSize: 14.5,
                fontWeight: 700,
                color: "#2563eb",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              Compare Local Panda vs Grexa AI, BrightLocal &amp; Birdeye <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="lp-section-sm">
        <div className="lp-container-md">
          <AuthorBox
            label="Written by"
            reviewNote="Pricing and plan limits checked December 2026. Reviewed against Google Business Profile policies."
          />
          <SourceList
            sources={pickSources([
              "brightlocalLcrs",
              "brightlocalAiTrust",
              "selAiUsage6x",
              "googleMapsEnforcement",
              "googleFakeEngagementPolicy",
              "sejLocalKpis2027",
              "whitesparkLsrf",
            ])}
          />
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { Check, Sparkles, ShieldCheck, ArrowRight, HelpCircle } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import { PlanInquiryForm } from "@/components/marketing/PlanInquiryForm";

export const metadata: Metadata = {
  title: "Pricing ($50, $70, $99/mo) | Local Panda GMB Manager",
  description:
    "Simple, transparent pricing for Local Panda GMB Manager. Choose Starter at $50/month, Growth at $70/month, or Agency Pro at $99/month with no surprise enterprise contracts.",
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
      "1-click crisp review reply templates",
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
  { feature: "AI & Crisp Template Review Auto-Replies", starter: "Templates", growth: "AI + Templates", pro: "AI + Templates" },
  { feature: "Safe 3/Day Drip Queue & Negative Hold", starter: "Included", growth: "Included", pro: "Included" },
  { feature: "Deleted Review Protection Vault", starter: "Included", growth: "Included", pro: "Included + Appeals" },
  { feature: "White-Label Monthly PDF Reports", starter: "Standard", growth: "White-Label", pro: "White-Label" },
  { feature: "WhatsApp AI Client Agent & Digests", starter: "Add-on", growth: "Included", pro: "Included" },
  { feature: "5x5 Local Map Rank Grid Tracker", starter: "Not included", growth: "5 scans/mo", pro: "Unlimited" },
  { feature: "Team Members & API Keys", starter: "1 user", growth: "Up to 5 users", pro: "Unlimited + API" },
];

const FAQS = [
  {
    q: "Are there any long-term annual contracts or per-location surprise fees?",
    a: "No. Local Panda GMB Manager uses flat, predictable monthly billing at $50, $70, or $99 per month. Unlike enterprise platforms that charge $299 or more for every single location, you can manage multiple profiles under one clear plan.",
  },
  {
    q: "Can I connect profiles owned by different client Gmail accounts?",
    a: "Yes. Local Panda supports multi-account Google OAuth and includes a dedicated client onboarding link so clients can connect their profile securely without ever sharing their Google password.",
  },
  {
    q: "How does Local Panda keep automated review replies safe?",
    a: "Our built-in drip queue spaces responses naturally at a maximum of 3 replies per day per profile with randomized wait times. You can also hold 1-star and 2-star reviews automatically so a team member reviews them first.",
  },
  {
    q: "Can I upgrade from $50 Starter to $70 Growth or $99 Agency Pro anytime?",
    a: "Yes. You can move up or down between plans as your client roster changes, with all scheduled posts, templates, and backed-up review history staying intact.",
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
                <h3 className="lp-faq-q">{item.q}</h3>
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

      <PublicFooter />
    </div>
  );
}

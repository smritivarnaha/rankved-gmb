import Link from "next/link";
import type { Metadata } from "next";
import { Check, Sparkles, ShieldCheck, ArrowRight, HelpCircle } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";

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
    <div className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />
      <PublicNav />

      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-5">
            <ShieldCheck size={14} /> Flat Monthly Pricing, Zero Hidden Lock-In
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
            Simple Pricing Built to Grow With You
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Every plan includes official Google Business Profile API sync, geo-tagged post scheduling, and review protection. Pick the tier that matches your profile volume.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-shadow ${
                plan.highlight
                  ? "bg-slate-950 text-white border-2 border-blue-500 shadow-2xl shadow-blue-900/20 relative"
                  : "bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-xl font-bold">{plan.name}</h2>
                  {plan.badge && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">
                      <Sparkles size={12} /> {plan.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-5xl font-extrabold tracking-tight">${plan.price}</span>
                  <span className={`text-sm font-medium ${plan.highlight ? "text-slate-300" : "text-slate-500"}`}>
                    USD / month
                  </span>
                </div>

                <p className={`mt-3 text-sm leading-relaxed ${plan.highlight ? "text-slate-300" : "text-slate-600"}`}>
                  {plan.tagline}
                </p>

                <div className={`my-6 h-px ${plan.highlight ? "bg-slate-800" : "bg-slate-100"}`} />

                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={16}
                        className={`shrink-0 mt-0.5 ${plan.highlight ? "text-emerald-400" : "text-blue-600"}`}
                      />
                      <span className={plan.highlight ? "text-slate-200" : "text-slate-700"}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="/login"
                  className={`w-full py-3.5 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                    plan.highlight
                      ? "bg-blue-600 text-white hover:bg-blue-500"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {plan.cta} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full Feature Breakdown Table */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 text-center mb-8">
          Compare Local Panda GMB Manager Plans
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600">
                <th className="py-4 px-5">Feature</th>
                <th className="py-4 px-5 text-center">Starter ($50)</th>
                <th className="py-4 px-5 text-center bg-blue-50/70 text-blue-800">Growth ($70)</th>
                <th className="py-4 px-5 text-center">Agency Pro ($99)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/60">
                  <td className="py-3.5 px-5 font-medium text-slate-800">{row.feature}</td>
                  <td className="py-3.5 px-5 text-center text-slate-600">{row.starter}</td>
                  <td className="py-3.5 px-5 text-center font-semibold text-blue-700 bg-blue-50/30">
                    {row.growth}
                  </td>
                  <td className="py-3.5 px-5 text-center text-slate-800 font-medium">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3">
          <HelpCircle size={14} /> Common Questions
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 text-center mb-10">
          Pricing &amp; Billing FAQ
        </h2>
        <div className="space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="p-6 rounded-2xl border border-slate-200 bg-slate-50/60">
              <h3 className="text-base font-bold text-slate-950">{item.q}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-600 mb-3">
            Want to see how our $50 to $99 plans stack up against other Google Business Profile tools?
          </p>
          <Link
            href="/compare"
            className="text-sm font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
          >
            Compare Local Panda vs Grexa AI, BrightLocal &amp; Birdeye <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

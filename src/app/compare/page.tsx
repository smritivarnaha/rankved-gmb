import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Scale, CheckCircle2 } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";

export const metadata: Metadata = {
  title: "Compare GBP Tools | Local Panda GMB Manager vs Grexa AI, BrightLocal & Birdeye",
  description:
    "Honest, side-by-side comparisons of Local Panda GMB Manager against Grexa AI, BrightLocal, and Birdeye across AI posting, review auto-replies, rank tracking, and monthly pricing.",
  keywords: [
    "Local Panda GMB Manager vs Grexa AI",
    "Local Panda vs BrightLocal",
    "Local Panda vs Birdeye",
    "best Google Business Profile management software",
    "Grexa AI alternative for agencies",
  ],
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: "Compare Local Panda GMB Manager Against Top GBP Platforms",
    description:
      "See how Local Panda GMB Manager ($50, $70, $99/mo) compares to Grexa AI, BrightLocal, and Birdeye for agencies, clinics, and local brands.",
    url: "/compare",
    type: "website",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager comparison hub overview",
      },
    ],
  },
};

const COMPARE_CARDS = [
  {
    href: "/compare/local-panda-vs-grexa",
    title: "Local Panda GMB Manager vs Grexa AI",
    tag: "Most Popular Comparison",
    summary:
      "Grexa AI is built as a mobile-first assistant for single small shops. Local Panda GMB Manager adds multi-account agency workspaces, bulk CSV scheduling, GPS geo-EXIF tagging, 3/day safe review drip throttling, deleted review appeal vaults, and white-label PDF reports.",
    highlights: [
      "Flat $50 / $70 / $99 plans covering 5 to 50 profiles",
      "Built-in deleted review vault & Google Support appeal templates",
      "Desktop agency command centre plus WhatsApp AI client digests",
    ],
  },
  {
    href: "/compare/local-panda-vs-brightlocal",
    title: "Local Panda GMB Manager vs BrightLocal",
    tag: "Agencies & Local SEOs",
    summary:
      "BrightLocal shines at local SEO audits and pay-as-you-go citations, with review tools locked to its highest per-location tier. Local Panda focuses on daily execution: AI post automation, safe review auto-replies, WhatsApp client reporting, and 5x5 map rank grids in one flat plan.",
    highlights: [
      "No steep per-location pricing jump across 10 to 50 profiles",
      "1-click AI & crisp template replies included from Growth tier",
      "WhatsApp automated weekly digests built in natively",
    ],
  },
  {
    href: "/compare/local-panda-vs-birdeye",
    title: "Local Panda GMB Manager vs Birdeye",
    tag: "Transparent Pricing vs Enterprise",
    summary:
      "Birdeye is a large quote-led enterprise customer experience platform often estimated around $299+ per location per month on annual agreements. Local Panda delivers core Google Business Profile growth automation at $50 to $99 per month total.",
    highlights: [
      "Public transparent monthly pricing with zero annual lock-in",
      "Purpose-built for Google Business Profile rankings, posts & reviews",
      "Fast 2-minute OAuth setup without lengthy enterprise onboarding",
    ],
  },
];

export default function CompareHubPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicNav />

      <section className="bg-slate-50 border-b border-slate-200/70 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-5">
            <Scale size={13} /> Transparent Software Comparisons
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">
            How <span className="text-blue-600">Local Panda GMB Manager</span> Compares
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Choosing Google Business Profile software comes down to workflow speed, AI quality, review safety, and predictable pricing. Explore our detailed comparisons below.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {COMPARE_CARDS.map((card) => (
            <div
              key={card.href}
              className="rounded-3xl border border-slate-200 bg-white p-7 flex flex-col justify-between hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold mb-4">
                  {card.tag}
                </span>
                <h2 className="text-xl font-bold text-slate-950 mb-3">{card.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{card.summary}</p>
                <ul className="space-y-2.5 mb-6">
                  {card.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={card.href}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold text-center hover:bg-blue-600 transition-colors inline-flex items-center justify-center gap-2"
              >
                Read Full Comparison <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>

        {/* High-Level Matrix */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-6 text-center">
            At-a-Glance Comparison Matrix
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <th className="py-4 px-4">Criteria</th>
                  <th className="py-4 px-4 bg-blue-50 text-blue-900">Local Panda GMB Manager</th>
                  <th className="py-4 px-4">Grexa AI</th>
                  <th className="py-4 px-4">BrightLocal</th>
                  <th className="py-4 px-4">Birdeye</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3.5 px-4 font-semibold">Starting Price</td>
                  <td className="py-3.5 px-4 font-bold text-blue-700 bg-blue-50/30">$50 / $70 / $99 mo (multi-profile)</td>
                  <td className="py-3.5 px-4 text-slate-600">SMB mobile subscription tiers</td>
                  <td className="py-3.5 px-4 text-slate-600">~$39 to $65+/mo per location tier</td>
                  <td className="py-3.5 px-4 text-slate-600">Quote-led (~$299+/loc/mo est.)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold">Geo-EXIF &amp; Bulk CSV Posts</td>
                  <td className="py-3.5 px-4 font-semibold text-emerald-700 bg-blue-50/30">Built-in</td>
                  <td className="py-3.5 px-4 text-slate-600">AI photo &amp; post assistant</td>
                  <td className="py-3.5 px-4 text-slate-600">Scheduling on Manage/Grow</td>
                  <td className="py-3.5 px-4 text-slate-600">Social add-on on higher tiers</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold">Safe 3/Day Review Drip</td>
                  <td className="py-3.5 px-4 font-semibold text-emerald-700 bg-blue-50/30">Yes + 1-2 Star Hold</td>
                  <td className="py-3.5 px-4 text-slate-600">Automated replies</td>
                  <td className="py-3.5 px-4 text-slate-600">Grow tier only</td>
                  <td className="py-3.5 px-4 text-slate-600">AI replies included</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold">Deleted Review Vault &amp; Appeals</td>
                  <td className="py-3.5 px-4 font-semibold text-emerald-700 bg-blue-50/30">Included on all plans</td>
                  <td className="py-3.5 px-4 text-slate-600">Not core focus</td>
                  <td className="py-3.5 px-4 text-slate-600">Monitoring only</td>
                  <td className="py-3.5 px-4 text-slate-600">Monitoring only</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold">WhatsApp Client Digests</td>
                  <td className="py-3.5 px-4 font-semibold text-emerald-700 bg-blue-50/30">Native AI Agent</td>
                  <td className="py-3.5 px-4 text-slate-600">WhatsApp customer chat agent</td>
                  <td className="py-3.5 px-4 text-slate-600">Email &amp; PDF reports</td>
                  <td className="py-3.5 px-4 text-slate-600">SMS / Webchat inbox</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

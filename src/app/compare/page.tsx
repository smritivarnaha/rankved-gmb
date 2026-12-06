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
    <div className="lp-page">
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <Scale size={13} /> Transparent Software Comparisons
          </div>
          <h1 className="lp-h1">
            How <span className="lp-accent">Local Panda GMB Manager</span> Compares
          </h1>
          <p className="lp-lead">
            Choosing Google Business Profile software comes down to workflow speed, AI quality, review safety, and predictable pricing. Explore our detailed comparisons below.
          </p>
        </div>
      </section>

      <main className="lp-container lp-section lp-stack-lg">
        {/* Cards */}
        <div className="lp-grid-3">
          {COMPARE_CARDS.map((card) => (
            <div key={card.href} className="lp-compare-card">
              <div>
                <span className="lp-pill" style={{ marginBottom: 14 }}>
                  {card.tag}
                </span>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "#020617", marginBottom: 12 }}>
                  {card.title}
                </h2>
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.65, marginBottom: 18 }}>
                  {card.summary}
                </p>
                <ul className="lp-checklist" style={{ marginBottom: 24 }}>
                  {card.highlights.map((h) => (
                    <li key={h} className="lp-checklist-item" style={{ fontSize: 13 }}>
                      <CheckCircle2 size={15} className="lp-icon-green" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={card.href} className="lp-btn lp-btn-dark lp-btn-full">
                Read Full Comparison <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>

        {/* High-Level Matrix */}
        <section>
          <h2 className="lp-h2 lp-text-center lp-mb-md">At-a-Glance Comparison Matrix</h2>
          <div className="lp-table-wrap">
            <table className="lp-table">
              <thead>
                <tr>
                  <th>Criteria</th>
                  <th className="lp-col-highlight">Local Panda GMB Manager</th>
                  <th>Grexa AI</th>
                  <th>BrightLocal</th>
                  <th>Birdeye</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 600 }}>Starting Price</td>
                  <td className="lp-col-highlight">$50 / $70 / $99 mo (multi-profile)</td>
                  <td>SMB mobile subscription tiers</td>
                  <td>~$39 to $65+/mo per location tier</td>
                  <td>Quote-led (~$299+/loc/mo est.)</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600 }}>Geo-EXIF &amp; Bulk CSV Posts</td>
                  <td className="lp-col-highlight" style={{ color: "#047857" }}>Built-in</td>
                  <td>AI photo &amp; post assistant</td>
                  <td>Scheduling on Manage/Grow</td>
                  <td>Social add-on on higher tiers</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600 }}>Safe 3/Day Review Drip</td>
                  <td className="lp-col-highlight" style={{ color: "#047857" }}>Yes + 1-2 Star Hold</td>
                  <td>Automated replies</td>
                  <td>Grow tier only</td>
                  <td>AI replies included</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600 }}>Deleted Review Vault &amp; Appeals</td>
                  <td className="lp-col-highlight" style={{ color: "#047857" }}>Included on all plans</td>
                  <td>Not core focus</td>
                  <td>Monitoring only</td>
                  <td>Monitoring only</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 600 }}>WhatsApp Client Digests</td>
                  <td className="lp-col-highlight" style={{ color: "#047857" }}>Native AI Agent</td>
                  <td>WhatsApp customer chat agent</td>
                  <td>Email &amp; PDF reports</td>
                  <td>SMS / Webchat inbox</td>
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

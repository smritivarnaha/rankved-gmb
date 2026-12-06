import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Sparkles, Users, MapPin, ArrowRight, CheckCircle2, HeartPulse } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";

export const metadata: Metadata = {
  title: "About Us | Local Panda GMB Manager by RankVed Healthcare Martech Agency",
  description:
    "Discover how RankVed Healthcare Martech Agency built Local Panda GMB Manager and helped 110+ healthcare clients grow patient calls, Google Maps rankings, and review trust.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Local Panda GMB Manager | Built by RankVed Healthcare Martech Agency",
    description:
      "The story behind Local Panda GMB Manager and how it helps 110+ healthcare clinics, hospitals, and local brands grow on Google Search & Maps.",
    url: "/about",
    type: "website",
  },
};

const IMPACT_STATS = [
  {
    stat: "110+",
    label: "Healthcare clients, clinics, and specialist practices supported across Google Search & Maps",
    source: "RankVed Healthcare Martech Agency Portfolio",
  },
  {
    stat: "3/Day",
    label: "Safe review drip throttling per profile with automatic 1-2 star negative feedback hold",
    source: "Built-In Healthcare Reputation Guard",
  },
  {
    stat: "100%",
    label: "Review backup coverage with 1-click Google Support appeal evidence for removed reviews",
    source: "Automatic Review Drop Vault",
  },
  {
    stat: "15 Min",
    label: "Weekly workflow to schedule geo-tagged posts and send WhatsApp digests to busy doctors",
    source: "Agency Operations Benchmark",
  },
];

export default function AboutPage() {
  return (
    <div className="lp-page">
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <Users size={13} /> A Product of RankVed Healthcare Martech Agency
          </div>
          <h1 className="lp-h1">
            Built Inside a Real Agency Serving{" "}
            <span className="lp-accent">110+ Healthcare Clients</span>
          </h1>
          <p className="lp-lead">
            Local Panda GMB Manager is a flagship product of{" "}
            <a
              href="https://rankved.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", fontWeight: 700, textDecoration: "underline" }}
            >
              RankVed Healthcare Martech Agency
            </a>
            . We did not build this tool from guesswork. We engineered it to solve the real, daily Google Business Profile bottlenecks of over 110 doctors, dental studios, physiotherapy clinics, and multi-specialty hospitals.
          </p>
        </div>
      </section>

      <main className="lp-container-md lp-section lp-stack-lg">
        {/* Impact Stats */}
        <section>
          <div className="lp-stats-grid">
            {IMPACT_STATS.map((item) => (
              <div key={item.stat} className="lp-stat-card">
                <div>
                  <div className="lp-stat-num">{item.stat}</div>
                  <p className="lp-stat-label">{item.label}</p>
                </div>
                <p className="lp-stat-source">{item.source}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The Origin Story */}
        <section className="lp-card" style={{ padding: "36px 38px" }}>
          <div className="lp-pill" style={{ marginBottom: 14 }}>
            <HeartPulse size={13} /> Our Story
          </div>
          <h2 className="lp-h2" style={{ marginBottom: 16 }}>
            Why RankVed Healthcare Martech Agency Built Local Panda GMB Manager
          </h2>
          <div className="lp-article-prose" style={{ fontSize: 15.5 }}>
            <p>
              When{" "}
              <a
                href="https://rankved.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
              >
                RankVed Healthcare Martech Agency
              </a>{" "}
              scaled past 110+ healthcare clients, our team hit the exact wall every growing agency and multi-location clinic faces. Managing Google Business Profiles across dozens of separate doctor Gmail accounts took hours of manual logins every day. One small mistake, like posting a clinic phone number inside GBP copy or replying too fast to old reviews, could trigger rejections or suspend hard-earned visibility.
            </p>
            <p>
              Existing software gave us two frustrating choices: pay $299 or more per location every month for bloated enterprise platforms, or juggle cheap schedulers that lacked GPS geo-EXIF tagging, doctor-friendly review phrasing, deleted review backups, and automated WhatsApp client reporting.
            </p>
            <p>
              So we built our own internal operating system and refined it across thousands of live posts, patient review replies, and local rank grids for our 110+ healthcare partners. Doctors began seeing steadier map pack rankings, higher direct phone call clicks, zero lost review records when Google spam filters misfired, and clear weekly WhatsApp progress updates without needing to learn complex SEO dashboards. Today, that exact battle-tested system is available to agencies, clinics, and local businesses everywhere as <strong>Local Panda GMB Manager</strong>.
            </p>
          </div>
        </section>

        {/* How It Benefitted 110+ Clients + Principles */}
        <section className="lp-grid-2">
          <div className="lp-card">
            <div className="lp-card-icon">
              <Sparkles size={20} />
            </div>
            <h2 className="lp-card-title" style={{ fontSize: 21 }}>
              How It Helps 110+ Healthcare Clients Every Week
            </h2>
            <ul className="lp-checklist" style={{ marginTop: 10 }}>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Consistent Local Visibility:</strong> Geo-tagged treatment posts publish on schedule with policy guardrails that prevent Google rejections.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Patient-Safe Review Care:</strong> Warm AI and crisp template replies adapt to individual doctors or full clinics while holding 1-2 star feedback for human escalation.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Zero Lost Review Proof:</strong> Every review is backed up automatically so clinics have exact Review IDs and dates ready whenever Google removes genuine feedback.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Effortless Doctor Reporting:</strong> Busy clinic founders receive weekly WhatsApp digests and white-label Monthly PDF reports showing real calls and directions.
                </span>
              </li>
            </ul>
          </div>

          <div className="lp-card">
            <div className="lp-card-icon">
              <ShieldCheck size={20} />
            </div>
            <h2 className="lp-card-title" style={{ fontSize: 21 }}>
              Our Engineering &amp; Pricing Commitments
            </h2>
            <ul className="lp-checklist" style={{ marginTop: 10 }}>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>Official Google API Compliance:</strong> Every post sync, review reply, and insight metric runs through sanctioned Google OAuth 2.0 connections.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>48-Hour Duplicate &amp; Cron Guards:</strong> Automatic safety checks eliminate double posting and recover missed scheduled slots reliably.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>Transparent Flat Pricing:</strong> Clear $50, $70, and $99 monthly plans covering 5 to 50 profiles with zero surprise enterprise contracts.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>Backed by RankVed:</strong> Actively maintained by{" "}
                  <a
                    href="https://rankved.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
                  >
                    RankVed Healthcare Martech Agency
                  </a>{" "}
                  based on real client SEO performance data.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Product Snapshot */}
        <section>
          <div className="lp-screenshot-card">
            <img
              src="/showcase/local-panda-gmb-manager-dashboard-overview.png"
              alt="Local Panda GMB Manager multi-location dashboard workspace"
              width={1280}
              height={800}
              loading="lazy"
              className="lp-screenshot-img"
            />
          </div>
          <div className="lp-note-box" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <MapPin size={16} style={{ color: "#2563eb" }} />
              <span>
                <strong>Headquarters:</strong>{" "}
                <a
                  href="https://rankved.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
                >
                  RankVed Healthcare Martech Agency
                </a>
                , Q-13 Shatabdipuram, Gwalior, M.P 477005, India.
              </span>
            </div>
            <Link href="/contact" className="lp-read-more">
              Contact Our Team <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="lp-cta-banner">
          <h2 className="lp-cta-title">Bring Agency-Tested GBP Automation to Your Clinics</h2>
          <p className="lp-cta-sub">
            Tell us your name, phone number, and preferred plan ($50, $70, or $99/mo) to get started with Local Panda GMB Manager.
          </p>
          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started Today <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/features" className="lp-btn lp-btn-ghost-dark">
              Explore All Features
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

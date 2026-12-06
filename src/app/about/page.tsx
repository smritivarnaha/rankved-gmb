import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Sparkles, Users, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";

export const metadata: Metadata = {
  title: "About Us | Local Panda GMB Manager",
  description:
    "Learn about Local Panda GMB Manager, our mission to simplify Google Business Profile growth for clinics, local businesses, and agencies with safe AI automation and flat monthly pricing.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Local Panda GMB Manager",
    description:
      "Built for fast daily Google Business Profile automation without $299/location enterprise lock-in.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="lp-page">
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <Users size={13} /> About Local Panda GMB Manager
          </div>
          <h1 className="lp-h1">
            Built to Make Google Business Profile Growth{" "}
            <span className="lp-accent">Fast, Safe, and Predictable</span>
          </h1>
          <p className="lp-lead">
            Local Panda GMB Manager is a product of{" "}
            <a
              href="https://rankved.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
            >
              RankVed Healthcare Martech Agency
            </a>
            , created for clinics, doctors, local businesses, and marketing agencies who wanted real daily automation instead of bloated spreadsheets or overpriced enterprise contracts.
          </p>
        </div>
      </section>

      <main className="lp-container-md lp-section lp-stack-lg">
        {/* Story & Mission */}
        <section className="lp-grid-2">
          <div className="lp-card">
            <div className="lp-card-icon">
              <Sparkles size={20} />
            </div>
            <h2 className="lp-card-title" style={{ fontSize: 21 }}>
              Why We Built Local Panda
            </h2>
            <p className="lp-card-text" style={{ fontSize: 15 }}>
              Managing 5 to 50 Google Business Profiles manually takes hours of repetitive logins, image resizing, geo-tagging, and review replies every single week. Existing enterprise suites often charge $299+ per location, while lightweight mobile apps lack agency controls, bulk CSV scheduling, and deleted review protection.
            </p>
            <p className="lp-card-text" style={{ fontSize: 15, marginTop: 12 }}>
              Developed by{" "}
              <a
                href="https://rankved.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
              >
                RankVed Healthcare Martech Agency
              </a>
              , Local Panda GMB Manager brings AI post scheduling, GPS EXIF tagging, safe 3/day review drip replies, permanent review backups, 5x5 local map rank grids, and WhatsApp client digests into one fast command centre starting at $50/month.
            </p>
          </div>

          <div className="lp-card">
            <div className="lp-card-icon">
              <ShieldCheck size={20} />
            </div>
            <h2 className="lp-card-title" style={{ fontSize: 21 }}>
              Our Product Principles
            </h2>
            <ul className="lp-checklist" style={{ marginTop: 8 }}>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Official Google API Compliance:</strong> Every post sync, review reply, and insight metric uses sanctioned Google OAuth 2.0 connections.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Safety-First Automation:</strong> Built-in GBP policy checks, 48-hour duplicate guards, 3/day reply drip throttling, and 1 to 2 star review holds.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Transparent Flat Pricing:</strong> Clear $50, $70, and $99 monthly plans with zero hidden per-location surprises.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Proof Clients Can See:</strong> White-label Monthly PDFs and automated WhatsApp digests keep local business owners confident every week.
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
                <strong>Headquarters:</strong> Q-13 Shatabdipuram, Gwalior, M.P 477005, India &middot; Serving local businesses and agencies globally.
              </span>
            </div>
            <Link href="/contact" className="lp-read-more">
              Contact Our Team <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="lp-cta-banner">
          <h2 className="lp-cta-title">Ready to Simplify Your Local SEO Operations?</h2>
          <p className="lp-cta-sub">
            Tell us your name, phone number, and preferred plan ($50, $70, or $99/mo) and get started with Local Panda GMB Manager.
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

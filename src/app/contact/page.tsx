import Link from "next/link";
import type { Metadata } from "next";
import { Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { PlanInquiryForm } from "@/components/marketing/PlanInquiryForm";

export const metadata: Metadata = {
  title: "Contact Us & Plan Inquiry | Local Panda GMB Manager",
  description:
    "Contact Local Panda GMB Manager or submit your name, phone number, and preferred plan ($50, $70, or $99/month) to activate your Google Business Profile automation workspace.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Local Panda GMB Manager",
    description:
      "Request onboarding, ask pricing questions, or get support for Local Panda GMB Manager.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="lp-page">
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <PhoneCall size={13} /> Contact &amp; Plan Onboarding
          </div>
          <h1 className="lp-h1">
            Talk With <span className="lp-accent">Local Panda GMB Manager</span>
          </h1>
          <p className="lp-lead">
            Ready to activate a $50 Starter, $70 Growth, or $99 Agency Pro plan, or have questions about migrating multiple client profiles? Submit the form below and our team will contact you directly.
          </p>
        </div>
      </section>

      <main className="lp-container lp-section lp-stack-lg">
        <div className="lp-inquiry-box">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <h2 className="lp-h2" style={{ fontSize: 26 }}>
                Request Your Plan or Demo
              </h2>
              <p className="lp-section-sub" style={{ marginTop: 10 }}>
                Share your name, phone or WhatsApp number, and choose the monthly plan that fits your profile count. We help onboard single clinics and 50-location agencies alike.
              </p>
            </div>

            <div className="lp-card" style={{ padding: 22 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 14 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <Mail size={18} className="lp-icon-blue" />
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>Support Email</div>
                    <a
                      href="mailto:rankved.business@gmail.com"
                      style={{ color: "#2563eb", fontWeight: 500 }}
                    >
                      rankved.business@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <MapPin size={18} className="lp-icon-blue" />
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>Office Address</div>
                    <div style={{ color: "#475569" }}>
                      Q-13 Shatabdipuram, Gwalior, M.P 477005, India
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <ShieldCheck size={18} className="lp-icon-green" />
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>Client Profile Link</div>
                    <div style={{ color: "#475569" }}>
                      Already have an account?{" "}
                      <Link href="/connect" style={{ color: "#2563eb", fontWeight: 600 }}>
                        Connect a Google Business Profile
                      </Link>
                      .
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lp-inquiry-box-form">
            <PlanInquiryForm
              defaultPlan="Growth ($70/mo)"
              sourcePage="/contact"
              showMessage={true}
              showEmail={true}
              submitLabel="Submit Inquiry"
            />
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

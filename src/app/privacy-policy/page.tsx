import Link from "next/link";
import type { Metadata } from "next";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";

export const metadata: Metadata = {
  title: "Privacy Policy | Local Panda GMB Manager",
  description:
    "Privacy Policy for Local Panda GMB Manager explaining how we collect, use, and protect your personal and Google Business Profile data.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="lp-page lp-page-muted">
      <PublicNav />

      <main className="lp-legal-wrap">
        <div className="lp-legal-card">
          <p className="lp-legal-eyebrow">Local Panda GMB Manager</p>
          <h1 className="lp-legal-title">Privacy Policy</h1>
          <p className="lp-legal-date">Last Updated: December 6, 2026</p>

          <div className="lp-legal-body">
            <section>
              <h2>1. Introduction</h2>
              <p>
                Welcome to <strong>Local Panda GMB Manager</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how Local Panda GMB Manager collects, uses, stores, and safeguards information when you use our Google Business Profile management platform and related services.
              </p>
            </section>

            <section>
              <h2>2. Information We Collect</h2>
              <p>
                We collect information that you voluntarily provide when you register for or use Local Panda GMB Manager, connect your Google Business Profile account, or contact us for support. This includes your name, email address, username, encrypted authentication credentials, and connected business profile details.
              </p>
            </section>

            <section>
              <h2>3. How We Use Google User Data</h2>
              <p>
                Local Panda GMB Manager connects to official Google Business Profile APIs to help you manage your business locations, schedule and publish posts, monitor and respond to customer reviews, and view search and Maps performance insights. We access, use, store, and process Google user data solely to deliver these requested features. We never sell, rent, or use your Google data for advertising or unrelated purposes.
              </p>
              <p style={{ marginTop: 10 }}>
                Our use and transfer to any other app of information received from Google APIs adheres strictly to the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
            </section>

            <section>
              <h2>4. Data Security</h2>
              <p>
                We implement technical and organizational safeguards including encrypted HTTPS transport, secure OAuth 2.0 token handling, and role-based access controls to protect your account and business profile information. While we follow industry security best practices, no method of electronic storage or transmission over the Internet is 100% secure.
              </p>
            </section>

            <section>
              <h2>5. Data Retention &amp; Revocation</h2>
              <p>
                We retain your account information and synced business profile records only as long as necessary to provide Local Panda GMB Manager services or as required by law. You may revoke Google API access at any time from your Google Account permissions page or request deletion of your account and stored data by contacting us.
              </p>
            </section>

            <section>
              <h2>6. Contact Us</h2>
              <p>
                If you have any questions, data deletion requests, or concerns regarding this Privacy Policy, please contact Local Panda GMB Manager at:
              </p>
              <div className="lp-legal-contact">
                <p style={{ fontWeight: 700, color: "#0f172a" }}>Local Panda GMB Manager</p>
                <p style={{ color: "#475569", marginTop: 4 }}>
                  Q-13 Shatabdipuram, Gwalior
                  <br />
                  M.P 477005, India
                </p>
                <p style={{ color: "#475569", marginTop: 10 }}>
                  <strong style={{ color: "#1e293b" }}>Support Email:</strong>{" "}
                  <a href="mailto:rankved.business@gmail.com">rankved.business@gmail.com</a>
                </p>
              </div>
              <p style={{ marginTop: 16, fontSize: 13.5 }}>
                Also review our <Link href="/terms-of-service">Terms of Service</Link>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";

export const metadata: Metadata = {
  title: "Terms of Service | Local Panda GMB Manager",
  description:
    "Terms of Service governing your use of Local Panda GMB Manager and its Google Business Profile management tools.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

export default function TermsOfService() {
  return (
    <div className="lp-page lp-page-muted">
      <PublicNav />

      <main className="lp-legal-wrap">
        <div className="lp-legal-card">
          <p className="lp-legal-eyebrow">Local Panda GMB Manager</p>
          <h1 className="lp-legal-title">Terms of Service</h1>
          <p className="lp-legal-date">Last Updated: December 6, 2026</p>

          <div className="lp-legal-body">
            <section>
              <h2>1. Agreement to Terms</h2>
              <p>
                By accessing or using <strong>Local Panda GMB Manager</strong> (&quot;the Service&quot;), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not access or use the Service.
              </p>
            </section>

            <section>
              <h2>2. Use of the Service</h2>
              <p>
                Local Panda GMB Manager enables authorized business owners and agencies to connect Google Business Profiles to schedule and publish updates, manage and respond to customer reviews, and monitor performance analytics. You agree to use the Service lawfully and in full compliance with all applicable Google Business Profile policies and Google APIs Terms of Service.
              </p>
              <ul className="lp-legal-list">
                <li>You must be at least 18 years old and authorized to manage the connected business profiles.</li>
                <li>You are responsible for safeguarding your account credentials and restricting unauthorized access.</li>
                <li>You agree not to misuse the Service or publish prohibited content on Google Business Profile.</li>
              </ul>
            </section>

            <section>
              <h2>3. Data and Privacy</h2>
              <p>
                Our collection, processing, and protection of personal and Google Business Profile information in connection with Local Panda GMB Manager is described in our{" "}
                <Link href="/privacy-policy">Privacy Policy</Link>.
              </p>
            </section>

            <section>
              <h2>4. Intellectual Property</h2>
              <p>
                The Local Panda GMB Manager platform, brand assets, interface design, features, and underlying software remain the exclusive property of Local Panda GMB Manager and its licensors. You retain full ownership of all posts, media, and business content you upload or manage through the Service.
              </p>
            </section>

            <section>
              <h2>5. Termination</h2>
              <p>
                We may suspend or terminate your access to Local Panda GMB Manager immediately if you violate these Terms or misuse connected third-party APIs. You may stop using the Service and disconnect your Google account at any time.
              </p>
            </section>

            <section>
              <h2>6. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, Local Panda GMB Manager and its team, partners, or affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, goodwill, or business interruption, resulting from your use of or inability to use the Service or third-party Google API outages.
              </p>
            </section>

            <section>
              <h2>7. Changes to Terms</h2>
              <p>
                We reserve the right to update or replace these Terms at any time. Continued use of Local Panda GMB Manager after updated Terms are posted constitutes acceptance of the revised Terms.
              </p>
            </section>

            <section>
              <h2>8. Contact Information</h2>
              <p>
                If you have questions about these Terms of Service, please contact Local Panda GMB Manager at:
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
            </section>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

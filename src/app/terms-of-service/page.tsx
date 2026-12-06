import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Local Panda GMB Manager",
  description:
    "Terms of Service governing your use of Local Panda GMB Manager and its Google Business Profile management tools.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#f8fafc] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white text-gray-900 border border-gray-200/80 rounded-2xl shadow-sm overflow-hidden">
        {/* Branded Header */}
        <div className="px-6 sm:px-10 py-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4 bg-[#fcfcfd]">
          <Link href="/login" className="flex items-center gap-3">
            <img
              src="/local-panda-logo.png"
              alt="Local Panda GMB Manager"
              className="h-9 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link href="/privacy-policy" className="text-gray-600 hover:text-gray-900">
              Privacy Policy
            </Link>
            <Link
              href="/login"
              className="px-3.5 py-1.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-10 py-10">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
            Local Panda GMB Manager
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
          <p className="text-sm text-gray-500 mb-8">Last Updated: December 6, 2026</p>

          <div className="space-y-6 text-[15px] leading-relaxed text-gray-700">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Agreement to Terms</h2>
              <p>
                By accessing or using <strong>Local Panda GMB Manager</strong> (&quot;the Service&quot;), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not access or use the Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Use of the Service</h2>
              <p>
                Local Panda GMB Manager enables authorized business owners and agencies to connect Google Business Profiles to schedule and publish updates, manage and respond to customer reviews, and monitor performance analytics. You agree to use the Service lawfully and in full compliance with all applicable Google Business Profile policies and Google APIs Terms of Service.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-700">
                <li>You must be at least 18 years old and authorized to manage the connected business profiles.</li>
                <li>You are responsible for safeguarding your account credentials and restricting unauthorized access.</li>
                <li>You agree not to misuse the Service or publish prohibited content on Google Business Profile.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Data and Privacy</h2>
              <p>
                Our collection, processing, and protection of personal and Google Business Profile information in connection with Local Panda GMB Manager is described in our{" "}
                <Link href="/privacy-policy" className="text-blue-600 hover:underline font-medium">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Intellectual Property</h2>
              <p>
                The Local Panda GMB Manager platform, brand assets, interface design, features, and underlying software remain the exclusive property of Local Panda GMB Manager and its licensors. You retain full ownership of all posts, media, and business content you upload or manage through the Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Termination</h2>
              <p>
                We may suspend or terminate your access to Local Panda GMB Manager immediately if you violate these Terms or misuse connected third-party APIs. You may stop using the Service and disconnect your Google account at any time.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, Local Panda GMB Manager and its team, partners, or affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, goodwill, or business interruption, resulting from your use of or inability to use the Service or third-party Google API outages.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Changes to Terms</h2>
              <p>
                We reserve the right to update or replace these Terms at any time. Continued use of Local Panda GMB Manager after updated Terms are posted constitutes acceptance of the revised Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Contact Information</h2>
              <p>
                If you have questions about these Terms of Service, please contact Local Panda GMB Manager at:
              </p>
              <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-200/70">
                <p className="font-semibold text-gray-900">Local Panda GMB Manager</p>
                <p className="text-gray-600 mt-1">
                  Q-13 Shatabdipuram, Gwalior<br />
                  M.P 477005, India
                </p>
                <div className="mt-3 space-y-1.5">
                  <p className="text-gray-600">
                    <span className="font-medium text-gray-800 mr-2">Support Email:</span>
                    <a href="mailto:rankved.business@gmail.com" className="text-blue-600 hover:underline">
                      rankved.business@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-10 py-4 bg-gray-50 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <img src="/local-panda-icon.png" alt="Local Panda" className="w-4 h-4 object-contain" />
            <span>&copy; {new Date().getFullYear()} Local Panda GMB Manager. All rights reserved.</span>
          </div>
          <Link href="/privacy-policy" className="text-blue-600 hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}

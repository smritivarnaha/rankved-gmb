import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Local Panda GMB Manager",
  description:
    "Privacy Policy for Local Panda GMB Manager explaining how we collect, use, and protect your personal and Google Business Profile data.",
};

export default function PrivacyPolicy() {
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
            <Link href="/terms-of-service" className="text-gray-600 hover:text-gray-900">
              Terms of Service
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mb-8">Last Updated: December 6, 2026</p>

          <div className="space-y-6 text-[15px] leading-relaxed text-gray-700">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Introduction</h2>
              <p>
                Welcome to <strong>Local Panda GMB Manager</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how Local Panda GMB Manager collects, uses, stores, and safeguards information when you use our Google Business Profile management platform and related services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Information We Collect</h2>
              <p>
                We collect information that you voluntarily provide when you register for or use Local Panda GMB Manager, connect your Google Business Profile account, or contact us for support. This includes your name, email address, username, encrypted authentication credentials, and connected business profile details.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">3. How We Use Google User Data</h2>
              <p>
                Local Panda GMB Manager connects to official Google Business Profile APIs to help you manage your business locations, schedule and publish posts, monitor and respond to customer reviews, and view search and Maps performance insights. We access, use, store, and process Google user data solely to deliver these requested features. We never sell, rent, or use your Google data for advertising or unrelated purposes.
              </p>
              <p className="mt-2">
                Our use and transfer to any other app of information received from Google APIs adheres strictly to the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Data Security</h2>
              <p>
                We implement technical and organizational safeguards including encrypted HTTPS transport, secure OAuth 2.0 token handling, and role-based access controls to protect your account and business profile information. While we follow industry security best practices, no method of electronic storage or transmission over the Internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Data Retention &amp; Revocation</h2>
              <p>
                We retain your account information and synced business profile records only as long as necessary to provide Local Panda GMB Manager services or as required by law. You may revoke Google API access at any time from your Google Account permissions page or request deletion of your account and stored data by contacting us.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Contact Us</h2>
              <p>
                If you have any questions, data deletion requests, or concerns regarding this Privacy Policy, please contact Local Panda GMB Manager at:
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
          <Link href="/terms-of-service" className="text-blue-600 hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}

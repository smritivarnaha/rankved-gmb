import Link from "next/link";
import { CheckCircle2, ArrowRight, Scale, Sparkles } from "lucide-react";
import { PublicNav } from "./PublicNav";
import { PublicFooter } from "./PublicFooter";

export interface ComparisonRow {
  category: string;
  localPanda: string;
  competitor: string;
}

export interface ComparisonPageConfig {
  slug: string;
  competitorName: string;
  badgeText: string;
  headline: string;
  subheadline: string;
  quickVerdict: string;
  whereLocalPandaWins: string[];
  whereCompetitorFits: string[];
  rows: ComparisonRow[];
  screenshotUrl: string;
  screenshotAlt: string;
  screenshotCaption: string;
  researchNote: string;
  faqs: { q: string; a: string }[];
}

export function ComparisonTemplate({ config }: { config: ComparisonPageConfig }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Local Panda GMB Manager", item: "/features" },
      { "@type": "ListItem", position: 2, name: "Compare", item: "/compare" },
      {
        "@type": "ListItem",
        position: 3,
        name: `Local Panda vs ${config.competitorName}`,
        item: `/compare/${config.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PublicNav />

      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-5">
            <Link href="/features" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <Link href="/compare" className="hover:text-blue-600">Compare</Link>
            <span>/</span>
            <span className="text-slate-900">Local Panda vs {config.competitorName}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-5">
            <Scale size={13} /> {config.badgeText}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12]">
            {config.headline}
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-3xl leading-relaxed">
            {config.subheadline}
          </p>

          <div className="mt-7 p-5 sm:p-6 rounded-2xl bg-blue-50/70 border border-blue-200/80">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1.5 flex items-center gap-1.5">
              <Sparkles size={13} /> Quick Verdict
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">{config.quickVerdict}</p>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Table */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-6">
            Side-by-Side Comparison: Local Panda GMB Manager vs {config.competitorName}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <th className="py-4 px-5 w-1/4">Capability</th>
                  <th className="py-4 px-5 w-[37.5%] bg-blue-50/70 text-blue-900">
                    <div className="flex items-center gap-2">
                      <img src="/local-panda-icon.png" alt="Local Panda" width={20} height={20} className="w-5 h-5 object-contain" />
                      Local Panda GMB Manager
                    </div>
                  </th>
                  <th className="py-4 px-5 w-[37.5%]">{config.competitorName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {config.rows.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50/50">
                    <td className="py-4 px-5 font-semibold text-slate-900 align-top">{row.category}</td>
                    <td className="py-4 px-5 text-slate-800 bg-blue-50/20 font-medium align-top leading-relaxed">
                      {row.localPanda}
                    </td>
                    <td className="py-4 px-5 text-slate-600 align-top leading-relaxed">{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honest Fit Breakdown */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-2xl border-2 border-blue-200 bg-blue-50/30">
            <h2 className="text-xl font-bold text-slate-950 mb-4">
              Choose Local Panda GMB Manager If You Want
            </h2>
            <ul className="space-y-3">
              {config.whereLocalPandaWins.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed">
                  <CheckCircle2 size={17} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-2xl border border-slate-200 bg-slate-50/60">
            <h2 className="text-xl font-bold text-slate-950 mb-4">
              When {config.competitorName} May Be a Better Fit
            </h2>
            <ul className="space-y-3">
              {config.whereCompetitorFits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 size={17} className="text-slate-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visual Product Proof */}
        <section>
          <h2 className="text-2xl font-bold text-slate-950 mb-3">
            Inside Local Panda GMB Manager
          </h2>
          <p className="text-sm text-slate-600 mb-5">{config.screenshotCaption}</p>
          <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-slate-50">
            <img
              src={config.screenshotUrl}
              alt={config.screenshotAlt}
              width={1280}
              height={800}
              loading="lazy"
              className="w-full h-auto block"
            />
          </div>
          <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <strong>External Local SEO Context:</strong> {config.researchNote}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <h2 className="text-2xl font-bold text-slate-950 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {config.faqs.map((faq) => (
              <div key={faq.q} className="p-5 rounded-2xl border border-slate-200 bg-white">
                <h3 className="text-base font-bold text-slate-950">{faq.q}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-slate-950 text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold">Switch to Flat, Predictable GBP Automation</h2>
            <p className="mt-2 text-sm text-slate-300 max-w-xl">
              Manage 5, 15, or 50 Google Business Profiles with Local Panda GMB Manager starting at $50/month.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/pricing"
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 transition-colors inline-flex items-center gap-2"
            >
              View Pricing <ArrowRight size={15} />
            </Link>
            <Link
              href="/features"
              className="px-5 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              All Features
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

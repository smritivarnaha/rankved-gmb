import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, CheckCircle2, ArrowRight, Clock, Shield, Sparkles } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";

export const metadata: Metadata = {
  title: "Guides & Playbooks | Local Panda GMB Manager",
  description:
    "Step-by-step visual guides on using Local Panda GMB Manager to schedule geo-tagged Google Business Profile posts, automate safe review replies, recover deleted reviews, and build client PDF reports.",
  keywords: [
    "Local Panda GMB Manager guide",
    "how to automate Google Business Profile posts",
    "Google Business Profile geo tagging guide",
    "how to reply to Google reviews with AI",
    "recover deleted Google reviews appeal",
  ],
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "Local Panda GMB Manager Guides: Complete Playbook for Local SEO Growth",
    description:
      "Learn step by step how agencies and local businesses automate GBP posts, reviews, rank grids, and monthly reporting inside Local Panda GMB Manager.",
    url: "/guides",
    type: "article",
    images: [
      {
        url: "/showcase/local-panda-gmb-ai-post-scheduler-geo-tagging.png",
        width: 1280,
        height: 800,
        alt: "Step-by-step guide to scheduling geo-tagged Google Business Profile posts in Local Panda GMB Manager",
      },
    ],
  },
};

const GUIDES = [
  {
    id: "connect-profiles",
    step: "Guide 01",
    readTime: "3 min read",
    title: "Connect Multiple Google Business Profiles Safely in Under 2 Minutes",
    summary:
      "Whether you run one clinic or manage 40 local brands across separate Gmail logins, Local Panda GMB Manager keeps every OAuth connection refreshed automatically.",
    steps: [
      "Sign in to Local Panda GMB Manager and open Settings to connect your primary agency or business Google account via official OAuth 2.0.",
      "Need to onboard a client without sharing passwords? Send them your dedicated onboarding link (/connect) so they grant Google Business Profile permissions directly.",
      "Click Sync Profiles to pull all verified locations, addresses, logos, and existing review history into your central Profiles & Posts hub.",
      "Hide inactive or test locations anytime so your daily monitoring and sidebar search stay focused only on live client listings.",
    ],
    proTip:
      "Use Ctrl+K (or press F anywhere outside a text box) in the sidebar to jump directly to any business profile, its drafts, or its review queue in one keystroke.",
    image: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
    alt: "Local Panda GMB Manager dashboard showing connected Google Business Profiles and quick search bar",
  },
  {
    id: "geo-tagged-posts",
    step: "Guide 02",
    readTime: "4 min read",
    title: "Bulk Draft, Geo-Tag, and Schedule 30 Days of GBP Posts",
    summary:
      "Active profiles win more calls and direction clicks. Here is how to build an entire month of compliant, visually sharp updates without touching Google manually every week.",
    steps: [
      "Open any profile and click Bulk Import to upload a two-column CSV (Post Content + Focus Keyword), or click Create Post to compose individually.",
      "Upload your graphic (PNG or JPEG). Local Panda automatically optimizes heavy Canva exports down to crisp ~160 KB JPEGs so previews load immediately.",
      "Turn on GPS Geo-Tagging and select your saved clinic or store coordinates. Local Panda embeds clean EXIF GPS metadata and names the file using your SEO focus keyword.",
      "Check the real-time Policy Guard banner (to avoid phone numbers or URLs inside post copy that trigger Google rejections), pick your CTA button from sitemap autocomplete, and schedule across your preferred cadence.",
    ],
    proTip:
      "Select multiple drafts in a profile and click Bulk Schedule (Daily, Alternate Days, Every 3 Days, or Weekly) to fill an entire month in 10 seconds.",
    image: "/showcase/local-panda-gmb-ai-post-scheduler-geo-tagging.png",
    alt: "Local Panda GMB Manager post composer with SEO filename keyword, GPS geo-tagging coordinates, and policy check",
  },
  {
    id: "ai-review-replies",
    step: "Guide 03",
    readTime: "4 min read",
    title: "Automate Crisp, Human-Sounding Review Replies (With 3/Day Drip Safety)",
    summary:
      "According to BrightLocal, 88% of customers are likely to choose a business that replies to all reviews compared to just 47% for businesses that stay silent. Here is how to reply consistently without sounding robotic.",
    steps: [
      "Open Review Centre from the sidebar. Use the profile pills to focus on one client or review every pending message across all profiles in one stream.",
      "Click 1-Click Crisp Template for instant sentiment-matched replies (short, natural 15 to 30 word responses), or click AI Reply to tailor the answer to specific services mentioned by the customer.",
      "Set a custom Brand or Doctor Name per profile inside Auto-Reply Settings so solo doctors never get generic 'our clinic' wording.",
      "Enable the safe Drip Queue (capped at 3 replies per day per profile with randomized delays) and turn on Hold 1-2 Star Negative Reviews so sensitive feedback always gets human attention first.",
    ],
    proTip:
      "If Google ever deletes a review after you backed it up, Local Panda detects the 404 automatically, moves it cleanly out of Pending into Removed Reviews, and generates ready-to-paste Google Support appeal evidence.",
    image: "/showcase/local-panda-gmb-review-centre-auto-reply.png",
    alt: "Local Panda GMB Manager Review Centre illustrating 1-click crisp templates, AI reply, and safe 3 per day drip queue",
  },
  {
    id: "rank-grid-and-reports",
    step: "Guide 04",
    readTime: "3 min read",
    title: "Track Local Rankings, Top Keywords, and Deliver Monthly PDF & WhatsApp Reports",
    summary:
      "Clients stay when they see proof of growth. Local Panda turns live Google Performance API metrics into clear visuals and automated updates.",
    steps: [
      "Open Performance & Reports to view Search views, Maps views, phone calls, website clicks, and direction requests for any month or custom date range.",
      "Inspect the Top Search Queries table to see the exact local terms bringing impressions, then feed those winning phrases back into next month's post keywords.",
      "Run a 5x5 Google Maps Rank Grid scan around your client's coordinates to visualize where you rank in the Local 3-Pack versus nearby competitors.",
      "Click Monthly Report inside any profile to export a white-label PDF, or configure the WhatsApp AI Agent to send automated weekly performance digests straight to the business owner.",
    ],
    proTip:
      "Pair the Monthly PDF Report with weekly WhatsApp post confirmations so clients feel ongoing momentum every single week, not just at month end.",
    image: "/showcase/local-panda-gmb-performance-local-rank-grid.png",
    alt: "Local Panda GMB Manager performance insights and 5x5 Google Maps local rank grid tracker",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Automate Google Business Profile Growth With Local Panda GMB Manager",
  description:
    "A practical 4-part guide to connecting Google Business Profiles, scheduling geo-tagged posts, automating safe review replies, and delivering client reports.",
  step: GUIDES.map((g, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: g.title,
    text: g.summary,
  })),
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <PublicNav />

      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200/70 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-5">
            <BookOpen size={13} /> Step-by-Step Playbooks
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Practical Guides to Master{" "}
            <span className="text-blue-600">Local Panda GMB Manager</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Real visual walkthroughs showing how agencies, doctors, clinics, and local businesses turn Google Business Profile management into a repeatable 15-minute weekly system.
          </p>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {GUIDES.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition-colors"
              >
                {g.step}: {g.title.split(",")[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Guides List */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-20">
        {GUIDES.map((guide) => (
          <article
            key={guide.id}
            id={guide.id}
            className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">
                {guide.step}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Clock size={13} /> {guide.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              {guide.title}
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">{guide.summary}</p>

            {/* Screenshot Visual */}
            <div className="mt-7 rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 shadow-md">
              <img
                src={guide.image}
                alt={guide.alt}
                width={1280}
                height={800}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>

            {/* Numbered Steps */}
            <div className="mt-8 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Step-by-Step Workflow
              </h3>
              <ol className="space-y-3.5">
                {guide.steps.map((stepText, idx) => (
                  <li key={stepText} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-[15px] text-slate-700 leading-relaxed">{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Pro Tip */}
            <div className="mt-7 p-4 sm:p-5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3">
              <Sparkles size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-950 leading-relaxed">
                <strong>Pro Tip:</strong> {guide.proTip}
              </p>
            </div>
          </article>
        ))}

        {/* Quick Reference Checklist */}
        <section className="rounded-3xl bg-slate-950 text-white p-8 sm:p-10">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Shield size={14} /> Weekly Local SEO Habit
          </div>
          <h2 className="text-2xl font-bold mb-4">
            The 15-Minute Weekly Google Business Profile Checklist
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-200">
            {[
              "Publish 2 to 3 geo-tagged posts with clear service keywords and a CTA button.",
              "Reply to 100% of new customer reviews within 24 hours using AI or crisp templates.",
              "Review your Removed Vault once a week and appeal any wrongly filtered reviews.",
              "Check top search impressions and share the automated WhatsApp or PDF digest.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-500 transition-colors inline-flex items-center gap-2"
            >
              Start With Local Panda ($50/mo) <ArrowRight size={16} />
            </Link>
            <Link
              href="/compare"
              className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors"
            >
              Compare Tools
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

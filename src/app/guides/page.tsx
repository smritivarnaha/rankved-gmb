import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BookOpen, CheckCircle2, ArrowRight, Clock, Shield, Sparkles } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import {
  AuthorBox,
  ExpertQuote,
  SourceList,
  DataTable,
} from "@/components/marketing/EeatBlocks";
import { pickSources, SOURCES } from "@/lib/eeat-sources";

export const metadata: Metadata = {
  title: "Guides & Playbooks | Local Panda GMB Manager",
  description:
    "Step-by-step visual guides on using Local Panda GMB Manager to schedule geo-tagged Google Business Profile posts, automate safe review replies, recover deleted reviews, and build client reports, updated for 2026 to 2027.",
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

type Guide = {
  id: string;
  step: string;
  readTime: string;
  title: string;
  summary: string;
  prerequisites: string[];
  steps: string[];
  mistakes: string[];
  policyNote: ReactNode;
  proTip: string;
  blogHref: string;
  image: string;
  alt: string;
};

const GUIDES: Guide[] = [
  {
    id: "connect-profiles",
    step: "Guide 01",
    readTime: "5 min read",
    title: "Connect Multiple Google Business Profiles Safely in Under 2 Minutes",
    summary:
      "Whether you run one clinic or manage 40 local brands across separate Gmail logins, Local Panda GMB Manager keeps every OAuth connection refreshed automatically.",
    prerequisites: [
      "A verified Google Business Profile for each location (unverified profiles cannot be managed through the API).",
      "Owner or manager access on the Google account that holds each profile.",
      "For agencies: the client's agreement to connect through the onboarding link rather than sharing a password.",
    ],
    steps: [
      "Sign in to Local Panda GMB Manager and open Settings to connect your primary agency or business Google account via official OAuth 2.0.",
      "Need to onboard a client without sharing passwords? Send them your dedicated onboarding link (/connect) so they grant Google Business Profile permissions directly.",
      "Click Sync Profiles to pull all verified locations, addresses, logos, and existing review history into your central Profiles & Posts hub.",
      "Set the brand or doctor name for each profile so replies and posts use the right name from day one.",
      "Hide inactive or test locations so your daily monitoring and sidebar search stay focused only on live client listings.",
    ],
    mistakes: [
      "Asking clients for their Gmail password instead of using /connect. It creates a security risk and can trigger Google sign in checks.",
      "Connecting a personal Google account that only has viewer access, then wondering why posts fail.",
      "Leaving duplicate or closed listings visible, which clutters reports and confuses the team.",
      "Skipping the brand or doctor name setting, so the first replies go out with generic wording.",
    ],
    policyNote: (
      <>
        Before you sync, check each profile against Google&apos;s{" "}
        <a href={SOURCES.googleRepresentBusiness.url} target="_blank" rel="noopener noreferrer">
          guidelines for representing your business
        </a>
        : real business name without added keywords, an accurate primary category, and correct hours. Local Panda connects
        through the official{" "}
        <a href={SOURCES.gbpApi.url} target="_blank" rel="noopener noreferrer">
          Google Business Profile API
        </a>{" "}
        with OAuth 2.0, so access can be revoked from the Google account at any time.
      </>
    ),
    proTip:
      "Use Ctrl+K (or press F anywhere outside a text box) in the sidebar to jump directly to any business profile, its drafts, or its review queue in one keystroke.",
    blogHref: "/blog/how-to-automate-google-business-profile-posts-with-geo-tagging",
    image: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
    alt: "Local Panda GMB Manager dashboard showing connected Google Business Profiles and quick search bar",
  },
  {
    id: "geo-tagged-posts",
    step: "Guide 02",
    readTime: "6 min read",
    title: "Bulk Draft, Geo-Tag, and Schedule 30 Days of GBP Posts",
    summary:
      "Active profiles give searchers and AI answers current information about your services. Here is how to build an entire month of compliant, well formatted updates without touching Google manually every week.",
    prerequisites: [
      "A list of the services you want to promote this month, with one focus keyword per post.",
      "Saved GPS coordinates for each location (the pin on Google Maps, not a nearby landmark).",
      "Images in PNG or JPEG. Heavy Canva exports are fine; Local Panda compresses them.",
      "Your website sitemap, so CTA links can point to the matching service page.",
    ],
    steps: [
      "Open any profile and click Bulk Import to upload a two-column CSV (Post Content + Focus Keyword), or click Create Post to compose individually.",
      "Upload your graphic (PNG or JPEG). Local Panda compresses heavy exports to roughly 160 KB JPEGs so previews load quickly, and renames the file with your focus keyword.",
      "Turn on GPS Geo-Tagging and select your saved clinic or store coordinates. Local Panda embeds EXIF GPS metadata in the image.",
      "Check the Policy Guard banner, which flags phone numbers or URLs inside post copy that can trigger Google rejections. The 48 hour duplicate guard blocks repeat posts.",
      "Pick your CTA link from sitemap autocomplete and schedule across your preferred cadence.",
    ],
    mistakes: [
      "Putting a phone number in the post text. Use the Call button instead; Policy Guard will flag it.",
      "Writing the same post for every location with only the city name swapped.",
      "Linking every CTA to the home page instead of the service page the post describes.",
      "Stuffing the focus keyword into the post three or four times. Once, naturally, is enough.",
      "Scheduling 30 posts and never reading the profile's questions or reviews in between.",
    ],
    policyNote: (
      <>
        Google&apos;s{" "}
        <a href={SOURCES.googlePostsPolicy.url} target="_blank" rel="noopener noreferrer">
          Business Profile posts content policy
        </a>{" "}
        restricts phone numbers in post text and lists prohibited content types. Posts that break it can be rejected or
        removed, so keep offers accurate and avoid misleading claims, especially for medical services.
      </>
    ),
    proTip:
      "Select multiple drafts in a profile and click Bulk Schedule (Daily, Alternate Days, Every 3 Days, or Weekly) to fill an entire month in 10 seconds.",
    blogHref: "/blog/how-to-automate-google-business-profile-posts-with-geo-tagging",
    image: "/showcase/local-panda-gmb-ai-post-scheduler-geo-tagging.png",
    alt: "Local Panda GMB Manager post composer with SEO filename keyword, GPS geo-tagging coordinates, and policy check",
  },
  {
    id: "ai-review-replies",
    step: "Guide 03",
    readTime: "6 min read",
    title: "Automate Human Sounding Review Replies (With 3/Day Drip Safety)",
    summary:
      "According to BrightLocal, 89% of consumers expect business owners to respond to reviews. Here is how to reply consistently without sounding like a script.",
    prerequisites: [
      "Profiles connected and synced (Guide 01).",
      "A brand or doctor name set for each profile.",
      "A decision on who approves replies to 1 and 2 star reviews.",
      "Growth or Agency Pro if you want AI Reply; Starter includes 1-click templates.",
    ],
    steps: [
      "Open Review Centre from the sidebar. Use the profile pills to focus on one client or review every pending message across all profiles in one stream.",
      "Click 1-Click Crisp Template for instant sentiment matched replies (short, natural 15 to 30 word responses), or click AI Reply to tailor the answer to specific services mentioned by the customer.",
      "Set a custom Brand or Doctor Name per profile inside Auto-Reply Settings so solo doctors never get generic 'our clinic' wording.",
      "Enable the safe Drip Queue (capped at 3 replies per day per profile with randomized delays).",
      "Turn on Hold 1-2 Star Negative Reviews so sensitive feedback always gets human attention first.",
    ],
    mistakes: [
      "Mentioning treatment details or confirming someone was a patient in a public reply. Keep healthcare replies general.",
      "Arguing with a negative reviewer. Acknowledge, offer a private channel, and stop.",
      "Turning off the drip queue to clear a backlog in one afternoon.",
      "Asking happy customers to mention a staff member's name or a keyword in their review.",
      "Using an in-clinic tablet or kiosk to collect reviews on the spot.",
    ],
    policyNote: (
      <>
        Google&apos;s{" "}
        <a href={SOURCES.googleReplyReviews.url} target="_blank" rel="noopener noreferrer">
          guidance on replying to reviews
        </a>{" "}
        asks owners to keep replies relevant and respectful. Its{" "}
        <a href={SOURCES.googleFakeEngagementPolicy.url} target="_blank" rel="noopener noreferrer">
          user contributed content policy
        </a>{" "}
        prohibits fake engagement, incentives, review gating, and conflict of interest reviews. Industry trackers reported
        2026 enforcement against in-store review kiosks and against asking customers to mention staff names or keywords.
      </>
    ),
    proTip:
      "If Google ever deletes a review after you backed it up, Local Panda detects the 404 automatically, moves it out of Pending into Removed Reviews, and generates ready-to-paste Google Support appeal evidence.",
    blogHref: "/blog/ai-google-review-replies-safe-drip-throttling-guide",
    image: "/showcase/local-panda-gmb-review-centre-auto-reply.png",
    alt: "Local Panda GMB Manager Review Centre illustrating 1-Click Crisp Template, AI reply, and safe 3 per day drip queue",
  },
  {
    id: "rank-grid-and-reports",
    step: "Guide 04",
    readTime: "5 min read",
    title: "Track Local Rankings, Top Keywords, and Deliver Monthly PDF & WhatsApp Reports",
    summary:
      "Clients stay when they see proof of work and results. Local Panda turns live Google Performance API metrics into clear visuals and automated updates.",
    prerequisites: [
      "At least one full month of synced data for useful comparisons.",
      "Correct GPS coordinates for each location (the rank grid centers on them).",
      "Agency Pro for unlimited 5x5 grid scans; Growth includes 5 scans per month.",
      "The owner's WhatsApp number if you plan to send digests.",
    ],
    steps: [
      "Open Performance & Reports to view Search views, Maps views, phone calls, website clicks, and direction requests for any month or custom date range.",
      "Inspect the Top Search Queries table to see the exact local terms bringing impressions, then feed those phrases back into next month's post keywords.",
      "Run a 5x5 Google Maps Rank Grid scan around your client's coordinates to see where you rank across 25 checkpoints versus nearby competitors.",
      "Click Monthly Report inside any profile to export a white-label PDF.",
      "Configure the WhatsApp AI Agent to send weekly performance digests straight to the business owner.",
    ],
    mistakes: [
      "Reporting impressions alone. Lead with calls, direction requests, and website clicks.",
      "Comparing a short month to a long one without noting the difference in days.",
      "Running a rank grid once and treating it as permanent. Rankings vary by time and searcher location.",
      "Sending a PDF without a two line summary of what changed and what you will do next month.",
    ],
    policyNote: (
      <>
        Performance numbers come from the official{" "}
        <a href={SOURCES.gbpPerformanceApi.url} target="_blank" rel="noopener noreferrer">
          Business Profile Performance API
        </a>
        . If review counts drop between reports, check the Removed Reviews view and Google&apos;s page on{" "}
        <a href={SOURCES.googleMissingReviews.url} target="_blank" rel="noopener noreferrer">
          missing or delayed reviews
        </a>{" "}
        before telling a client anything changed on their side.
      </>
    ),
    proTip:
      "Pair the Monthly PDF Report with weekly WhatsApp post confirmations so clients feel ongoing momentum every single week, not just at month end.",
    blogHref: "/blog/google-maps-local-3-pack-rank-grid-guide",
    image: "/showcase/local-panda-gmb-performance-local-rank-grid.png",
    alt: "Local Panda GMB Manager performance insights and 5x5 Google Maps local rank grid tracker",
  },
];

const RHYTHM_ROWS = [
  ["Daily", "Glance at new reviews and approve held 1 to 2 star replies", "Review Centre", "Front desk or account manager"],
  ["Weekly", "Check the drip queue and the Removed Reviews view", "Review Centre", "Account manager"],
  ["Weekly", "Confirm next week's posts are scheduled and pass Policy Guard", "Profiles & Posts", "Content owner"],
  ["Weekly", "Read the WhatsApp digest and answer owner questions", "WhatsApp AI Agent", "Account manager"],
  ["Monthly", "Upload next month's CSV and bulk schedule", "Bulk Import", "Content owner"],
  ["Monthly", "Compare calls, directions, and top keywords with last month", "Performance & Reports", "Strategist"],
  ["Monthly", "Run a 5x5 rank grid and note weak checkpoints", "Rank Grid", "Strategist"],
  ["Monthly", "Send the white label PDF with a short written summary", "Monthly Report", "Agency owner"],
  ["Quarterly", "Review primary category, hours, and services against Google guidelines", "Google Business Profile", "Strategist"],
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
    text: `${g.summary} ${g.steps.join(" ")}`,
  })),
};

const subHeadStyle = {
  fontSize: 12,
  fontWeight: 700,
  textTransform: "uppercase" as const,
  letterSpacing: "0.07em",
  color: "#64748b",
};

export default function GuidesPage() {
  return (
    <div className="lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <PublicNav />

      {/* Header */}
      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <BookOpen size={13} /> Step-by-Step Playbooks
          </div>
          <h1 className="lp-h1">
            Practical Guides to Master{" "}
            <span className="lp-accent">Local Panda GMB Manager</span>
          </h1>
          <p className="lp-lead">
            Real visual walkthroughs showing how agencies, doctors, clinics, and local businesses turn Google Business Profile management into a repeatable 15-minute weekly system.
          </p>

          {/* Quick Jump Pills */}
          <div className="lp-jump-pills">
            {GUIDES.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="lp-jump-pill">
                {g.step}: {g.title.split(",")[0]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>01 &middot; Getting Started</h5>
          <h2>How to use these guides</h2>
          <p>
            These four guides follow the order a new account usually takes: connect profiles, build a posting calendar, set up
            review replies, then report. Each one lists what you need before you start, the numbered steps inside Local Panda
            GMB Manager, the mistakes we see most often, and the Google policy that applies. The steps come from how the{" "}
            <a href={SOURCES.rankved.url} target="_blank" rel="noopener noreferrer">
              RankVed
            </a>{" "}
            team runs profiles for its 110+ healthcare clients.
          </p>
          <ul>
            <li>New to Local Panda? Work through Guides 01 to 04 in order. Setup for one profile takes under an hour.</li>
            <li>Already running? Jump to the operating rhythm table further down and compare it with your current routine.</li>
            <li>Agency? Pay special attention to the onboarding link in Guide 01 and the reporting mistakes in Guide 04.</li>
          </ul>
        </div>
      </section>

      {/* Guides List */}
      <main className="lp-container-md lp-section lp-stack-lg">
        {GUIDES.map((guide) => (
          <article key={guide.id} id={guide.id} className="lp-guide-article">
            <div className="lp-guide-meta">
              <span className="lp-step-tag">{guide.step}</span>
              <span className="lp-read-time">
                <Clock size={13} /> {guide.readTime}
              </span>
            </div>

            <h2 className="lp-h2">{guide.title}</h2>
            <p className="lp-section-sub" style={{ marginTop: 10 }}>
              {guide.summary}
            </p>

            {/* Screenshot Visual */}
            <div className="lp-screenshot-card lp-mt-md">
              <img
                src={guide.image}
                alt={guide.alt}
                width={1280}
                height={800}
                loading="lazy"
                className="lp-screenshot-img"
              />
            </div>

            {/* Prerequisites */}
            <div className="lp-mt-lg lp-prose-block">
              <h3 style={subHeadStyle}>Before you start</h3>
              <ul>
                {guide.prerequisites.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Numbered Steps */}
            <div className="lp-mt-lg">
              <h3 style={subHeadStyle}>Step-by-Step Workflow</h3>
              <ol className="lp-step-list">
                {guide.steps.map((stepText, idx) => (
                  <li key={stepText} className="lp-step-item">
                    <span className="lp-step-num">{idx + 1}</span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Common mistakes */}
            <div className="lp-mt-lg lp-prose-block">
              <h3 style={subHeadStyle}>Common mistakes</h3>
              <ul>
                {guide.mistakes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Policy note */}
            <div className="lp-note-box">
              <p>
                <strong>Policy note:</strong> {guide.policyNote}
              </p>
            </div>

            {/* Pro Tip */}
            <div className="lp-protip">
              <Sparkles size={18} style={{ color: "#047857", flexShrink: 0, marginTop: 2 }} />
              <p>
                <strong>Pro Tip:</strong> {guide.proTip}
              </p>
            </div>

            <div style={{ marginTop: 18 }}>
              <Link href={guide.blogHref} className="lp-read-more">
                Read Full In-Depth Blog Guide <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        ))}

        {/* Operating rhythm */}
        <section className="lp-prose-block">
          <h5>02 &middot; Weekly &amp; Monthly Cadence</h5>
          <h2>Weekly and monthly operating rhythm</h2>
          <p>
            Tools only help if someone opens them on a schedule. This is the rhythm we suggest for each profile. A solo owner
            can do all of it; an agency usually splits it across roles as shown. Recency is the reason for the weekly items:
            the{" "}
            <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
              BrightLocal Local Consumer Review Survey
            </a>{" "}
            found that 74% of consumers focus on reviews from the last 3 months.
          </p>
          <DataTable
            caption="Suggested operating rhythm per profile"
            headers={["Cadence", "Task", "Where in Local Panda", "Who"]}
            rows={RHYTHM_ROWS}
          />
          <div className="lp-example-box">
            <h5 className="lp-example-label">Example scenario</h5>
            <h4>A 15-minute Monday morning clinic routine</h4>
            <p>
              A two location physiotherapy clinic splits the rhythm between the receptionist (daily review check and held
              replies) and the owner (monthly CSV upload and report review). The weekly WhatsApp digest replaces a Friday
              status call. On the first Monday of each month, the owner compares calls and direction requests for both
              locations and picks next month&apos;s post topics from the top search keywords.
            </p>
          </div>
        </section>

        {/* Expert quote */}
        <ExpertQuote quote="The clinics that do well on Google are rarely the ones with the most clever posts. They are the ones where somebody checks the review queue every day and the calendar every week, for a full year. Write the routine down and assign a name to each line." />

        {/* 2026 to 2027 */}
        <section className="lp-prose-block">
          <h5>03 &middot; 2026 to 2027 Operations</h5>
          <h2>What changed in GBP operations in 2026, and what to plan for in 2027</h2>
          <p>
            The day to day work of running a profile shifted this year. None of these changes is dramatic on its own, but
            together they mean fewer shortcuts and more need for a steady routine.
          </p>
          <h3>Video verification became the baseline</h3>
          <p>
            Ongoing{" "}
            <a href={SOURCES.sejLocalCategory.url} target="_blank" rel="noopener noreferrer">
              local search reporting from Search Engine Journal
            </a>{" "}
            has tracked Google leaning on video verification for new profiles and for edits to key details. Plan for it: have
            someone at the location who can record the storefront, signage, and the inside of the premises on short notice.
          </p>
          <h3>Review enforcement moved from rules to behavior</h3>
          <p>
            Google&apos;s{" "}
            <a href={SOURCES.googleFakeEngagementPolicy.url} target="_blank" rel="noopener noreferrer">
              content policy
            </a>{" "}
            has long banned incentives and review gating. In 2026, enforcement trends reported by industry trackers also
            targeted in-store review kiosks and tablets, and requests asking customers to mention staff names or keywords.
            Google also{" "}
            <a href={SOURCES.googleMapsProtectBlog.url} target="_blank" rel="noopener noreferrer">
              pauses new reviews
            </a>{" "}
            and shows a warning banner when it detects coordinated suspicious activity, and its{" "}
            <a href={SOURCES.googleMapsEnforcement.url} target="_blank" rel="noopener noreferrer">
              enforcement report
            </a>{" "}
            lists about 292 million policy violating reviews blocked or removed in the latest period.
          </p>
          <ul>
            <li>Remove review kiosks and front desk tablets from your process.</li>
            <li>Send a plain review link after the visit, to every customer, with no wording about staff names or keywords.</li>
            <li>Keep the Review Drop Vault running so you have evidence if real reviews are filtered.</li>
          </ul>
          <h3>AI summaries of profiles</h3>
          <p>
            AI Overviews appeared in 68% of tracked local searches in Whitespark data reported by{" "}
            <a href={SOURCES.sejAiOverviewsLocal.url} target="_blank" rel="noopener noreferrer">
              Search Engine Journal
            </a>
            , and{" "}
            <a href={SOURCES.selAiLocalGuide.url} target="_blank" rel="noopener noreferrer">
              Search Engine Land
            </a>{" "}
            explains how Gemini grounds answers in Maps data. That means your categories, services, review text, and posts are
            being read and summarized, not just displayed. The{" "}
            <a href={SOURCES.whitesparkLsrf.url} target="_blank" rel="noopener noreferrer">
              Whitespark ranking factors report
            </a>{" "}
            added an AI search visibility section for the same reason.
          </p>
          <h3>Planning for 2027</h3>
          <ul>
            <li>
              Add AI mentions and recommendations per location to your monthly report, as{" "}
              <a href={SOURCES.sejLocalKpis2027.url} target="_blank" rel="noopener noreferrer">
                Search Engine Journal
              </a>{" "}
              recommends.
            </li>
            <li>
              Expect consumers to check more places:{" "}
              <a href={SOURCES.brightlocalAiTrust.url} target="_blank" rel="noopener noreferrer">
                BrightLocal
              </a>{" "}
              found 45% now use AI tools for local recommendations and Google&apos;s share as a review source fell from 83% to
              71%.
            </li>
            <li>Write posts that answer specific questions patients or customers ask, so AI summaries have accurate material.</li>
            <li>Audit categories, hours, and services quarterly, as listed in the rhythm table above.</li>
          </ul>
          <p>
            Sarthak Jain, who leads RankVed&apos;s local search programs, uses the{" "}
            <a href={SOURCES.rankvedSarthak.url} target="_blank" rel="noopener noreferrer">
              3:3 Framework
            </a>{" "}
            to plan this across AI assistants, the Google Maps local pack, and symptom based Google results. For the feature
            details behind each guide, see the <Link href="/features">features page</Link>; for plan limits, see{" "}
            <Link href="/pricing">pricing</Link>; and for deeper reading, start with{" "}
            <Link href="/blog/how-to-recover-deleted-google-reviews-appeal-guide">how to recover deleted Google reviews</Link>{" "}
            and{" "}
            <Link href="/blog/whatsapp-automated-gbp-reporting-for-agencies">WhatsApp reporting for agencies</Link>.
          </p>
        </section>

        {/* Quick Reference Checklist */}
        <section className="lp-cta-banner" style={{ textAlign: "left" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "#60a5fa",
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              marginBottom: 10,
            }}
          >
            <Shield size={14} /> Weekly Local SEO Habit
          </div>
          <h2 className="lp-cta-title">The 15-Minute Weekly Google Business Profile Checklist</h2>
          <div className="lp-dark-check-grid">
            {[
              "Publish 2 to 3 geo-tagged posts with clear service keywords and a CTA button.",
              "Reply to every new customer review within 24 hours using AI Reply or the 1-Click Crisp Template.",
              "Review your Removed Vault once a week and appeal any wrongly filtered reviews.",
              "Check top search impressions and share the automated WhatsApp or PDF digest.",
            ].map((item) => (
              <div key={item} className="lp-dark-check-item">
                <CheckCircle2 size={16} style={{ color: "#34d399", flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <GetStartedButton plan="Starter ($50/mo)" className="lp-btn lp-btn-primary">
              Start With Local Panda ($50/mo) <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/blog" className="lp-btn lp-btn-ghost-dark">
              Read All Blog Articles
            </Link>
          </div>
        </section>

        <AuthorBox
          label="Written by"
          reviewNote="Steps checked against the current Local Panda interface and Google Business Profile policies, December 2026"
        />
        <SourceList
          sources={pickSources([
            "googlePostsPolicy",
            "googleFakeEngagementPolicy",
            "googleReplyReviews",
            "googleMapsProtectBlog",
            "brightlocalLcrs",
            "sejAiOverviewsLocal",
            "whitesparkLsrf",
            "sejLocalKpis2027",
          ])}
        />
      </main>

      <PublicFooter />
    </div>
  );
}

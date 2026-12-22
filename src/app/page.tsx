import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Scale, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import { AuthorBox, ExpertQuote, SourceList, KeyTakeaways, DataTable } from "@/components/marketing/EeatBlocks";
import { pickSources, SOURCES } from "@/lib/eeat-sources";
import { BLOG_POSTS } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Local Panda GMB Manager | Automated AI Google Business Profile Software",
  description:
    "Local Panda GMB Manager by RankVed Healthcare Martech Agency helps clinics, local businesses, and agencies automate geo-tagged GBP posts, safe 3/day AI review replies, 5x5 map rank grids, and WhatsApp reporting for 2026 to 2027 local search.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Local Panda GMB Manager | AI Google Business Profile Automation",
    description:
      "Built by RankVed Healthcare Martech Agency for 110+ healthcare clients and local businesses. Automate GBP posts, review replies, rank grids, and WhatsApp reports.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager Dashboard Overview",
      },
    ],
  },
};

const RESEARCH_BENCHMARKS = [
  {
    stat: "68%",
    text: "of tracked local searches showed an AI Overview, compared with 39% that showed a traditional local pack, according to Whitespark data reported by Search Engine Journal.",
    sourceLabel: "Search Engine Journal",
    sourceUrl: SOURCES.sejAiOverviewsLocal.url,
  },
  {
    stat: "45%",
    text: "of consumers now use AI tools such as ChatGPT, Gemini, or Perplexity for local business recommendations, up from 6%.",
    sourceLabel: "BrightLocal AI Trust Research",
    sourceUrl: SOURCES.brightlocalAiTrust.url,
  },
  {
    stat: "89%",
    text: "of consumers expect business owners to respond to reviews, and 74% focus on reviews written in the last 3 months.",
    sourceLabel: "BrightLocal Review Survey",
    sourceUrl: SOURCES.brightlocalLcrs.url,
  },
  {
    stat: "110+",
    text: "healthcare clinics and practices supported by the RankVed Healthcare Martech Agency workflows that power Local Panda.",
    sourceLabel: "RankVed Martech",
    sourceUrl: SOURCES.rankved.url,
  },
];

const WORKFLOW_ROWS: string[][] = [
  [
    "Publishing a weekly post per location",
    "Log into each Google account, write copy, resize the photo, upload, then repeat for every profile",
    "Bulk CSV import (post text plus focus keyword) or AI Post Studio, auto compression to about 160 KB JPEG, GPS EXIF geo-tag, one cadence applied across profiles",
  ],
  [
    "Checking posts against Google rules",
    "Read every post by eye and hope nobody pasted a phone number or link",
    "GBP Policy Guard flags phone numbers and URLs in post text before anything is scheduled",
  ],
  [
    "Avoiding repeat posts",
    "Keep a shared spreadsheet of what went to which profile",
    "48 hour duplicate guard blocks the same post from going out twice",
  ],
  [
    "Replying to new reviews",
    "Open each profile, write replies one at a time, often in a burst once a month",
    "Review Centre with 1-click templates and AI Reply, released through a safe drip queue capped at 3 replies per day per profile with randomized delays",
  ],
  [
    "Handling 1 to 2 star reviews",
    "Rushed public replies written under pressure",
    "Held for human review so an owner or manager approves the wording first",
  ],
  [
    "Keeping review records",
    "Screenshots, if someone remembers to take them",
    "Review Drop Vault backs up every review, detects Google 404s, and prepares copyable appeal evidence",
  ],
  [
    "Checking map rankings",
    "Search from your own phone at one spot and guess the rest",
    "5x5 Google Maps rank grid with 25 GPS checkpoints around the location",
  ],
  [
    "Reporting to owners or clients",
    "Export insights by hand and build slides",
    "Performance dashboard from the official API, white label monthly PDF, and weekly WhatsApp digests",
  ],
];

export default function HomePage() {
  return (
    <div className="lp-page">
      <PublicNav />

      {/* Hero */}
      <section className="lp-hero lp-text-center">
        <div className="lp-container">
          <div className="lp-pill">
            <Sparkles size={13} /> Built by RankVed Healthcare Martech Agency
          </div>

          <h1 className="lp-h1">
            Automate Every Google Business Profile With{" "}
            <span className="lp-accent">Local Panda GMB Manager</span>
          </h1>

          <p className="lp-lead">
            Schedule geo-tagged Google Business Profile posts, automate human-sounding AI review replies with safe 3/day drip throttling, back up deleted reviews for Google Support appeals, track 5x5 local map rank grids, and deliver WhatsApp client digests from one fast workspace.
          </p>

          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started From $50/mo <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/features" className="lp-btn lp-btn-outline">
              Explore All Features
            </Link>
            <Link href="/login" className="lp-btn lp-btn-text">
              Sign In to Dashboard &rarr;
            </Link>
          </div>

          <div className="lp-browser-frame">
            <div className="lp-browser-bar">
              <span className="lp-dot lp-dot-red" />
              <span className="lp-dot lp-dot-amber" />
              <span className="lp-dot lp-dot-green" />
              <span className="lp-browser-title">
                Local Panda GMB Manager: Multi-Location Command Centre
              </span>
            </div>
            <img
              src="/showcase/local-panda-gmb-manager-dashboard-overview.png"
              alt="Local Panda GMB Manager dashboard showing 18 synced Google Business Profiles, Content Timeline, and scheduled posts"
              width={1280}
              height={800}
              className="lp-screenshot-img"
            />
          </div>
        </div>
      </section>

      {/* E-E-A-T Research & Proof Strip with Outbound Citations */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Backed by Local Search Research and Real Agency Execution</h2>
            <p className="lp-section-sub">
              Every workflow inside Local Panda GMB Manager runs on the official{" "}
              <a
                href={SOURCES.gbpApi.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
              >
                Google Business Profile API
              </a>{" "}
              and is planned around published local search research.
            </p>
          </div>

          <div className="lp-stats-grid">
            {RESEARCH_BENCHMARKS.map((item) => (
              <div key={item.stat} className="lp-stat-card">
                <div>
                  <div className="lp-stat-num">{item.stat}</div>
                  <p className="lp-stat-label">{item.text}</p>
                </div>
                <p className="lp-stat-source">
                  Source:{" "}
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#2563eb", textDecoration: "underline" }}
                  >
                    {item.sourceLabel}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What it does and who it is for */}
      <section className="lp-section-sm lp-band-tinted">
        <div className="lp-container-md lp-prose-block">
          <h5>01 &middot; Platform Overview</h5>
          <h2>What Local Panda GMB Manager Does and Who It Is For</h2>
          <p>
            Local Panda GMB Manager is a Google Business Profile workspace for people who look after more than one profile, or who look after one profile and have no spare hours to do it well. It connects to Google through official OAuth, pulls in every location you manage, and gives you one place to publish posts, answer reviews, watch rankings, and report results.
          </p>
          <p>
            We built it inside{" "}
            <a href={SOURCES.rankved.url} target="_blank" rel="noopener noreferrer">
              RankVed Healthcare Martech Agency
            </a>{" "}
            to run Google Business Profile work for our own 110+ healthcare clients: doctors, dental studios, physiotherapy clinics, and multi specialty hospitals. Once the agency team relied on it daily, we opened it to other agencies and local businesses.
          </p>
          <h3>The five jobs it handles every week</h3>
          <ol>
            <li>
              <strong>Posting:</strong> AI Post Studio drafts, bulk CSV import, geo-tagged and compressed images with keyword filenames, and cadences of daily, alternate days, every 3 days, or weekly. Read the{" "}
              <Link href="/blog/how-to-automate-google-business-profile-posts-with-geo-tagging">geo-tagged posting guide</Link>.
            </li>
            <li>
              <strong>Reviews:</strong> 1-click templates, AI Reply with per profile brand or doctor names, a 3 per day drip queue, and holds on 1 to 2 star reviews. See the{" "}
              <Link href="/blog/ai-google-review-replies-safe-drip-throttling-guide">safe review reply guide</Link>.
            </li>
            <li>
              <strong>Review protection:</strong> the Review Drop Vault keeps a permanent copy of every review and builds appeal evidence when one disappears. Walk through the{" "}
              <Link href="/blog/how-to-recover-deleted-google-reviews-appeal-guide">deleted review appeal process</Link>.
            </li>
            <li>
              <strong>Rank tracking:</strong> a 5x5 grid of 25 GPS checkpoints shows where you appear in the map pack across your service area. Learn to read it in the{" "}
              <Link href="/blog/google-maps-local-3-pack-rank-grid-guide">rank grid guide</Link>.
            </li>
            <li>
              <strong>Reporting:</strong> calls, direction requests, website clicks, and top search keywords from the Business Profile Performance API, delivered as white label PDFs and{" "}
              <Link href="/blog/whatsapp-automated-gbp-reporting-for-agencies">WhatsApp digests</Link>{" "}
              in English, Hindi, or Hinglish.
            </li>
          </ol>
          <h3>Who gets the most out of it</h3>
          <ul>
            <li><strong>Solo clinic owners and practice managers:</strong> keep your profile active every week without logging in every day.</li>
            <li><strong>Multi location healthcare groups and local chains:</strong> apply the same posting and reply standards across every branch.</li>
            <li><strong>Marketing agencies managing 5 to 50 profiles:</strong> run approvals, team roles, and client ready reports from one workspace.</li>
          </ul>
          <h4>Flat monthly plans with no per location fees</h4>
          <p>
            Plans are flat: Starter at $50 per month for up to 5 profiles, Growth at $70 per month for up to 15 profiles, and Agency Pro at $99 per month for up to 50 profiles. Full details are on the{" "}
            <Link href="/pricing">pricing page</Link>, and every module is explained on the{" "}
            <Link href="/features">features page</Link>.
          </p>
        </div>
      </section>

      {/* How local discovery changed in 2026 */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h5>02 &middot; 2026 Local Search Shift</h5>
          <h2>How Local Discovery Changed in 2026</h2>
          <p>
            For years, local SEO meant one thing: get into the Google Maps three pack. That still matters, but it is no longer the only shelf your business sits on. Whitespark data covered by{" "}
            <a href={SOURCES.sejAiOverviewsLocal.url} target="_blank" rel="noopener noreferrer">
              Search Engine Journal
            </a>{" "}
            found AI Overviews in 68% of the local searches tracked, while traditional local packs appeared in 39%. In plain terms, a patient searching for a clinic is now more likely to read an AI summary than to see the classic map box first.
          </p>
          <p>
            People are also asking AI assistants directly.{" "}
            <a href={SOURCES.brightlocalAiTrust.url} target="_blank" rel="noopener noreferrer">
              BrightLocal research
            </a>{" "}
            shows 45% of consumers now use tools such as ChatGPT, Gemini, or Perplexity for local recommendations, up from 6%, and Google&apos;s share as a review source fell from 83% to 71%.{" "}
            <a href={SOURCES.selAiUsage6x.url} target="_blank" rel="noopener noreferrer">
              Search Engine Land
            </a>{" "}
            reported that AI usage for local search grew about 6x, with a common pattern: discover through an AI assistant, then verify on Maps and reviews before calling.
          </p>
          <h3>Why star ratings now act like a filter</h3>
          <p>
            The{" "}
            <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
              BrightLocal Local Consumer Review Survey
            </a>{" "}
            shows 68% of consumers require at least a 4.0 star rating (up from 55%), and 31% will only use businesses rated 4.5 or higher (up from 17%). AI assistants make this sharper:{" "}
            <a href={SOURCES.selAiVisibility2026.url} target="_blank" rel="noopener noreferrer">
              Search Engine Land&apos;s 2026 AI visibility report
            </a>{" "}
            notes that assistants recommend far fewer businesses than a map pack shows, and lean toward higher rated, well reviewed locations.
          </p>
          <KeyTakeaways
            title="What this means for your profile"
            points={[
              "Your Google Business Profile now feeds AI answers as well as the map pack, so accuracy and freshness matter on both.",
              "Ratings around 4.0 and 4.5 stars work as cut off lines for many searchers, so steady review flow and replies matter more than a one time push.",
              "Recent reviews count most: 74% of consumers focus on the last 3 months, which rewards a weekly rhythm over monthly bursts.",
              "Primary category is still the top local pack factor in the Whitespark Local Search Ranking Factors, so fix the basics before chasing AI tactics.",
            ]}
          />
          <ExpertQuote quote="Most clinics we audit in 2026 are not losing because of one big mistake. They lose because the profile went quiet: no posts for two months, reviews unanswered, photos from 2022. AI assistants and the map pack both read that silence. Local Panda exists so the weekly basics happen even when the front desk is busy." />
        </div>
      </section>

      {/* Manual vs Local Panda table */}
      <section className="lp-section-sm lp-band-tinted">
        <div className="lp-container-md lp-prose-block">
          <h5>03 &middot; Workflow Comparison</h5>
          <h2>Manual GBP Management vs the Local Panda Workflow</h2>
          <p>
            The table below compares the typical steps a person takes for each recurring task when managing profiles by hand, against how the same task runs inside Local Panda. It describes workflow steps, not measured time savings, because the hours involved depend on how many profiles you manage and how much content you already have.
          </p>
          <DataTable
            caption="Typical task steps: manual Google Business Profile work compared with Local Panda GMB Manager"
            headers={["Recurring task", "Manual workflow", "Local Panda workflow"]}
            rows={WORKFLOW_ROWS}
            highlightCol={2}
          />
          <p>
            The biggest difference is not speed on a single task. It is that the safety checks run every time. A tired team member can miss a phone number in a post or reply to twenty old reviews in ten minutes. The software does not get tired, and the policy rules it checks come from{" "}
            <a href={SOURCES.googlePostsPolicy.url} target="_blank" rel="noopener noreferrer">
              Google&apos;s posts content policy
            </a>{" "}
            and the{" "}
            <a href={SOURCES.googleFakeEngagementPolicy.url} target="_blank" rel="noopener noreferrer">
              Maps user contributed content policy
            </a>.
          </p>
        </div>
      </section>

      {/* Use cases */}
      <section className="lp-section-sm">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Use Cases: Solo Clinics, Multi Location Practices, and Agencies</h2>
            <p className="lp-section-sub">
              Three common setups we see. These are illustrative scenarios, not client case studies.
            </p>
          </div>
          <div className="lp-grid-3">
            <div className="lp-example-box">
              <h5 className="lp-example-label">Use case 01 &middot; Solo clinic</h5>
              <h4>Weekly routine in one sitting</h4>
              <ul>
                <li>Upload 8 clinic photos and a short CSV on Sunday evening on an every 3 days cadence.</li>
                <li>Policy Guard flags any phone numbers before posts enter the queue.</li>
                <li>Positive reviews get 1-click templates; any 2 star review waits for the owner.</li>
                <li><strong>Best fit:</strong> Starter ($50/mo) with room for 4 more profiles.</li>
              </ul>
            </div>
            <div className="lp-example-box">
              <h5 className="lp-example-label">Use case 02 &middot; Multi location practice</h5>
              <h4>Consistent standards across 3+ branches</h4>
              <ul>
                <li>Set a per profile brand name and doctor name so replies match each branch.</li>
                <li>Release AI Replies steadily through the 3 per day drip queue.</li>
                <li>Check the 5x5 rank grid monthly to spot weak edges in each service area.</li>
                <li><strong>Best fit:</strong> Growth ($70/mo) covering up to 15 profiles.</li>
              </ul>
            </div>
            <div className="lp-example-box">
              <h5 className="lp-example-label">Use case 03 &middot; Agency</h5>
              <h4>Managing 30+ client profiles safely</h4>
              <ul>
                <li>Onboard clients via /connect without sharing Gmail passwords.</li>
                <li>Writers draft in bulk while account managers approve through team roles.</li>
                <li>Send automated weekly WhatsApp digests and white label monthly PDFs.</li>
                <li><strong>Best fit:</strong> Agency Pro ($99/mo) covering up to 50 profiles.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Workflows Hub */}
      <section className="lp-section-sm">
        <div className="lp-container">
          <div className="lp-grid-3">
            <div className="lp-card">
              <div className="lp-card-icon">
                <ShieldCheck size={20} />
              </div>
              <h2 className="lp-card-title">Complete Platform Features</h2>
              <p className="lp-card-text">
                Deep dive into GPS EXIF geo-tagging, 48-hour duplicate guards, Review Drop Vault, 5x5 local map rank grids, and WhatsApp reporting.
              </p>
              <div style={{ marginTop: 14 }}>
                <Link href="/features" className="lp-read-more">
                  Explore Features <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lp-card">
              <div className="lp-card-icon">
                <Scale size={20} />
              </div>
              <h2 className="lp-card-title">Honest Tool Comparisons</h2>
              <p className="lp-card-text">
                Compare Local Panda GMB Manager ($50, $70, $99/mo) side by side against{" "}
                <Link href="/compare/local-panda-vs-grexa" style={{ color: "#2563eb", fontWeight: 600 }}>
                  Grexa AI
                </Link>
                ,{" "}
                <Link href="/compare/local-panda-vs-brightlocal" style={{ color: "#2563eb", fontWeight: 600 }}>
                  BrightLocal
                </Link>
                , and{" "}
                <Link href="/compare/local-panda-vs-birdeye" style={{ color: "#2563eb", fontWeight: 600 }}>
                  Birdeye
                </Link>
                .
              </p>
              <div style={{ marginTop: 14 }}>
                <Link href="/compare" className="lp-read-more">
                  Compare All Tools <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lp-card">
              <div className="lp-card-icon">
                <BookOpen size={20} />
              </div>
              <h2 className="lp-card-title">Step-by-Step Guides &amp; Pricing</h2>
              <p className="lp-card-text">
                Follow our visual{" "}
                <Link href="/guides" style={{ color: "#2563eb", fontWeight: 600 }}>
                  step-by-step playbooks
                </Link>{" "}
                or review flat monthly plans on our{" "}
                <Link href="/pricing" style={{ color: "#2563eb", fontWeight: 600 }}>
                  $50 / $70 / $99 pricing page
                </Link>
                .
              </p>
              <div style={{ marginTop: 14 }}>
                <Link href="/pricing" className="lp-read-more">
                  View Plans <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2026 changes and 2027 planning */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-prose-block">
          <h2>What Changed in 2026 and What to Plan for in 2027</h2>
          <p>
            The short version of 2026: local search split into several places at once. Searchers meet your business in an AI Overview, in a ChatGPT or Gemini answer, in the map pack, and in review sites, often in that order. Search Engine Journal described this shift as moving from ranking a blue link to{" "}
            <a href={SOURCES.sej2026Era.url} target="_blank" rel="noopener noreferrer">
              being cited inside AI answers
            </a>
            , and the{" "}
            <a href={SOURCES.whitesparkLsrf.url} target="_blank" rel="noopener noreferrer">
              Whitespark Local Search Ranking Factors
            </a>{" "}
            report added a dedicated AI search visibility section for the first time.
          </p>
          <p>
            Google also got stricter about review quality. Its{" "}
            <a href={SOURCES.googleMapsEnforcement.url} target="_blank" rel="noopener noreferrer">
              Maps transparency data
            </a>{" "}
            reports about 292 million policy violating reviews blocked or removed in the latest period, and Google now{" "}
            <a href={SOURCES.googleMapsProtectBlog.url} target="_blank" rel="noopener noreferrer">
              pauses new reviews and shows a warning banner
            </a>{" "}
            when coordinated suspicious activity hits a profile. A slow, honest review rhythm is safer than ever.
          </p>
          <h3>A 2027 planning checklist for every location</h3>
          <ul className="lp-checklist">
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Track AI visibility, not only rank.</strong> Search Engine Journal recommends measuring{" "}
                <a href={SOURCES.sejLocalKpis2027.url} target="_blank" rel="noopener noreferrer">
                  mentions, citations, and recommendations per location and per AI platform
                </a>
                . Keep a monthly sheet: for each location, ask ChatGPT, Gemini, and Perplexity your top three service questions and record whether you appear.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Keep the map pack baseline.</strong> Run the 5x5 rank grid monthly so you know whether AI mentions and map rank move together for each branch.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Protect review recency.</strong> Aim for new reviews every month and replies on every one, because recent, answered reviews are what both people and assistants read first.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Make your entity data consistent.</strong> The{" "}
                <a href={SOURCES.sejExperts2027.url} target="_blank" rel="noopener noreferrer">
                  2027 expert roundup
                </a>{" "}
                stresses entity accuracy and structured data. Match your name, categories, and hours to{" "}
                <a href={SOURCES.googleRepresentBusiness.url} target="_blank" rel="noopener noreferrer">
                  Google&apos;s representation guidelines
                </a>{" "}
                everywhere you are listed.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Report calls and directions, not vanity numbers.</strong> Owners care about phone calls and direction requests per location. Those come straight from the Performance API in every Local Panda report.
              </span>
            </li>
          </ul>
          <p>
            Want help setting this up? Read{" "}
            <Link href="/about">how we work at RankVed</Link>, browse the{" "}
            <Link href="/guides">guides</Link>, or{" "}
            <Link href="/contact">talk to our team</Link>.
          </p>
        </div>
      </section>

      {/* Featured Blog Articles Hub (Direct 1-Click Crawl Links to Every Article) */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-header">
            <h2 className="lp-h2">Latest Local SEO &amp; Google Business Profile Playbooks</h2>
            <p className="lp-section-sub">
              Practical guides written by the Local SEO team at{" "}
              <a
                href="https://rankved.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
              >
                RankVed Healthcare Martech Agency
              </a>
              .
            </p>
          </div>

          <div className="lp-grid-2">
            {BLOG_POSTS.map((post) => (
              <div key={post.slug} className="lp-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div className="lp-blog-meta">
                    <span className="lp-blog-tag">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="lp-card-title">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="lp-card-text">{post.excerpt}</p>
                </div>
                <Link href={`/blog/${post.slug}`} className="lp-read-more">
                  Read Full Article <ArrowRight size={14} />
                </Link>
              </div>
            ))}

            <div className="lp-card" style={{ background: "#f8fafc", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div>
                <div className="lp-blog-meta">
                  <span className="lp-blog-tag">About &amp; Support</span>
                </div>
                <h3 className="lp-card-title">Why 110+ Healthcare Clinics Trust Local Panda</h3>
                <p className="lp-card-text">
                  Read our story on{" "}
                  <Link href="/about" style={{ color: "#2563eb", fontWeight: 600 }}>
                    About Us
                  </Link>{" "}
                  or reach out directly on our{" "}
                  <Link href="/contact" style={{ color: "#2563eb", fontWeight: 600 }}>
                    Contact &amp; Plan Onboarding
                  </Link>{" "}
                  page.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <Link href="/about" className="lp-read-more">
                  Read Our Story <ArrowRight size={14} />
                </Link>
                <Link href="/contact" className="lp-read-more">
                  Contact Team <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Author and sources */}
      <section className="lp-section-sm">
        <div className="lp-container-md lp-stack-lg">
          <AuthorBox
            label="Written by"
            reviewNote="Reviewed against Google Business Profile policies, December 2026"
          />
          <SourceList
            sources={pickSources([
              "sejAiOverviewsLocal",
              "brightlocalAiTrust",
              "brightlocalLcrs",
              "selAiUsage6x",
              "selAiVisibility2026",
              "whitesparkLsrf",
              "sejLocalKpis2027",
              "googleMapsProtectBlog",
            ])}
          />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="lp-container-md">
        <div className="lp-cta-banner">
          <h2 className="lp-cta-title">Start Growing Your Google Business Profiles Today</h2>
          <p className="lp-cta-sub">
            Choose Starter ($50/mo), Growth ($70/mo), or Agency Pro ($99/mo) with official Google API sync and zero enterprise lock-in.
          </p>
          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started Now <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/blog" className="lp-btn lp-btn-ghost-dark">
              Read All Blog Articles
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import {
  AuthorBox,
  ExpertQuote,
  SourceList,
  KeyTakeaways,
  DataTable,
  authorPersonSchema,
} from "@/components/marketing/EeatBlocks";
import { pickSources, SOURCES } from "@/lib/eeat-sources";
import { BLOG_POSTS } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog & Local SEO Playbooks | Local Panda GMB Manager",
  description:
    "Source linked playbooks for 2026 to 2027 on automating Google Business Profile posts, geo-tagging images, safe AI review replies, recovering deleted reviews, local rank tracking, and agency reporting.",
  keywords: [
    "Local Panda GMB Manager blog",
    "Google Business Profile SEO blog",
    "how to automate Google Business Profile",
    "recover deleted Google reviews",
    "5x5 Google Maps rank grid guide",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Local Panda GMB Manager Blog: Local SEO & AI Automation Guides",
    description:
      "Read full-length playbooks on growing Google Business Profiles with geo-tagged posts, safe review drip replies, and WhatsApp reporting.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager Blog and Local SEO Playbooks",
      },
    ],
  },
};

const SITE_URL = "https://gmb.rankved.com";

const SLUG = {
  posts: "how-to-automate-google-business-profile-posts-with-geo-tagging",
  replies: "ai-google-review-replies-safe-drip-throttling-guide",
  recovery: "how-to-recover-deleted-google-reviews-appeal-guide",
  rankGrid: "google-maps-local-3-pack-rank-grid-guide",
  whatsapp: "whatsapp-automated-gbp-reporting-for-agencies",
};

function blogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Local Panda GMB Manager Blog",
    url: `${SITE_URL}/blog`,
    description:
      "Playbooks on Google Business Profile posting, review replies, review recovery, rank tracking, and agency reporting.",
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: "RankVed Healthcare Martech Agency",
      url: SOURCES.rankved.url,
    },
    editor: authorPersonSchema(),
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    })),
  };
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function BlogIndexPage() {
  return (
    <div className="lp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema()) }}
      />
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <BookOpen size={13} /> Local SEO &amp; GBP Automation Blog
          </div>
          <h1 className="lp-h1">
            In-Depth Guides to Grow on{" "}
            <span className="lp-accent">Google Search &amp; Maps</span>
          </h1>
          <p className="lp-lead">
            Practical, source linked articles on Google Business Profile posts, review replies, review recovery, rank tracking, and client reporting, written for clinic owners, local brands, and SEO agencies.
          </p>
        </div>
      </section>

      <main className="lp-container lp-section lp-stack-lg">
        {/* Editorial intro */}
        <section className="lp-prose-block">
          <h5>01 &middot; Editorial Standards</h5>
          <h2>Who writes the Local Panda blog</h2>
          <p>
            The articles on this blog are written and edited by{" "}
            <Ext href={SOURCES.rankvedSarthak.url}>Sarthak Jain</Ext> and the local search team at{" "}
            <Ext href={SOURCES.rankved.url}>RankVed Healthcare Martech Agency</Ext>. RankVed runs Google Business Profile, Maps, and AI search programs for more than 110 healthcare clients, from solo dentists and physiotherapists to multi location hospital groups. Local Panda GMB Manager started as the internal tool that team used to schedule posts, answer reviews, and report results, so most of what you read here comes from running those workflows every week rather than from theory.
          </p>
          <p>
            We write for three readers. The first is the clinic or local business owner who manages one profile and wants to know which tasks actually move calls and direction requests. The second is the practice manager or marketing lead at a multi location group who needs the same standards applied to every branch. The third is the agency team that manages dozens of client profiles and has to prove the work in a monthly report. The reading path table further down this page maps each article to each of these roles.
          </p>

          <h3>How articles are researched and reviewed</h3>
          <p>
            Local search advice ages quickly, and a lot of what circulates online is recycled from older posts. To keep this blog useful, every article goes through the same editorial checks before it is published and again whenever it is updated:
          </p>
          <ul>
            <li>
              <strong>Primary sources first.</strong> When we cite a policy, we link to Google&apos;s own help center page, such as the{" "}
              <Ext href={SOURCES.googlePostsPolicy.url}>Business Profile posts content policy</Ext> or the{" "}
              <Ext href={SOURCES.googleFakeEngagementPolicy.url}>user contributed content policy</Ext>. When we cite research, we link to the original survey or study, not a summary of a summary.
            </li>
            <li>
              <strong>Google policy checks.</strong> Every tactic we describe is checked against Google&apos;s{" "}
              <Ext href={SOURCES.googleRepresentBusiness.url}>guidelines for representing your business</Ext> and the review policies. If a tactic carries risk, such as asking patients to mention a doctor&apos;s name or a keyword in their review, we say so plainly.
            </li>
            <li>
              <strong>No invented statistics.</strong> Every external number on this blog links to the report it came from. If we cannot find a primary source for a figure, we leave it out. Product numbers, like the 3 replies per day drip cap or the 25 point rank grid, describe how Local Panda works and are presented as product behavior.
            </li>
            <li>
              <strong>Dated updates.</strong> Each article shows its publish date, and this page carries a last updated date in the editor box below. When a policy or a ranking factor study changes, we revise the article and change the date.
            </li>
            <li>
              <strong>Clearly labeled examples.</strong> Scenarios such as &quot;a three location dental group&quot; are illustrations. We do not publish invented client names or invented results as case studies.
            </li>
            <li>
              <strong>Hands on testing.</strong> Workflows described in product articles, such as geo-tagging images or recovering a removed review, are run inside real profiles before we write them up.
            </li>
          </ul>

          <h3>Update cadence</h3>
          <p>
            We review the full article library every quarter, and sooner when something material changes: a new Google Business Profile policy, a change to the Business Profile APIs, a fresh edition of the Whitespark ranking factors study, or a new BrightLocal consumer survey. Small fixes such as broken links are made as we find them. Larger rewrites get a new date at the top of the article. If you spot something out of date, the <Link href="/contact">contact page</Link> reaches the editorial team directly.
          </p>
        </section>

        <KeyTakeaways
          points={[
            "Every article on this blog is edited by Sarthak Jain and checked against Google Business Profile policies before it is published.",
            "AI Overviews now appear in more local searches than the classic local pack, and both draw on your profile details and reviews.",
            "Review recency matters: most consumers focus on reviews from the last three months, so a steady flow beats an occasional burst.",
            "For 2027, plan to measure mentions, citations, and recommendations per location and per AI platform, alongside map rank.",
            "Use the reading path table to start with the two or three articles that match your role.",
          ]}
        />

        {/* Post cards */}
        <section>
          <div className="lp-section-header">
            <h2 className="lp-h2">Latest playbooks</h2>
            <p className="lp-section-sub">
              Five long form guides covering the daily work of running Google Business Profiles in 2026.
            </p>
          </div>
          <div className="lp-blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="lp-blog-card">
                <div>
                  <Link href={`/blog/${post.slug}`} className="lp-blog-thumb" style={{ display: "block" }}>
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      width={1280}
                      height={800}
                      loading="lazy"
                    />
                  </Link>
                  <div className="lp-blog-body">
                    <div>
                      <div className="lp-blog-meta">
                        <span className="lp-blog-tag">{post.category}</span>
                        <span>{post.publishedAt}</span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                          <Clock size={12} /> {post.readTime}
                        </span>
                      </div>
                      <h3 className="lp-blog-title">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="lp-blog-excerpt">{post.excerpt}</p>
                    </div>

                    <div style={{ paddingTop: 10 }}>
                      <Link href={`/blog/${post.slug}`} className="lp-read-more">
                        Read Full Article <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Five shifts */}
        <section className="lp-prose-block">
          <h5>02 &middot; 2026 Local Search Data</h5>
          <h2>Local search in 2026: the five shifts behind these articles</h2>
          <p>
            Each article on this blog responds to a specific change in how people find and choose local businesses. These are the five shifts that shaped our 2026 editorial plan, with links to the research behind them.
          </p>

          <h3>1. AI answers now sit above the map pack</h3>
          <p>
            Whitespark data reported by{" "}
            <Ext href={SOURCES.sejAiOverviewsLocal.url}>Search Engine Journal</Ext> found AI Overviews in 68% of the local searches it tracked, compared with 39% for the traditional local pack. For a clinic, that means a patient searching for a dentist nearby may read an AI summary before seeing the three map listings. That summary pulls from the same inputs as the map pack: your Business Profile details, your reviews, and what other sites say about you. Our posting and rank grid articles are written with that in mind.
          </p>

          <h3>2. Consumers ask AI tools for recommendations, then verify</h3>
          <p>
            BrightLocal&apos;s{" "}
            <Ext href={SOURCES.brightlocalAiTrust.url}>research on consumer trust in AI</Ext> found that 45% of consumers now use AI tools such as ChatGPT, Gemini, or Perplexity for local business recommendations, up from 6%. Over the same period, Google&apos;s share as a review source fell from 83% to 71%.{" "}
            <Ext href={SOURCES.selAiUsage6x.url}>Search Engine Land</Ext> describes the pattern that follows: people discover a business through an assistant and then check Maps and reviews before they call. Your profile is still where the decision gets made, even when discovery starts somewhere else.
          </p>

          <h3>3. Review standards keep rising</h3>
          <p>
            The <Ext href={SOURCES.brightlocalLcrs.url}>BrightLocal Local Consumer Review Survey</Ext> shows 68% of consumers require at least a 4.0 star rating, up from 55%, and 31% will only use businesses rated 4.5 stars or higher, up from 17%. It also found that 74% focus on reviews from the last three months and 89% expect owners to respond. A steady flow of recent reviews with thoughtful owner replies is now part of the baseline, which is why two of our five articles focus on replies and review recovery.
          </p>

          <h3>4. Google is removing more reviews, including some real ones</h3>
          <p>
            Google&apos;s <Ext href={SOURCES.googleMapsEnforcement.url}>Maps content transparency report</Ext> puts policy violating reviews blocked or removed at about 292 million in the latest reporting period, along with millions of fake profiles. Google has also{" "}
            <Ext href={SOURCES.googleMapsProtectBlog.url}>described pausing new reviews</Ext>, alerting owners, and showing a warning banner when it detects coordinated suspicious review activity on a profile. Automated filters can catch genuine patient reviews too. Our{" "}
            <Link href={`/blog/${SLUG.recovery}`}>review recovery guide</Link> explains how to keep evidence and appeal through the process in Google&apos;s{" "}
            <Ext href={SOURCES.googleMissingReviews.url}>missing or delayed reviews help page</Ext>.
          </p>

          <h3>5. Categories and reviews still drive the local pack</h3>
          <p>
            The <Ext href={SOURCES.whitesparkLsrf.url}>Whitespark Local Search Ranking Factors</Ext> study still ranks the primary Business Profile category as the top local pack factor, with review quantity, recency, and velocity close behind. The latest edition also added a section on AI search visibility. The fundamentals have not gone away: picking the right primary category, keeping hours and services accurate, and earning reviews steadily remain the highest return tasks for most clinics.
          </p>
        </section>

        <DataTable
          caption="The five 2026 shifts at a glance, and the article that responds to each"
          headers={["Shift", "Key number", "Source", "Start with"]}
          highlightCol={1}
          rows={[
            ["AI answers above the map pack", "68% AI Overviews vs 39% local pack", "Whitespark via SEJ", "Local 3-pack rank grid guide"],
            ["AI tools for recommendations", "45% of consumers, up from 6%", "BrightLocal AI trust research", "Geo-tagged post automation"],
            ["Rising review standards", "68% need 4.0 stars; 74% read last 3 months", "BrightLocal LCRS", "AI review replies with safe drip"],
            ["More review removals", "About 292 million reviews blocked or removed", "Google transparency report", "Recovering deleted reviews"],
            ["Category and reviews lead", "Primary category is the top pack factor", "Whitespark LSRF", "WhatsApp reporting for agencies"],
          ]}
        />

        <ExpertQuote quote="When we audit a clinic that has lost calls, the cause is rarely one big penalty. It is usually a wrong primary category, a gap of several months with no new reviews, or owner replies that quietly stopped. This blog documents the routines our team uses to catch those gaps before they cost appointments." />

        {/* Reading path */}
        <section className="lp-prose-block">
          <h5>03 &middot; Role-Based Reading Path</h5>
          <h2>Where to start: a reading path for your role</h2>
          <p>
            You do not need to read all five articles in order. Pick the row that matches how you work today, read the first article, apply it to one profile, and then move to the second.
          </p>
        </section>
        <div className="lp-table-wrap">
          <table className="lp-table">
            <caption className="lp-table-caption">
              If you are a solo clinic, a multi location practice, or an agency, start with these articles
            </caption>
            <thead>
              <tr>
                <th>Your situation</th>
                <th className="lp-col-highlight">Start with</th>
                <th>Then read</th>
                <th>Why this order</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600, color: "#0f172a" }}>Solo clinic or single location business</td>
                <td className="lp-col-highlight">
                  <Link href={`/blog/${SLUG.posts}`}>Automating GBP posts with geo-tagging</Link>
                </td>
                <td>
                  <Link href={`/blog/${SLUG.replies}`}>AI review replies with safe drip throttling</Link>
                </td>
                <td>Regular posts and timely replies are the two habits a single owner can keep running without a marketing team.</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: "#0f172a" }}>Multi location practice</td>
                <td className="lp-col-highlight">
                  <Link href={`/blog/${SLUG.rankGrid}`}>Local 3-pack rank grid guide</Link>
                </td>
                <td>
                  <Link href={`/blog/${SLUG.recovery}`}>Recovering deleted Google reviews</Link>
                </td>
                <td>A rank grid shows which branch is weak in which neighborhood, and a review backup protects what each location has earned.</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: "#0f172a" }}>Agency managing client profiles</td>
                <td className="lp-col-highlight">
                  <Link href={`/blog/${SLUG.whatsapp}`}>WhatsApp GBP reporting for agencies</Link>
                </td>
                <td>
                  <Link href={`/blog/${SLUG.rankGrid}`}>Rank grid guide</Link> and{" "}
                  <Link href={`/blog/${SLUG.replies}`}>safe AI replies</Link>
                </td>
                <td>Clients renew when they see results, so set up reporting first, then add the proof points that feed each report.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 2027 planning */}
        <section className="lp-prose-block">
          <h2>What changed in 2026 and what to plan for in 2027</h2>
          <p>
            2026 was the year AI answers became a normal part of local search. For 2027, the practical question is how to measure and protect visibility across several surfaces at once. These are the four planning themes our upcoming articles will cover:
          </p>
          <ul>
            <li>
              <strong>New KPIs per location and per AI platform.</strong> Search Engine Journal&apos;s{" "}
              <Ext href={SOURCES.sejLocalKpis2027.url}>guide to local SEO KPIs for 2027</Ext> recommends tracking mentions, citations, and recommendations for each location on each AI platform, not only rank positions. We plan to publish a simple tracking sheet that sits next to your rank grid and Performance API numbers.
            </li>
            <li>
              <strong>Entity accuracy.</strong> The{" "}
              <Ext href={SOURCES.sejExperts2027.url}>SEJ expert roundup for 2027</Ext> keeps returning to entity accuracy: the same business name, address, phone, categories, and services everywhere. A clinic listed as &quot;City Dental&quot; on Google, &quot;City Dental Care&quot; on a directory, and with an old phone number on its own site gives AI systems three conflicting records to reconcile.
            </li>
            <li>
              <strong>Structured data that matches the profile.</strong> Marking up your website with{" "}
              <Ext href={SOURCES.schemaLocalBusiness.url}>schema.org LocalBusiness</Ext>, or a more specific type such as Dentist or MedicalClinic, gives crawlers a clean copy of the facts on your Business Profile. The markup should match the profile exactly, including hours and the primary service.
            </li>
            <li>
              <strong>A multi platform verification loop.</strong> Search Engine Land&apos;s reporting on the{" "}
              <Ext href={SOURCES.selAiUsage6x.url}>6x growth in AI usage for local search</Ext> describes customers moving between an assistant, Maps, and review sites before acting. Plan a monthly loop: ask the main AI assistants about your category and city, check whether your locations are named, confirm the details on Maps, and fix any mismatch at the source.
            </li>
          </ul>
          <p>
            Search Engine Land&apos;s{" "}
            <Ext href={SOURCES.selAiVisibility2026.url}>AI local visibility report</Ext> adds one more reason to start now: assistants name far fewer businesses than a map pack shows and tend to favor higher rated, well reviewed locations. Being one of a handful of names in an answer is harder than being one of ten in a list, and the work that earns it (accurate profiles, recent reviews, consistent replies) is the same work these articles describe.
          </p>
        </section>

        {/* Topic clusters */}
        <section>
          <div className="lp-section-header">
            <h2 className="lp-h2">Topic clusters: how the blog connects to the rest of the site</h2>
            <p className="lp-section-sub">
              The blog explains the why. These pages cover the how, the tools, and the cost.
            </p>
          </div>
          <div className="lp-grid-3">
            <div className="lp-card">
              <h3 className="lp-card-title">Posting and content</h3>
              <p className="lp-card-text">
                The geo-tagged posts article explains image compression, keyword filenames, and GPS EXIF data. The AI Post Studio, bulk CSV import, and GBP Policy Guard that run it are listed on the <Link href="/features">features page</Link>, and the setup steps live in the <Link href="/guides">guides</Link>.
              </p>
            </div>
            <div className="lp-card">
              <h3 className="lp-card-title">Reviews and reputation</h3>
              <p className="lp-card-text">
                The reply and recovery articles cover the safe drip queue, holding 1 to 2 star reviews for a human, and the Review Drop Vault. See the Review Centre on the <Link href="/features">features page</Link> for how each piece works inside the app.
              </p>
            </div>
            <div className="lp-card">
              <h3 className="lp-card-title">Rank tracking and performance</h3>
              <p className="lp-card-text">
                The rank grid guide explains the 25 checkpoint 5x5 grid and how to read it next to calls, direction requests, and search keywords from the official Performance API. Unlimited grids come with Agency Pro on the <Link href="/pricing">pricing page</Link>.
              </p>
            </div>
            <div className="lp-card">
              <h3 className="lp-card-title">Reporting for agencies</h3>
              <p className="lp-card-text">
                The WhatsApp reporting article covers post alerts, review alerts, and weekly digests in English, Hindi, and Hinglish. WhatsApp digests and white label PDF reports start on the Growth plan, listed on the <Link href="/pricing">pricing page</Link>.
              </p>
            </div>
            <div className="lp-card">
              <h3 className="lp-card-title">Choosing a tool</h3>
              <p className="lp-card-text">
                If you are comparing options, our <Link href="/compare">comparison hub</Link> covers{" "}
                <Link href="/compare/local-panda-vs-brightlocal">BrightLocal</Link>,{" "}
                <Link href="/compare/local-panda-vs-birdeye">Birdeye</Link>, and{" "}
                <Link href="/compare/local-panda-vs-grexa">Grexa AI</Link>, based on publicly listed information at the time of writing.
              </p>
            </div>
            <div className="lp-card">
              <h3 className="lp-card-title">About the team</h3>
              <p className="lp-card-text">
                Read how RankVed built the tool for its own clinic clients on the <Link href="/about">about page</Link>, or start from the <Link href="/">home page</Link> for a product overview and screenshots.
              </p>
            </div>
          </div>
        </section>

        <div className="lp-example-box">
          <h5 className="lp-example-label">Example scenario</h5>
          <h4>Putting the playbooks into a 30-day clinic rollout</h4>
          <ol className="lp-numbered-list" style={{ marginTop: 10 }}>
            <li><strong>Week 1 (Baseline):</strong> A three location physiotherapy group reads the rank grid guide and runs a 5x5 grid per branch to spot weak edges two kilometers out.</li>
            <li><strong>Week 2 (Posting):</strong> The practice manager reads the geo-tagged posts guide and schedules one weekly post per branch with location photos.</li>
            <li><strong>Week 3 (Reviews):</strong> She enables the 3 per day safe drip reply queue so every new review gets a prompt response.</li>
            <li><strong>Week 4 (Review):</strong> She reruns the rank grids and compares them against calls and direction clicks in the Performance dashboard (illustrative scenario, not a reported client result).</li>
          </ol>
        </div>

        <AuthorBox
          label="Edited by"
          reviewNote="Article library reviewed against Google Business Profile policies, December 2026"
        />

        <SourceList
          sources={pickSources([
            "sejAiOverviewsLocal",
            "brightlocalAiTrust",
            "brightlocalLcrs",
            "googleMapsEnforcement",
            "whitesparkLsrf",
            "sejLocalKpis2027",
            "selAiUsage6x",
            "schemaLocalBusiness",
          ])}
        />

        <section className="lp-cta-banner">
          <h2 className="lp-cta-title">Put These Local SEO Playbooks on Autopilot</h2>
          <p className="lp-cta-sub">
            Choose Starter ($50/mo), Growth ($70/mo), or Agency Pro ($99/mo) and let our team get your workspace ready.
          </p>
          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started With Local Panda <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/pricing" className="lp-btn lp-btn-ghost-dark">
              Compare All Plans
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

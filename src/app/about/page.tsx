import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Sparkles, Users, MapPin, ArrowRight, CheckCircle2, HeartPulse } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { GetStartedButton } from "@/components/marketing/PlanInquiryContext";
import { AuthorBox, ExpertQuote, SourceList, DataTable } from "@/components/marketing/EeatBlocks";
import { pickSources, SOURCES } from "@/lib/eeat-sources";

export const metadata: Metadata = {
  title: "About Us | Local Panda GMB Manager by RankVed Healthcare Martech Agency",
  description:
    "Discover how RankVed Healthcare Martech Agency built Local Panda GMB Manager for 110+ healthcare clients, how it maps to Sarthak Jain's 3:3 Framework, and where the product is heading in 2027.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Local Panda GMB Manager | Built by RankVed Healthcare Martech Agency",
    description:
      "The story behind Local Panda GMB Manager and how it helps 110+ healthcare clinics, hospitals, and local brands grow on Google Search & Maps.",
    url: "/about",
    type: "website",
  },
};

const IMPACT_STATS = [
  {
    stat: "110+",
    label: "Healthcare clients, clinics, and specialist practices supported across Google Search & Maps",
    source: "RankVed Healthcare Martech Agency Portfolio",
  },
  {
    stat: "3/Day",
    label: "Safe review drip throttling per profile with automatic 1 to 2 star review holds for human approval",
    source: "Built-In Healthcare Reputation Guard",
  },
  {
    stat: "25",
    label: "GPS checkpoints in every 5x5 Google Maps rank grid scan around a clinic location",
    source: "Local Panda Rank Grid",
  },
  {
    stat: "3:3",
    label: "Framework by Sarthak Jain covering AI assistants, the Maps local pack, and symptom based Google results",
    source: "RankVed Planning Method",
  },
];

const FRAMEWORK_ROWS: string[][] = [
  [
    "AI assistants (ChatGPT, Gemini, Perplexity, AI Overviews)",
    "Ask which clinic to visit for a problem, then shortlist two or three names",
    "Accurate profile data, recent reviews with owner replies, consistent name and categories across the web",
    "Regular geo-tagged posts, AI Reply on every review, Policy Guard, per profile doctor and brand names",
  ],
  [
    "Google Maps local pack",
    "Search near me or a service plus a city, then compare the top three pins",
    "Primary category, proximity, review quantity, recency, and velocity",
    "5x5 rank grid with 25 checkpoints, steady posting cadences, safe 3 per day review drip",
  ],
  [
    "Symptom based Google results",
    "Search a symptom such as knee pain when climbing stairs and land on a profile or treatment page",
    "Service descriptions, post topics that match symptoms, links to relevant treatment pages",
    "Bulk CSV with focus keywords, sitemap URL autocomplete for CTA links, top search keyword reports from the Performance API",
  ],
];

export default function AboutPage() {
  return (
    <div className="lp-page">
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <Users size={13} /> A Product of RankVed Healthcare Martech Agency
          </div>
          <h1 className="lp-h1">
            Built Inside a Real Agency Serving{" "}
            <span className="lp-accent">110+ Healthcare Clients</span>
          </h1>
          <p className="lp-lead">
            Local Panda GMB Manager is a flagship product of{" "}
            <a
              href="https://rankved.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", fontWeight: 700, textDecoration: "underline" }}
            >
              RankVed Healthcare Martech Agency
            </a>
            . We did not build this tool from guesswork. We built it to solve the daily Google Business Profile problems of over 110 doctors, dental studios, physiotherapy clinics, and multi specialty hospitals.
          </p>
        </div>
      </section>

      <main className="lp-container-md lp-section lp-stack-lg">
        {/* Impact Stats */}
        <section>
          <div className="lp-stats-grid">
            {IMPACT_STATS.map((item) => (
              <div key={item.stat} className="lp-stat-card">
                <div>
                  <div className="lp-stat-num">{item.stat}</div>
                  <p className="lp-stat-label">{item.label}</p>
                </div>
                <p className="lp-stat-source">{item.source}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The Origin Story */}
        <section className="lp-card" style={{ padding: "36px 38px" }}>
          <div className="lp-pill" style={{ marginBottom: 14 }}>
            <HeartPulse size={13} /> Our Story
          </div>
          <h2 className="lp-h2" style={{ marginBottom: 16 }}>
            Why RankVed Healthcare Martech Agency Built Local Panda GMB Manager
          </h2>
          <div className="lp-article-prose" style={{ fontSize: 15.5 }}>
            <p>
              When{" "}
              <a
                href="https://rankved.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
              >
                RankVed Healthcare Martech Agency
              </a>{" "}
              scaled past 110+ healthcare clients, our team hit the same wall every growing agency and multi location clinic faces. Managing Google Business Profiles across dozens of separate doctor Gmail accounts meant hours of manual logins every day. One small mistake, like posting a clinic phone number inside GBP copy or replying too fast to a pile of old reviews, could trigger rejections or put hard earned visibility at risk.
            </p>
            <p>
              Existing software gave us two poor choices: enterprise reputation platforms priced per location on annual contracts, or cheap schedulers that lacked GPS geo-EXIF tagging, doctor friendly review phrasing, deleted review backups, and automated WhatsApp client reporting.
            </p>
            <p>
              So we built our own internal operating system and refined it across thousands of live posts, patient review replies, and local rank grids for our healthcare partners. Our account managers stopped losing mornings to logins, review records stopped disappearing when Google spam filters misfired, and doctors started getting short weekly WhatsApp updates instead of dashboards they never opened. Today, that same system is available to agencies, clinics, and local businesses everywhere as <strong>Local Panda GMB Manager</strong>.
            </p>
          </div>
        </section>

        {/* Sarthak Jain and the 3:3 Framework */}
        <section className="lp-prose-block">
          <h5>01 &middot; The 3:3 Visibility Framework</h5>
          <h2>Sarthak Jain and the 3:3 Framework</h2>
          <p>
            Sarthak Jain co-founded RankVed and leads its local search programs. Over years of running Google Business Profile and search campaigns for doctors and clinics, he noticed that patients rarely find a provider through one channel. They ask an assistant, check the map, read a few reviews, and sometimes search the symptom itself before booking. He turned that pattern into the{" "}
            <a href={SOURCES.rankvedSarthak.url} target="_blank" rel="noopener noreferrer">
              3:3 Framework
            </a>
            , which plans visibility across three layers at the same time:
          </p>
          <ol>
            <li>
              <strong>AI assistants:</strong> ChatGPT, Gemini, Perplexity, and Google AI Overviews, which summarize and recommend a short list of providers.
            </li>
            <li>
              <strong>The Google Maps local pack:</strong> the three pins most people see first when they search for a service nearby.
            </li>
            <li>
              <strong>Symptom based Google results:</strong> searches where a patient describes the problem, not the specialist, and Google matches them to relevant providers and pages.
            </li>
          </ol>
          <p>
            Local Panda GMB Manager is the tool his team uses to keep all three layers fed from the same source of truth: the Google Business Profile. The table below shows how each feature maps to a layer.
          </p>
          <DataTable
            caption="How Local Panda GMB Manager supports each layer of the 3:3 Framework"
            headers={["3:3 layer", "What patients do", "Signals that matter", "Local Panda features used"]}
            rows={FRAMEWORK_ROWS}
            highlightCol={3}
          />
          <p>
            The signals column draws on public research. The{" "}
            <a href={SOURCES.whitesparkLsrf.url} target="_blank" rel="noopener noreferrer">
              Whitespark Local Search Ranking Factors
            </a>{" "}
            still rank primary category as the top local pack factor and highlight review quantity, recency, and velocity.{" "}
            <a href={SOURCES.selAiLocalGuide.url} target="_blank" rel="noopener noreferrer">
              Search Engine Land&apos;s guide to AI in local search
            </a>{" "}
            explains how Gemini grounds answers on Maps data, which is why profile accuracy feeds the AI layer too.
          </p>
          <ExpertQuote quote="When we started RankVed, we optimized for the map pack and treated everything else as a bonus. Healthcare taught us that a patient with back pain might start in ChatGPT, check the map, then read reviews on two other sites before calling. The 3:3 Framework is just a way of making sure the clinic shows up, and looks trustworthy, at each of those steps." />
        </section>

        {/* How It Benefitted 110+ Clients + Principles */}
        <section className="lp-grid-2">
          <div className="lp-card">
            <div className="lp-card-icon">
              <Sparkles size={20} />
            </div>
            <h2 className="lp-card-title" style={{ fontSize: 21 }}>
              How It Helps 110+ Healthcare Clients Every Week
            </h2>
            <ul className="lp-checklist" style={{ marginTop: 10 }}>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Consistent Local Visibility:</strong> Geo-tagged treatment posts publish on schedule with policy guardrails that prevent Google rejections.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Patient-Safe Review Care:</strong> Warm AI replies and clear templates adapt to individual doctors or full clinics while holding 1 to 2 star feedback for human escalation.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Zero Lost Review Proof:</strong> Every review is backed up automatically so clinics have exact Review IDs and dates ready whenever Google removes genuine feedback.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-green" />
                <span>
                  <strong>Simple Doctor Reporting:</strong> Busy clinic founders receive weekly WhatsApp digests and white-label Monthly PDF reports showing real calls and directions.
                </span>
              </li>
            </ul>
          </div>

          <div className="lp-card">
            <div className="lp-card-icon">
              <ShieldCheck size={20} />
            </div>
            <h2 className="lp-card-title" style={{ fontSize: 21 }}>
              Our Engineering &amp; Pricing Commitments
            </h2>
            <ul className="lp-checklist" style={{ marginTop: 10 }}>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>Official Google API Compliance:</strong> Every post sync, review reply, and insight metric runs through sanctioned Google OAuth 2.0 connections.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>48-Hour Duplicate &amp; Cron Guards:</strong> Automatic safety checks stop double posting and recover missed scheduled slots reliably.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>Transparent Flat Pricing:</strong> Clear $50, $70, and $99 monthly plans covering 5 to 50 profiles with zero surprise enterprise contracts.
                </span>
              </li>
              <li className="lp-checklist-item">
                <CheckCircle2 size={17} className="lp-icon-blue" />
                <span>
                  <strong>Backed by RankVed:</strong> Actively maintained by{" "}
                  <a
                    href="https://rankved.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
                  >
                    RankVed Healthcare Martech Agency
                  </a>{" "}
                  based on real client SEO performance data.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Editorial and product principles */}
        <section className="lp-prose-block">
          <h5>02 &middot; Standards &amp; Compliance</h5>
          <h2>Our Editorial and Product Principles</h2>
          <p>
            Every guide on this site and every feature in the app follows the same few rules. They come from running real client accounts, where a bad shortcut costs a clinic its reviews or its visibility.
          </p>
          <ul>
            <li>
              <strong>Official access only.</strong> We connect through the{" "}
              <a href={SOURCES.gbpApi.url} target="_blank" rel="noopener noreferrer">
                Google Business Profile API
              </a>{" "}
              with OAuth. No password sharing, no browser bots, no scraping of profiles you do not manage.
            </li>
            <li>
              <strong>Slow is safe.</strong> Review replies go out through a drip queue capped at 3 per day per profile with randomized delays, because a burst of fifty replies in an hour looks nothing like a real owner.
            </li>
            <li>
              <strong>Humans approve the hard cases.</strong> Negative reviews, medical complaints, and anything that mentions a specific treatment get a person&apos;s attention before anything is published.
            </li>
            <li>
              <strong>Numbers need a source.</strong> On our marketing pages, every external statistic links to the research it came from. If we cannot link it, we do not publish it.
            </li>
            <li>
              <strong>Fair comparisons.</strong> Our{" "}
              <Link href="/compare">tool comparisons</Link> are based on publicly listed information at the time of writing, and we tell readers to check each vendor&apos;s site for current pricing.
            </li>
            <li>
              <strong>Reports owners can read.</strong> Calls, direction requests, and website clicks come first. Impressions and keyword lists come second.
            </li>
          </ul>
        </section>

        {/* How we test features against Google policies */}
        <section className="lp-prose-block">
          <h5>03 &middot; Policy Testing Process</h5>
          <h2>How We Test Features Against Google Policies</h2>
          <p>
            Before a feature reaches customers, it runs on RankVed&apos;s own client profiles. We check it against the published rules, not against what other tools get away with. Our process looks like this:
          </p>
          <ol>
            <li>
              <strong>Read the policy first.</strong> Each feature is mapped to the relevant Google document: the{" "}
              <a href={SOURCES.googlePostsPolicy.url} target="_blank" rel="noopener noreferrer">
                posts content policy
              </a>{" "}
              for the Policy Guard, the{" "}
              <a href={SOURCES.googleReplyReviews.url} target="_blank" rel="noopener noreferrer">
                review reply guidance
              </a>{" "}
              for AI Reply, and the{" "}
              <a href={SOURCES.googleFakeEngagementPolicy.url} target="_blank" rel="noopener noreferrer">
                user contributed content policy
              </a>{" "}
              for anything touching review requests.
            </li>
            <li>
              <strong>Write the guardrail into the product.</strong> If the policy says no phone numbers in post text, the software flags them. If gating reviews is prohibited, we do not build a gating feature at all.
            </li>
            <li>
              <strong>Pilot on internal accounts.</strong> New features run on a small set of RankVed managed profiles first, with an account manager watching for rejections or warnings.
            </li>
            <li>
              <strong>Watch enforcement news.</strong> We follow{" "}
              <a href={SOURCES.sejLocalCategory.url} target="_blank" rel="noopener noreferrer">
                Search Engine Journal&apos;s local search coverage
              </a>{" "}
              and Google&apos;s own announcements, such as the{" "}
              <a href={SOURCES.googleMapsProtectBlog.url} target="_blank" rel="noopener noreferrer">
                review pause and warning banner system
              </a>
              , and adjust defaults when enforcement shifts.
            </li>
            <li>
              <strong>Release with safe defaults.</strong> Customers get the conservative setting out of the box. You can choose a faster posting cadence, but the reply cap and negative review holds stay on.
            </li>
          </ol>
        </section>

        {/* What healthcare taught us */}
        <section className="lp-prose-block">
          <h2>What Healthcare Taught Us About Google Business Profiles</h2>
          <p>
            Healthcare is one of the hardest categories for local search. Patients are anxious, reviews are emotional, and privacy matters in every reply. Three lessons shaped the product more than anything else.
          </p>
          <h3>1. Review replies need extra care</h3>
          <p>
            A reply that confirms someone was a patient, or mentions their treatment, can create privacy problems for a clinic. So our templates and AI Reply prompts thank the reviewer and invite them to contact the clinic directly, without repeating clinical details from the review.
          </p>
          <h3>2. One to two star reviews should wait</h3>
          <p>
            The worst replies are written in the first ten minutes after a bad review. Local Panda holds 1 to 2 star reviews for a human to approve, so the practice manager or doctor can check the appointment record, calm down, and respond properly.
          </p>
          <h3>3. Doctor names matter</h3>
          <p>
            Patients often choose a doctor, not a building. Per profile brand and doctor names let replies and posts mention the right practitioner for each location, which reads more personal and keeps multi doctor clinics accurate.
          </p>
          <div className="lp-example-box">
            <h5 className="lp-example-label">Example scenario</h5>
            <h4>Handling a sensitive 2-star clinic review safely</h4>
            <p>
              A dermatology clinic gets a 2 star review saying the wait was too long. Instead of an instant automated reply, the review lands in the hold queue and a WhatsApp alert goes to the practice manager. She checks the schedule, sees the doctor was called into an emergency that afternoon, and approves a short reply that apologizes for the wait, explains that delays sometimes happen, and offers a direct number for follow up. No treatment details, no defensiveness, and the reply goes out the same day.
            </p>
          </div>
          <p>
            These rules are not only for clinics. Dentists, physiotherapists, veterinary practices, salons, and law offices all benefit from the same patience. You can see how they work in practice in our{" "}
            <Link href="/blog/ai-google-review-replies-safe-drip-throttling-guide">review reply guide</Link> and the{" "}
            <Link href="/features">features overview</Link>.
          </p>
        </section>

        {/* 2026 lessons and 2027 roadmap themes */}
        <section className="lp-prose-block">
          <h5>04 &middot; 2026 Lessons &amp; 2027 Direction</h5>
          <h2>What 2026 Taught Us and Where We Are Heading in 2027</h2>
          <p>
            2026 was the year our clients started asking a new question: why does ChatGPT recommend the clinic down the road and not us? The data backs up that concern.{" "}
            <a href={SOURCES.brightlocalAiTrust.url} target="_blank" rel="noopener noreferrer">
              BrightLocal found
            </a>{" "}
            that 45% of consumers now use AI tools for local recommendations, up from 6%, and{" "}
            <a href={SOURCES.selAiVisibility2026.url} target="_blank" rel="noopener noreferrer">
              Search Engine Land&apos;s 2026 AI local visibility report
            </a>{" "}
            shows assistants recommend far fewer businesses than a map pack and favor well reviewed ones.
          </p>
          <h3>Lessons from 2026</h3>
          <ul>
            <li>Profiles that posted and replied every week held up better in both the map pack and AI answers than profiles that went quiet for months.</li>
            <li>Review velocity tricks became riskier, as Google expanded review pauses and public warnings for suspicious activity.</li>
            <li>Clinic owners wanted fewer dashboards and more plain answers, which is why the WhatsApp digest became one of the most used features.</li>
          </ul>
          <h3>Roadmap themes for 2027</h3>
          <p>
            These are directions we are working toward, not promised release dates. They follow what{" "}
            <a href={SOURCES.sejLocalKpis2027.url} target="_blank" rel="noopener noreferrer">
              Search Engine Journal
            </a>{" "}
            and its{" "}
            <a href={SOURCES.sejExperts2027.url} target="_blank" rel="noopener noreferrer">
              2027 expert roundup
            </a>{" "}
            suggest local teams should measure next.
          </p>
          <ul>
            <li>
              <strong>AI visibility tracking per location:</strong> recording mentions, citations, and recommendations across AI platforms alongside the 5x5 rank grid.
            </li>
            <li>
              <strong>Entity consistency checks:</strong> spotting mismatched names, categories, and hours against{" "}
              <a href={SOURCES.googleRepresentBusiness.url} target="_blank" rel="noopener noreferrer">
                Google&apos;s representation guidelines
              </a>.
            </li>
            <li>
              <strong>Symptom topic planning:</strong> suggesting post topics from the top search keywords each profile already receives.
            </li>
            <li>
              <strong>Deeper agency approvals:</strong> more control over who drafts, who approves, and what each client sees.
            </li>
          </ul>
        </section>

        {/* Product Snapshot */}
        <section>
          <div className="lp-screenshot-card">
            <img
              src="/showcase/local-panda-gmb-manager-dashboard-overview.png"
              alt="Local Panda GMB Manager multi-location dashboard workspace"
              width={1280}
              height={800}
              loading="lazy"
              className="lp-screenshot-img"
            />
          </div>
          <div className="lp-note-box" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <MapPin size={16} style={{ color: "#2563eb" }} />
              <span>
                <strong>Headquarters:</strong>{" "}
                <a
                  href="https://rankved.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
                >
                  RankVed Healthcare Martech Agency
                </a>
                , Q-13 Shatabdipuram, Gwalior, M.P 477005, India.
              </span>
            </div>
            <Link href="/contact" className="lp-read-more">
              Contact Our Team <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* Author and sources */}
        <AuthorBox
          label="Written by"
          reviewNote="Reviewed against Google Business Profile policies, December 2026"
        />
        <SourceList
          sources={pickSources([
            "rankvedSarthak",
            "whitesparkLsrf",
            "selAiLocalGuide",
            "selAiVisibility2026",
            "brightlocalAiTrust",
            "sejLocalKpis2027",
            "googlePostsPolicy",
            "googleFakeEngagementPolicy",
          ])}
        />

        {/* CTA */}
        <section className="lp-cta-banner">
          <h2 className="lp-cta-title">Bring Agency-Tested GBP Automation to Your Clinics</h2>
          <p className="lp-cta-sub">
            Tell us your name, phone number, and preferred plan ($50, $70, or $99/mo) to get started with Local Panda GMB Manager.
          </p>
          <div className="lp-cta-row">
            <GetStartedButton plan="Growth ($70/mo)" className="lp-btn lp-btn-primary">
              Get Started Today <ArrowRight size={16} />
            </GetStartedButton>
            <Link href="/features" className="lp-btn lp-btn-ghost-dark">
              Explore All Features
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

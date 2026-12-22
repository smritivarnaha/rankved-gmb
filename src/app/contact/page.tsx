import Link from "next/link";
import type { Metadata } from "next";
import { Mail, MapPin, PhoneCall, ShieldCheck, CheckCircle2 } from "lucide-react";
import { PublicNav } from "@/components/marketing/PublicNav";
import { PublicFooter } from "@/components/marketing/PublicFooter";
import { PlanInquiryForm } from "@/components/marketing/PlanInquiryForm";
import { AuthorBox, ExpertQuote, SourceList, DataTable } from "@/components/marketing/EeatBlocks";
import { pickSources, SOURCES } from "@/lib/eeat-sources";

export const metadata: Metadata = {
  title: "Contact Us & Plan Inquiry | Local Panda GMB Manager",
  description:
    "Contact Local Panda GMB Manager or submit your name, phone number, and preferred plan ($50, $70, or $99/month). See the onboarding timeline, what to prepare, and answers on OAuth access and privacy.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Local Panda GMB Manager",
    description:
      "Request onboarding, ask pricing questions, or get support for Local Panda GMB Manager.",
    url: "/contact",
    type: "website",
  },
};

const ONBOARDING_STEPS = [
  {
    tag: "Day 1",
    title: "Connect through /connect",
    text: "You or your client open the secure /connect onboarding link and sign in with the Google account that owns or manages the Business Profile. Access is granted through Google OAuth, so no password is ever shared with us.",
  },
  {
    tag: "Day 1",
    title: "First sync",
    text: "Local Panda pulls in every location the account can manage, along with existing reviews, recent posts, and performance data from the official Business Profile Performance API. The Review Drop Vault starts backing up reviews from this point.",
  },
  {
    tag: "Days 2 to 3",
    title: "Policy and profile audit",
    text: "We review categories, business name, hours, and recent posts against Google guidelines, and flag issues such as phone numbers in post text, missing photos, or unanswered reviews. You get a short list of fixes in plain language.",
  },
  {
    tag: "Days 3 to 5",
    title: "First posting schedule",
    text: "Upload photos and a CSV of post ideas, or draft in AI Post Studio. Images are compressed to about 160 KB, geo-tagged, and renamed with your keyword. Pick a cadence (daily, alternate days, every 3 days, or weekly) and approve the first batch.",
  },
  {
    tag: "End of week 1",
    title: "First digest",
    text: "Your first WhatsApp digest arrives with posts published, new reviews, and early performance numbers. Agencies can switch on white label PDF reports for clients at the same time.",
  },
];

const PLAN_ROWS: string[][] = [
  [
    "Starter ($50/mo)",
    "Up to 5 profiles",
    "Solo clinics, single location businesses, owners managing a few branches themselves",
    "Core scheduling, geo-tagged posts, Policy Guard, and review tools (see the pricing page for the full list)",
  ],
  [
    "Growth ($70/mo)",
    "Up to 15 profiles",
    "Multi location practices and small agencies that want hands off reviews and reporting",
    "Everything in Starter plus AI replies, WhatsApp digests, and white label PDF reports",
  ],
  [
    "Agency Pro ($99/mo)",
    "Up to 50 profiles",
    "Agencies and healthcare groups with teams, approvals, and integrations",
    "Everything in Growth plus unlimited 5x5 rank grids, team roles, API keys for n8n or Zapier, and appeal evidence",
  ],
];

const FAQS = [
  {
    q: "How long does onboarding take?",
    a: "Most accounts are connected and synced on the first day. A typical first week covers the policy audit, the first posting schedule, and the first WhatsApp digest. Larger agency migrations with many clients take longer, mostly because each client needs to approve the /connect link.",
  },
  {
    q: "What access does Local Panda need to my Google Business Profile?",
    a: "We use Google OAuth through the official Business Profile API. You grant permission to manage the profiles that your Google account can already manage, which lets the app publish posts, read and reply to reviews, and read performance data. We never ask for your Google password.",
  },
  {
    q: "Can I remove access later?",
    a: "Yes. You can disconnect a Google account inside Local Panda, and you can also revoke access at any time from your Google account security settings. Once access is revoked, the app can no longer publish or read anything on that profile.",
  },
  {
    q: "Do my clients need to give me their Gmail password?",
    a: "No. Agencies send clients the /connect onboarding link. The client signs in with Google themselves and approves access, so passwords stay with the owner and you still get the management permissions you need.",
  },
  {
    q: "Can I cancel or change plans?",
    a: "Plans are flat monthly subscriptions with no enterprise contract. You can move between Starter, Growth, and Agency Pro as your profile count changes, or cancel. Contact us through the form or email and we will confirm the change and the timing for your billing cycle.",
  },
  {
    q: "What are your support hours?",
    a: "Our team is based in Gwalior, India, and answers email and WhatsApp messages during regular business hours on working days. We aim to reply quickly, and we prioritize anything that affects publishing, such as a disconnected account or a rejected post.",
  },
  {
    q: "We are a healthcare practice. How do you handle patient privacy?",
    a: "Reviews on Google are public, but replies still need care. Our templates and AI Reply avoid confirming that a reviewer is a patient or repeating treatment details, and 1 to 2 star reviews are held for a human to approve. We do not need access to patient records, booking systems, or medical data to run your profile. Your practice remains responsible for its own privacy obligations, so check reply wording against your local rules.",
  },
  {
    q: "Will automated replies or posts get my profile suspended?",
    a: "Local Panda is built to follow Google policies: replies go out through a drip capped at 3 per day per profile with randomized delays, the Policy Guard flags phone numbers and URLs in posts, and a 48 hour duplicate guard prevents repeats. No tool can guarantee Google will never take action, but these defaults keep activity close to how a careful owner would work.",
  },
  {
    q: "Can you help us recover reviews that Google removed?",
    a: "The Review Drop Vault detects when a backed up review returns a 404 from Google and moves it to a Removed Reviews view with the reviewer name, date, rating, text, and Google review ID ready to copy into an appeal. Google decides the outcome, but you start with complete evidence.",
  },
  {
    q: "Do you offer a demo before we sign up?",
    a: "Yes. Choose Custom / General Inquiry in the form and mention what you want to see. We will walk you through the dashboard using your own profile count and workflow in mind.",
  },
];

export default function ContactPage() {
  return (
    <div className="lp-page">
      <PublicNav />

      <section className="lp-hero lp-hero-compact lp-text-center">
        <div className="lp-container-md">
          <div className="lp-pill">
            <PhoneCall size={13} /> Contact &amp; Plan Onboarding
          </div>
          <h1 className="lp-h1">
            Talk With <span className="lp-accent">Local Panda GMB Manager</span>
          </h1>
          <p className="lp-lead">
            Ready to activate a $50 Starter, $70 Growth, or $99 Agency Pro plan, or have questions about migrating multiple client profiles? Submit the form below and our team will contact you directly.
          </p>
        </div>
      </section>

      <main className="lp-container lp-section lp-stack-lg">
        <div className="lp-inquiry-box">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <h2 className="lp-h2" style={{ fontSize: 26 }}>
                Request Your Plan or Demo
              </h2>
              <p className="lp-section-sub" style={{ marginTop: 10 }}>
                Share your name, phone or WhatsApp number, and choose the monthly plan that fits your profile count. We help onboard single clinics and 50-location agencies alike.
              </p>
            </div>

            <div className="lp-card" style={{ padding: 22 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 14 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <Mail size={18} className="lp-icon-blue" />
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>Support Email</div>
                    <a
                      href="mailto:rankved.business@gmail.com"
                      style={{ color: "#2563eb", fontWeight: 500 }}
                    >
                      rankved.business@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <MapPin size={18} className="lp-icon-blue" />
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>Office Address</div>
                    <div style={{ color: "#475569" }}>
                      Q-13 Shatabdipuram, Gwalior, M.P 477005, India
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <ShieldCheck size={18} className="lp-icon-green" />
                  <div>
                    <div style={{ fontWeight: 700, color: "#0f172a" }}>Client Profile Link</div>
                    <div style={{ color: "#475569" }}>
                      Already have an account?{" "}
                      <Link href="/connect" style={{ color: "#2563eb", fontWeight: 600 }}>
                        Connect a Google Business Profile
                      </Link>
                      .
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lp-inquiry-box-form">
            <PlanInquiryForm
              defaultPlan="Growth ($70/mo)"
              sourcePage="/contact"
              showMessage={true}
              showEmail={true}
              submitLabel="Submit Inquiry"
            />
          </div>
        </div>

        {/* Onboarding timeline */}
        <section className="lp-container-md lp-prose-block">
          <h5>01 &middot; Onboarding Timeline</h5>
          <h2>What Happens After You Contact Us: A Typical First Week</h2>
          <p>
            Onboarding is built around the{" "}
            <Link href="/connect">/connect</Link> link, so most of the setup happens through Google&apos;s own sign in screens. Here is the usual order of events for a new account. Exact timing depends on how quickly profile owners approve access and how much content you already have.
          </p>
          <div className="lp-step-list" role="list">
            {ONBOARDING_STEPS.map((step, idx) => (
              <div key={step.title} className="lp-step-item" role="listitem">
                <span className="lp-step-num">{idx + 1}</span>
                <span>
                  <span className="lp-step-tag">{step.tag}</span>{" "}
                  <strong>{step.title}.</strong> {step.text}
                </span>
              </div>
            ))}
          </div>
          <div className="lp-example-box">
            <h5 className="lp-example-label">Example scenario</h5>
            <h4>First-week rollout for a multi-location clinic</h4>
            <p>
              An agency signs a new two location physiotherapy client on a Monday. The account manager sends the /connect link by WhatsApp, the clinic owner approves it from her phone at lunch, and both profiles sync that afternoon. On Tuesday the audit flags a secondary category that does not match the services offered and three posts from last year that include a phone number. By Thursday the first month of geo-tagged posts is scheduled every 3 days, and the owner gets her first digest on Sunday.
            </p>
          </div>
        </section>

        {/* What to prepare */}
        <section className="lp-container-md lp-prose-block">
          <h5>02 &middot; Pre-Call Checklist</h5>
          <h2>What to Prepare Before Your Call</h2>
          <p>
            You do not need anything to start a conversation, but having these ready makes the first call far more useful and shortens onboarding.
          </p>
          <ul className="lp-checklist">
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Profile count:</strong> how many Google Business Profiles you manage today and how many you expect in the next year.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Google account access:</strong> which Google accounts own or manage each profile, and who can approve the /connect link.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Brand and doctor names:</strong> the exact names you want used in review replies for each location or practitioner.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Photos and service list:</strong> recent original photos and the services or treatments you want posts to cover.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Website sitemap:</strong> your sitemap URL so post buttons can link to the right service pages through autocomplete.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Reporting contacts:</strong> the WhatsApp numbers and language (English, Hindi, or Hinglish) for weekly digests.
              </span>
            </li>
            <li className="lp-checklist-item">
              <CheckCircle2 size={17} className="lp-icon-green" />
              <span>
                <strong>Known problems:</strong> any suspended profiles, missing reviews, or rejected posts you want us to look at first.
              </span>
            </li>
          </ul>
        </section>

        {/* Plan picker */}
        <section className="lp-container-md lp-prose-block">
          <h2>Which Plan Should You Ask About?</h2>
          <p>
            Pick the plan by profile count first, then by the features you need. You can change plans later as you add locations or clients. The full breakdown is on the{" "}
            <Link href="/pricing">pricing page</Link>, and every feature is explained on the{" "}
            <Link href="/features">features page</Link>.
          </p>
          <DataTable
            caption="Plan picker: Local Panda GMB Manager plans by profile count and needs"
            headers={["Plan", "Profiles", "Best for", "Key inclusions"]}
            rows={PLAN_ROWS}
            highlightCol={1}
          />
          <p>
            Still comparing tools? Our{" "}
            <Link href="/compare">comparison hub</Link> covers{" "}
            <Link href="/compare/local-panda-vs-brightlocal">BrightLocal</Link>,{" "}
            <Link href="/compare/local-panda-vs-birdeye">Birdeye</Link>, and{" "}
            <Link href="/compare/local-panda-vs-grexa">Grexa AI</Link> based on publicly listed information at the time of writing.
          </p>
          <h3>Common reasons teams get in touch</h3>
          <ul>
            <li>A clinic owner wants posts and review replies handled every week without logging in.</li>
            <li>A multi location practice needs the same reply standards and doctor names across every branch.</li>
            <li>An agency is moving 20 or more client profiles off spreadsheets and shared passwords.</li>
            <li>A business lost genuine reviews and wants backups and appeal evidence in place before it happens again.</li>
            <li>A team wants WhatsApp digests in Hindi or Hinglish for owners who never open email reports.</li>
          </ul>
          <div className="lp-example-box">
            <h5 className="lp-example-label">Use case</h5>
            <h4>Choosing between Starter, Growth, and Agency Pro</h4>
            <p>
              A healthcare group with 12 clinic profiles across two cities is unsure whether it needs Growth or Agency Pro. Growth covers up to 15 profiles with AI replies and WhatsApp digests, which fits today. If the group plans to add rank grids for every branch, team approvals, or an n8n integration with its booking system, Agency Pro is the better ask. Bring that plan to the call and we will map it out.
            </p>
          </div>
        </section>

        {/* 2026 to 2027 notes */}
        <section className="lp-container-md lp-prose-block">
          <h2>Why Fast Onboarding Matters in 2026, and What to Plan for in 2027</h2>
          <p>
            Every week a profile sits idle costs more than it used to. Searchers now weigh freshness heavily: the{" "}
            <a href={SOURCES.brightlocalLcrs.url} target="_blank" rel="noopener noreferrer">
              BrightLocal Local Consumer Review Survey
            </a>{" "}
            found 74% of consumers focus on reviews from the last 3 months, 89% expect owners to respond to reviews, and 68% require at least a 4.0 star rating. A profile with a backlog of unanswered reviews from last spring fails all three tests at once.
          </p>
          <p>
            Discovery is also spreading out.{" "}
            <a href={SOURCES.brightlocalAiTrust.url} target="_blank" rel="noopener noreferrer">
              BrightLocal reports
            </a>{" "}
            that 45% of consumers use AI tools for local recommendations, and{" "}
            <a href={SOURCES.selAiUsage6x.url} target="_blank" rel="noopener noreferrer">
              Search Engine Land
            </a>{" "}
            describes people finding a business through an assistant and then checking Maps and reviews before they act. If the profile they check looks stale, the assistant&apos;s recommendation does not convert.
          </p>
          <h3>Notes for the first 90 days</h3>
          <ul>
            <li>Clear the review reply backlog first, through the drip queue, so old reviews get answered without a suspicious burst.</li>
            <li>
              Ask for new reviews honestly and evenly. Google prohibits incentives and review gating under its{" "}
              <a href={SOURCES.googleFakeEngagementPolicy.url} target="_blank" rel="noopener noreferrer">
                user contributed content policy
              </a>
              , and 2026 enforcement trends reported by industry trackers also target in-store review tablets and asking customers to mention staff names or keywords.
            </li>
            <li>
              Expect Google to react to sudden spikes. It now{" "}
              <a href={SOURCES.googleMapsProtectBlog.url} target="_blank" rel="noopener noreferrer">
                pauses new reviews and shows a warning banner
              </a>{" "}
              when it detects coordinated suspicious activity.
            </li>
            <li>Post on a steady cadence from week one, so the profile shows recent activity when people arrive from AI answers.</li>
          </ul>
          <h3>Looking ahead to 2027</h3>
          <p>
            Search Engine Journal recommends that local teams track{" "}
            <a href={SOURCES.sejLocalKpis2027.url} target="_blank" rel="noopener noreferrer">
              mentions, citations, and recommendations per location and per AI platform
            </a>{" "}
            rather than rank alone. On your first call, we will help you set a simple baseline: current rank grid results, review count and average rating, reply rate, and whether each location appears when you ask the main AI assistants about your services. Measuring from day one makes the 2027 conversation about progress instead of guesswork.
          </p>
          <ExpertQuote quote="The clinics that win the next year are the ones that start this month, not the ones with the fanciest plan. A synced profile, a cleared review backlog, and four weeks of scheduled posts will do more for you than another quarter of thinking about it." />
        </section>

        {/* FAQ */}
        <section className="lp-container-md">
          <div className="lp-section-header">
            <h2 className="lp-h2">Onboarding and Account FAQ</h2>
            <p className="lp-section-sub">
              Straight answers about access, data, cancellation, support, and privacy.
            </p>
          </div>
          <div className="lp-faq-list">
            {FAQS.map((item) => (
              <div key={item.q} className="lp-faq-item">
                <h4 className="lp-faq-q">{item.q}</h4>
                <p className="lp-faq-a">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Author and sources */}
        <section className="lp-container-md lp-stack-lg">
          <AuthorBox
            label="Written by"
            reviewNote="Reviewed against Google Business Profile policies, December 2026"
          />
          <SourceList
            sources={pickSources([
              "brightlocalLcrs",
              "brightlocalAiTrust",
              "selAiUsage6x",
              "sejLocalKpis2027",
              "googleFakeEngagementPolicy",
              "googleMapsProtectBlog",
              "gbpApi",
            ])}
          />
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}

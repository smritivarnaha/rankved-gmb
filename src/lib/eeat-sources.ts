/**
 * Verified external source library for Local Panda GMB Manager public pages.
 * Every stat used on a public page should point to one of these URLs.
 * Keep labels short and factual. Never invent numbers that are not listed here.
 */

export interface SourceRef {
  label: string;
  url: string;
  note: string;
}

export const SOURCES = {
  sejAiOverviewsLocal: {
    label: "Search Engine Journal: AI Overviews Now Answer Most Local Searches",
    url: "https://www.searchenginejournal.com/ai-overviews-now-answer-most-local-searches-how-to-get-your-business-cited/580757/",
    note: "Citing Whitespark data: AI Overviews appeared in 68% of local searches tracked, versus 39% for traditional local packs.",
  },
  sejLocalKpis2027: {
    label: "Search Engine Journal: Local SEO in 2027, Which KPIs Should Guide Your Strategy",
    url: "https://www.searchenginejournal.com/local-seo-in-2027-which-kpis-should-guide-your-strategy/599515/",
    note: "Recommends tracking mentions, citations, and recommendations per location and per AI platform, not only rank positions.",
  },
  sejExperts2027: {
    label: "Search Engine Journal: 20 SEO Experts Offer Their Advice for 2027",
    url: "https://www.searchenginejournal.com/20-seo-experts-offer-their-advice-for-2027/601797/",
    note: "Expert roundup on entity accuracy, structured data, and multi-platform discovery heading into 2027.",
  },
  sej2026Era: {
    label: "Search Engine Journal: Google's Old Search Era Is Over, What 2026 SEO Will Really Look Like",
    url: "https://www.searchenginejournal.com/googles-old-search-era-is-over-heres-what-2026-seo-will-really-look-like/561410/",
    note: "How AI answers compress the click funnel and why being cited matters more than a blue link.",
  },
  sejLocalCategory: {
    label: "Search Engine Journal: Local Search Coverage",
    url: "https://www.searchenginejournal.com/category/seo/local-search/",
    note: "Ongoing reporting on Google Business Profile, Maps, and local ranking changes.",
  },
  brightlocalLcrs: {
    label: "BrightLocal Local Consumer Review Survey",
    url: "https://www.brightlocal.com/research/local-consumer-review-survey/",
    note: "97% of consumers read reviews; 41% always read them (up from 29%); 68% require at least 4.0 stars (up from 55%); 31% only use 4.5 stars or higher (up from 17%); 89% expect owners to respond; 74% focus on reviews from the last 3 months; consumers check about 6 review sources.",
  },
  brightlocalAiTrust: {
    label: "BrightLocal: Consumer Trust in AI for Local Recommendations",
    url: "https://www.brightlocal.com/research/lcrs-ai-trust/",
    note: "45% of consumers now use AI tools such as ChatGPT, Gemini, or Perplexity for local business recommendations, up from 6%. Google's share as a review source fell from 83% to 71%.",
  },
  selAiUsage6x: {
    label: "Search Engine Land: AI Usage Surges 6x for Local Search",
    url: "https://searchengineland.com/ai-usage-surges-6x-for-local-search-fragmenting-the-digital-ecosystem-492614",
    note: "Consumers find a business through an AI assistant, then verify it on Maps and reviews before acting.",
  },
  selAiVisibility2026: {
    label: "Search Engine Land: AI Local Visibility Report 2026",
    url: "https://searchengineland.com/ai-local-visibility-report-2026-468085",
    note: "AI assistants recommend far fewer businesses than a map pack shows, and lean toward higher rated, well reviewed locations.",
  },
  selAiLocalGuide: {
    label: "Search Engine Land: How AI Is Impacting Local Search",
    url: "https://searchengineland.com/guide/how-ai-is-impacting-local-search",
    note: "Guide to Gemini grounding on Maps data and why profile accuracy feeds AI answers.",
  },
  whitesparkLsrf: {
    label: "Whitespark Local Search Ranking Factors",
    url: "https://whitespark.ca/local-search-ranking-factors/",
    note: "Primary GBP category remains the top local pack factor; review quantity, recency, and velocity matter; new AI search visibility section added.",
  },
  googleMapsEnforcement: {
    label: "Google Transparency Report: Maps Content Enforcement",
    url: "https://transparencyreport.google.com/maps-content/enforcement",
    note: "Google reports blocking or removing hundreds of millions of policy-violating reviews per year (about 292 million in the latest period) and millions of fake Business Profiles.",
  },
  googleMapsProtectBlog: {
    label: "Google Blog: New Ways We Are Protecting Businesses on Maps",
    url: "https://blog.google/products-and-platforms/products/maps/new-ways-were-protecting-businesses-on-maps/",
    note: "Describes review pauses, owner alerts, and public warning banners when coordinated suspicious review activity is detected.",
  },
  googleFakeEngagementPolicy: {
    label: "Google Maps User Contributed Content Policy",
    url: "https://support.google.com/contributionpolicy/answer/7400114",
    note: "Prohibits fake engagement, incentivized reviews, review gating, and conflict of interest reviews.",
  },
  googleRepresentBusiness: {
    label: "Google: Guidelines for Representing Your Business",
    url: "https://support.google.com/business/answer/3038177",
    note: "Official rules for business names, categories, addresses, and hours on Google Business Profile.",
  },
  googlePostsPolicy: {
    label: "Google Business Profile Posts Content Policy",
    url: "https://support.google.com/business/answer/7213077",
    note: "Rules for Google Posts, including restrictions on phone numbers in post text and prohibited content.",
  },
  googleReplyReviews: {
    label: "Google: Read and Reply to Reviews",
    url: "https://support.google.com/business/answer/3474050",
    note: "Official guidance on replying to customer reviews as the business owner.",
  },
  googleMissingReviews: {
    label: "Google: Missing or Delayed Reviews",
    url: "https://support.google.com/business/answer/10313341",
    note: "Why reviews can be removed by spam filters and how to request a review of the decision.",
  },
  gbpApi: {
    label: "Google Business Profile API Documentation",
    url: "https://developers.google.com/my-business",
    note: "Official OAuth 2.0, Local Posts, Reviews, and Performance API reference.",
  },
  gbpPerformanceApi: {
    label: "Google Business Profile Performance API",
    url: "https://developers.google.com/my-business/reference/performance/rest",
    note: "Endpoints for Search and Maps impressions, calls, direction requests, and search keywords.",
  },
  thinkWithGoogle: {
    label: "Think with Google",
    url: "https://www.thinkwithgoogle.com/",
    note: "Mobile and local search behavior research, including near me intent and same day store visits.",
  },
  whatsappCloudApi: {
    label: "Meta WhatsApp Business Platform Cloud API",
    url: "https://developers.facebook.com/docs/whatsapp/cloud-api",
    note: "Official framework for template based utility notifications and automated digests.",
  },
  schemaLocalBusiness: {
    label: "Schema.org LocalBusiness",
    url: "https://schema.org/LocalBusiness",
    note: "Structured data vocabulary for business type, address, hours, and services.",
  },
  rankved: {
    label: "RankVed Healthcare Martech Agency",
    url: "https://rankved.com/",
    note: "Parent agency of Local Panda GMB Manager, serving 110+ healthcare clients.",
  },
  rankvedSarthak: {
    label: "Sarthak Jain and the 3:3 Framework (RankVed)",
    url: "https://rankved.com/3-3-framework-sarthak-jain/",
    note: "Author profile and the 3:3 Framework for AI platforms, Google Maps, and symptom based search.",
  },
} satisfies Record<string, SourceRef>;

export type SourceKey = keyof typeof SOURCES;

export function pickSources(keys: SourceKey[]): SourceRef[] {
  return keys.map((k) => SOURCES[k]);
}

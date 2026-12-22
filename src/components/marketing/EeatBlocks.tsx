import { ExternalLink, Quote, ShieldCheck } from "lucide-react";
import type { SourceRef } from "@/lib/eeat-sources";

export const AUTHOR = {
  name: "Sarthak Jain",
  role: "Co-Founder, RankVed Healthcare Martech Agency",
  url: "https://rankved.com/3-3-framework-sarthak-jain/",
  agencyUrl: "https://rankved.com/",
  image: "/local-panda-icon.png",
  bio:
    "Sarthak Jain co-founded RankVed, a healthcare marketing agency that runs local search, Google Business Profile, and AI search programs for 110+ doctors, clinics, and hospitals. He created the 3:3 Framework, which plans patient visibility across three layers: AI assistants such as ChatGPT, Gemini, and Perplexity, the Google Maps local pack, and symptom based Google results. Local Panda GMB Manager is the internal tool his team built to run that work at scale.",
};

export function authorPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR.name,
    jobTitle: "Co-Founder",
    url: AUTHOR.url,
    worksFor: {
      "@type": "Organization",
      name: "RankVed Healthcare Martech Agency",
      url: AUTHOR.agencyUrl,
    },
    knowsAbout: [
      "Local SEO",
      "Google Business Profile",
      "Healthcare marketing",
      "AI search optimization",
    ],
  };
}

export function AuthorBox({
  label = "Written by",
  updated = "December 22, 2026",
  reviewNote,
}: {
  label?: string;
  updated?: string;
  reviewNote?: string;
}) {
  return (
    <aside className="lp-author-box" aria-label="About the author">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(authorPersonSchema()) }}
      />
      <div className="lp-author-avatar" aria-hidden="true">
        SJ
      </div>
      <div className="lp-author-body">
        <div className="lp-author-meta">
          <h5 className="lp-author-label" style={{ margin: 0 }}>{label}</h5>
          <span>Last updated {updated}</span>
        </div>
        <h4 style={{ margin: 0 }}>
          <a
            href={AUTHOR.url}
            target="_blank"
            rel="noopener author"
            className="lp-author-name"
          >
            {AUTHOR.name}
          </a>
        </h4>
        <div className="lp-author-role">
          Co-Founder,{" "}
          <a href={AUTHOR.agencyUrl} target="_blank" rel="noopener noreferrer">
            RankVed Healthcare Martech Agency
          </a>
        </div>
        <p className="lp-author-bio">{AUTHOR.bio}</p>
        {reviewNote && (
          <p className="lp-author-review">
            <ShieldCheck size={14} /> {reviewNote}
          </p>
        )}
        <a
          href={AUTHOR.url}
          target="_blank"
          rel="noopener noreferrer"
          className="lp-read-more"
          style={{ marginTop: 8 }}
        >
          Read Sarthak&apos;s profile and the 3:3 Framework <ExternalLink size={13} />
        </a>
      </div>
    </aside>
  );
}

export function ExpertQuote({
  quote,
  name = AUTHOR.name,
  title = AUTHOR.role,
  href = AUTHOR.url,
}: {
  quote: string;
  name?: string;
  title?: string;
  href?: string;
}) {
  return (
    <figure className="lp-quote">
      <Quote size={22} className="lp-quote-icon" aria-hidden="true" />
      <blockquote>{quote}</blockquote>
      <figcaption>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
        <span>{title}</span>
      </figcaption>
    </figure>
  );
}

export function SourceList({
  sources,
  title = "Sources and further reading",
}: {
  sources: SourceRef[];
  title?: string;
}) {
  return (
    <section className="lp-source-list" aria-label={title}>
      <h2>{title}</h2>
      <ol>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label} <ExternalLink size={12} />
            </a>
            <span>{s.note}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function KeyTakeaways({ title = "Key takeaways", points }: { title?: string; points: string[] }) {
  return (
    <div className="lp-takeaways">
      <h5 className="lp-takeaways-title" style={{ margin: "0 0 10px" }}>{title}</h5>
      <ul style={{ listStyle: "none", paddingLeft: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        {points.map((p, idx) => (
          <li key={p} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "#059669",
                color: "#ffffff",
                fontSize: 11,
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginTop: 2,
              }}
            >
              {idx + 1}
            </span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DataTable({
  caption,
  headers,
  rows,
  highlightCol,
}: {
  caption?: string;
  headers: string[];
  rows: string[][];
  highlightCol?: number;
}) {
  return (
    <div className="lp-table-wrap">
      <table className="lp-table">
        {caption && <caption className="lp-table-caption">{caption}</caption>}
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={h} className={i === highlightCol ? "lp-col-highlight" : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) => (
                <td
                  key={`${i}-${cell}`}
                  className={i === highlightCol ? "lp-col-highlight" : undefined}
                  style={i === 0 ? { fontWeight: 600, color: "#0f172a" } : undefined}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

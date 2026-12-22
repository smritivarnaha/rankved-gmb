import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-grid">
        {/* Brand Column */}
        <div>
          <div className="lp-footer-brand">
            <img
              src="/local-panda-icon.png"
              alt="Local Panda GMB Manager Icon"
              width={36}
              height={36}
              style={{ width: 36, height: 36, objectFit: "contain" }}
            />
            <div>
              <div className="lp-footer-brand-name">Local Panda</div>
              <div className="lp-footer-brand-sub">GMB Manager</div>
            </div>
          </div>
          <p className="lp-footer-desc">
            Automated AI software built for clinics, local businesses, and marketing agencies to publish geo-tagged Google Business Profile posts, reply to reviews safely, protect against spam removals, and prove local SEO ROI.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h3 className="lp-footer-heading">Product</h3>
          <ul className="lp-footer-links">
            <li><Link href="/features">All Features</Link></li>
            <li><Link href="/blog">Local SEO Blog</Link></li>
            <li><Link href="/guides">Step-by-Step Guides</Link></li>
            <li><Link href="/pricing">Pricing ($50, $70, $99)</Link></li>
            <li><Link href="/login">Sign In to Dashboard</Link></li>
          </ul>
        </div>

        {/* Comparisons */}
        <div>
          <h3 className="lp-footer-heading">Compare Tools</h3>
          <ul className="lp-footer-links">
            <li><Link href="/compare">All Tool Comparisons</Link></li>
            <li><Link href="/compare/local-panda-vs-grexa">Local Panda vs Grexa AI</Link></li>
            <li><Link href="/compare/local-panda-vs-brightlocal">Local Panda vs BrightLocal</Link></li>
            <li><Link href="/compare/local-panda-vs-birdeye">Local Panda vs Birdeye</Link></li>
          </ul>
        </div>

        {/* Company & Legal */}
        <div>
          <h3 className="lp-footer-heading">Company &amp; Legal</h3>
          <ul className="lp-footer-links">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact &amp; Plan Inquiry</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service">Terms of Service</Link></li>
            <li><Link href="/connect">Connect Google Profile</Link></li>
            <li><a href="/sitemap.xml">XML Sitemap</a></li>
          </ul>
        </div>
      </div>

      <div className="lp-footer-bottom">
        <div className="lp-footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Local Panda GMB Manager, a product of{" "}
            <a href="https://rankved.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#cbd5e1", textDecoration: "underline" }}>
              RankVed Healthcare Martech Agency
            </a>
            . Content by{" "}
            <a href="https://rankved.com/3-3-framework-sarthak-jain/" target="_blank" rel="noopener noreferrer" style={{ color: "#cbd5e1", textDecoration: "underline" }}>
              Sarthak Jain
            </a>
            .
          </p>
          <p>Built with official Google Business Profile API compliance.</p>
        </div>
      </div>
    </footer>
  );
}

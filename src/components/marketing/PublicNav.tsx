"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { usePlanInquiry } from "./PlanInquiryContext";

const COMPARE_LINKS = [
  { href: "/compare/local-panda-vs-grexa", label: "Local Panda vs Grexa AI", desc: "Agency control, review vault & flat pricing" },
  { href: "/compare/local-panda-vs-brightlocal", label: "Local Panda vs BrightLocal", desc: "Active AI publishing & auto-replies vs audit suites" },
  { href: "/compare/local-panda-vs-birdeye", label: "Local Panda vs Birdeye", desc: "Transparent $50 to $99 plans without enterprise lock-in" },
  { href: "/compare", label: "View All Comparisons", desc: "Full side-by-side matrix of GBP tools" },
];

export function PublicNav({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const { openInquiry } = usePlanInquiry();

  const navItems = [
    { href: "/features", label: "Features" },
    { href: "/blog", label: "Blog" },
    { href: "/guides", label: "Guides" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <header className="lp-nav">
      <div className="lp-nav-inner">
        {/* Clean Logo on Left Edge */}
        <Link href="/features" className="lp-brand" aria-label="Local Panda GMB Manager Home">
          <img
            src="/local-panda-logo.png"
            alt="Local Panda GMB Manager"
            width={175}
            height={48}
            className="lp-brand-logo"
          />
        </Link>

        {/* Full Website Menu Links */}
        <nav className="lp-nav-links" aria-label="Primary navigation">
          {navItems.slice(0, 3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`lp-nav-link ${isActive(item.href) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}

          {/* Compare Dropdown */}
          <div
            className="lp-dropdown-wrap"
            onMouseEnter={() => setCompareOpen(true)}
            onMouseLeave={() => setCompareOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCompareOpen((v) => !v)}
              className={`lp-nav-link ${isActive("/compare") ? "active" : ""}`}
            >
              Compare <ChevronDown size={14} />
            </button>
            {compareOpen && (
              <div className="lp-dropdown-menu">
                <div className="lp-dropdown-card">
                  {COMPARE_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setCompareOpen(false)}
                      className="lp-dropdown-item"
                    >
                      <div className="lp-dropdown-title">{link.label}</div>
                      <div className="lp-dropdown-desc">{link.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navItems.slice(3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`lp-nav-link ${isActive(item.href) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="lp-nav-actions">
          {pathname !== "/login" && (
            <Link href="/login" className="lp-nav-signin">
              Sign In
            </Link>
          )}
          <button
            type="button"
            onClick={() => openInquiry("Growth ($70/mo)")}
            className={`lp-btn lp-btn-sm ${compact ? "lp-btn-primary" : "lp-btn-dark"}`}
          >
            Get Started <ArrowRight size={14} />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lp-mobile-toggle"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div className={`lp-mobile-drawer ${mobileOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="lp-mobile-drawer-link"
          >
            {item.label}
          </Link>
        ))}

        <div className="lp-mobile-section-label">Compare Tools</div>
        {COMPARE_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="lp-mobile-drawer-link"
            style={{ fontWeight: 500, fontSize: 13.5 }}
          >
            {link.label}
          </Link>
        ))}

        <div className="lp-mobile-actions">
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="lp-btn lp-btn-sm lp-btn-outline lp-btn-full"
          >
            Sign In
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openInquiry("Growth ($70/mo)");
            }}
            className="lp-btn lp-btn-sm lp-btn-primary lp-btn-full"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}

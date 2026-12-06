"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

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

  const navItems = [
    { href: "/features", label: "Features" },
    { href: "/guides", label: "Guides" },
    { href: "/pricing", label: "Pricing" },
  ];

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <header
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-slate-200/80"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Full Horizontal Brand Logo */}
        <Link href="/features" className="flex items-center gap-2.5 shrink-0" aria-label="Local Panda GMB Manager Home">
          <img
            src="/local-panda-logo.png"
            alt="Local Panda GMB Manager Logo"
            width={162}
            height={45}
            className="h-9 w-auto object-contain"
          />
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/70">
            GMB Manager
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Compare Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCompareOpen(true)}
            onMouseLeave={() => setCompareOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCompareOpen((v) => !v)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
                isActive("/compare")
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              Compare <ChevronDown size={14} />
            </button>
            {compareOpen && (
              <div className="absolute left-0 top-full pt-1.5 w-80 z-50">
                <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-2 space-y-1">
                  {COMPARE_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setCompareOpen(false)}
                      className="block px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">{link.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{link.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          {pathname !== "/login" && (
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
            >
              Sign In
            </Link>
          )}
          {!compact && (
            <Link
              href="/pricing"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5"
            >
              Start Growing <ArrowRight size={14} />
            </Link>
          )}
          {compact && (
            <Link
              href="/features"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors inline-flex items-center gap-1.5"
            >
              Explore Features <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Compare Tools
            </div>
            {COMPARE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 flex gap-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800"
            >
              Sign In
            </Link>
            <Link
              href="/pricing"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold"
            >
              View Pricing
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/local-panda-icon.png"
              alt="Local Panda GMB Manager Icon"
              width={36}
              height={36}
              className="w-9 h-9 object-contain"
            />
            <div>
              <div className="text-base font-bold text-white leading-tight">Local Panda</div>
              <div className="text-[11px] font-semibold text-blue-400 uppercase tracking-wider">GMB Manager</div>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Automated AI software built for clinics, local businesses, and marketing agencies to publish geo-tagged Google Business Profile posts, reply to reviews safely, protect against spam removals, and prove local SEO ROI.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Product</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/features" className="hover:text-white transition-colors">All Features</Link></li>
            <li><Link href="/guides" className="hover:text-white transition-colors">Step-by-Step Guides</Link></li>
            <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing ($50, $70, $99)</Link></li>
            <li><Link href="/login" className="hover:text-white transition-colors">Sign In to Dashboard</Link></li>
          </ul>
        </div>

        {/* Comparisons */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Compare Tools</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/compare" className="hover:text-white transition-colors">All Tool Comparisons</Link></li>
            <li><Link href="/compare/local-panda-vs-grexa" className="hover:text-white transition-colors">Local Panda vs Grexa AI</Link></li>
            <li><Link href="/compare/local-panda-vs-brightlocal" className="hover:text-white transition-colors">Local Panda vs BrightLocal</Link></li>
            <li><Link href="/compare/local-panda-vs-birdeye" className="hover:text-white transition-colors">Local Panda vs Birdeye</Link></li>
          </ul>
        </div>

        {/* Legal & Support */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Legal &amp; Trust</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="/connect" className="hover:text-white transition-colors">Connect Google Profile</Link></li>
            <li>
              <a href="mailto:rankved.business@gmail.com" className="hover:text-white transition-colors">
                Contact Support
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Local Panda GMB Manager. All rights reserved.</p>
          <p>Built with official Google Business Profile API compliance.</p>
        </div>
      </div>
    </footer>
  );
}

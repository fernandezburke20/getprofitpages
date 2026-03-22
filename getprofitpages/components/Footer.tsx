import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-card border-t border-dark-border mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-black text-sm">G</span>
              </div>
              <span className="font-bold text-lg">
                <span className="text-white">GetProfit</span>
                <span className="text-accent">Pages</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Premium digital guides that actually deliver results. No fluff, no filler — just the roadmaps you need.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest">Navigate</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/', label: 'Home' },
                { href: '/products', label: 'Products' },
                { href: '/about', label: 'About' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 text-sm hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest">Why Us</h4>
            <ul className="space-y-2.5 text-white/50 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-accent">⚡</span> Instant digital delivery
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">🔒</span> Secure checkout via Gumroad
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✅</span> 100% digital — no shipping
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">💬</span> No-nonsense guides
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {currentYear} GetProfitPages. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built for dreamers who act.
          </p>
        </div>
      </div>
    </footer>
  )
}

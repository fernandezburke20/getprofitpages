import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/products'

const trustSignals = [
  {
    icon: '⚡',
    title: 'Instant Delivery',
    description: 'Get your guide the moment you pay. No waiting, no shipping.',
  },
  {
    icon: '🔒',
    title: 'Secure Checkout',
    description: 'All transactions handled by Gumroad — trusted by 100k+ creators.',
  },
  {
    icon: '💯',
    title: '100% Digital',
    description: 'Download once, access forever. Works on any device.',
  },
  {
    icon: '🛡️',
    title: '30-Day Guarantee',
    description: 'Not satisfied? Get a full refund. No questions asked.',
  },
]

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* ── Hero ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden noise-overlay">
        {/* Background gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(108,60,225,0.25) 0%, rgba(0,230,118,0.06) 60%, #0D0D0D 100%)',
          }}
        />
        {/* Decorative blobs */}
        <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-[10%] w-80 h-80 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-8 animate-fade-in">
            <span className="text-accent">●</span>
            Premium Digital Guides — Delivered Instantly
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6 animate-slide-up">
            Your Shortcut to{' '}
            <span className="gradient-text">Financial Freedom</span>
          </h1>

          {/* Subheadline */}
          <p className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up">
            Stop guessing. Start earning. Our premium digital guides give you the exact roadmaps successful online entrepreneurs use — step by step, no fluff.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link
              href="/products"
              className="btn-glow bg-accent text-dark font-black text-lg px-8 py-4 rounded-xl hover:shadow-glow-green transition-all duration-300 shadow-glow-green"
            >
              Shop All Guides →
            </Link>
            <Link
              href="/about"
              className="border border-white/20 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:border-primary/60 hover:bg-primary/10 transition-all duration-300"
            >
              Our Story
            </Link>
          </div>

          {/* Social proof micro-copy */}
          <p className="mt-8 text-white/30 text-sm animate-fade-in">
            ✨ Trusted by thousands of digital entrepreneurs worldwide
          </p>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            Our Products
          </p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            Guides That{' '}
            <span className="gradient-text-purple">Actually Work</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Every guide is built around real-world results — no theory, no filler. Just the stuff that moves the needle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-white/60 hover:text-accent font-medium transition-colors duration-200 text-sm"
          >
            View all products <span>→</span>
          </Link>
        </div>
      </section>

      {/* ── Trust Signals ── */}
      <section className="border-t border-dark-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Buy From Us?
            </h2>
            <p className="text-white/50">We've built this store around your peace of mind.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustSignals.map((signal) => (
              <div
                key={signal.title}
                className="bg-dark-card border border-dark-border rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {signal.icon}
                </div>
                <h3 className="text-white font-bold text-base mb-2">{signal.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{signal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA Banner ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div
          className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(108,60,225,0.4) 0%, rgba(0,230,118,0.1) 100%)',
            border: '1px solid rgba(108,60,225,0.3)',
          }}
        >
          <div className="absolute inset-0 bg-dark-card opacity-60 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Ready to Start Earning?
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-lg mx-auto">
              Pick your guide, download instantly, and start building the income you deserve.
            </p>
            <Link
              href="/products"
              className="btn-glow inline-block bg-accent text-dark font-black text-lg px-10 py-4 rounded-xl hover:shadow-glow-green transition-all duration-300"
            >
              Get Started — From $17 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

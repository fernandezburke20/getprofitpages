import Link from 'next/link'

export const metadata = {
  title: 'About — GetProfitPages',
  description: 'Learn the story behind GetProfitPages — why we built it and what we stand for.',
}

const values = [
  {
    icon: '🎯',
    title: 'No Fluff, Ever',
    description: 'Every page earns its place. We cut the filler so you can act faster.',
  },
  {
    icon: '⚡',
    title: 'Speed to Results',
    description: 'Instant downloads, quick reads, immediate action steps. Time is money.',
  },
  {
    icon: '🔓',
    title: 'Accessible Prices',
    description: 'High-impact knowledge shouldn\'t cost $997. Ours starts at $17.',
  },
  {
    icon: '🤝',
    title: 'Real Accountability',
    description: '30-day refund, always. We stand behind everything we publish.',
  },
]

const stats = [
  { number: '3', label: 'Premium Guides' },
  { number: '$17', label: 'Starting Price' },
  { number: '⚡', label: 'Instant Access' },
  { number: '30', label: 'Day Guarantee' },
]

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(108,60,225,0.18) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
            Our Story
          </p>
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-tight mb-6">
            Built for{' '}
            <span className="gradient-text">Doers</span>,<br />
            Not Dreamers
          </h1>
          <p className="text-white/60 text-xl leading-relaxed">
            GetProfitPages was born out of frustration — expensive courses full of fluff, free content that never went deep enough, and endless promises with no real roadmap.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-dark-card border border-dark-border rounded-3xl p-8 sm:p-12 space-y-6 text-white/65 text-lg leading-relaxed">
          <p>
            We started GetProfitPages with one idea: <strong className="text-white">what if the most valuable knowledge was also the most affordable?</strong> The online money-making space is full of gurus charging $997 for courses that take 40 hours to finish and bury the good stuff in hour 38.
          </p>
          <p>
            We flipped that model. Every guide we create is ruthlessly edited down to just what matters — the frameworks, the strategies, the step-by-step actions that actually move you forward. Nothing else.
          </p>
          <p>
            Whether you're trying to build your first income stream from scratch or you're already making money online and want to scale, there's a guide here for where you're at right now.
          </p>
          <p>
            No upsells. No fake urgency. No $997 "masterminds." Just <strong className="text-white">clear, actionable digital guides at prices that don't require a second mortgage</strong> — starting at $17.
          </p>
          <div className="border-l-4 border-accent pl-6 py-2">
            <p className="text-white italic text-xl font-medium">
              "Your shortcut to financial freedom — premium digital guides, delivered instantly."
            </p>
          </div>
          <p>
            That's the promise. We take it seriously.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-dark-card border border-dark-border rounded-2xl p-6 text-center group hover:border-primary/40 transition-all duration-300"
            >
              <div className="text-4xl font-black text-white mb-2 group-hover:text-accent transition-colors duration-300">
                {stat.number}
              </div>
              <div className="text-white/45 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
            What We Stand For
          </h2>
          <p className="text-white/50 text-base">The principles that shape every guide we publish.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-dark-card border border-dark-border rounded-2xl p-7 flex gap-5 items-start hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="text-3xl group-hover:scale-110 transition-transform duration-300 shrink-0">
                {value.icon}
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">{value.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div
          className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(108,60,225,0.35) 0%, rgba(0,230,118,0.08) 100%)',
            border: '1px solid rgba(108,60,225,0.25)',
          }}
        >
          <div className="absolute inset-0 bg-dark-card opacity-50 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Ready to Take the Shortcut?
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-lg mx-auto">
              Stop watching, start doing. Pick the guide that meets you where you are.
            </p>
            <Link
              href="/products"
              className="btn-glow inline-block bg-accent text-dark font-black text-lg px-10 py-4 rounded-xl hover:shadow-glow-green transition-all duration-300"
            >
              Browse All Guides →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

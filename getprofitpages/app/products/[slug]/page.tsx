import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, getAllSlugs, products } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) return {}
  return {
    title: `${product.title} — GetProfitPages`,
    description: product.description,
  }
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const related = products.filter((p) => p.slug !== params.slug).slice(0, 2)

  return (
    <div className="pt-16">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <nav className="flex items-center gap-2 text-sm text-white/40">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-white transition-colors">Products</Link>
          <span>/</span>
          <span className="text-white/70">{product.title}</span>
        </nav>
      </div>

      {/* Product Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Visual */}
          <div className="relative">
            <div
              className="rounded-3xl p-12 flex items-center justify-center min-h-[360px] relative overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #161616, #1e0e40)',
                border: '1px solid rgba(108,60,225,0.25)',
              }}
            >
              {/* Glow background */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(108,60,225,0.3) 0%, transparent 70%)' }} />

              {/* Emoji product icon */}
              <div className="relative z-10 text-center">
                <div className="text-9xl mb-6 float-animate inline-block">{product.emoji}</div>
                <div className="bg-dark-card/80 backdrop-blur-sm border border-dark-border rounded-xl px-6 py-3 inline-block">
                  <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Digital Guide</p>
                  <p className="text-white font-bold">{product.title}</p>
                </div>
              </div>

              {/* Badge */}
              {product.badge && (
                <span className="absolute top-4 right-4 bg-accent text-dark text-xs font-black px-3 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Mini trust row under visual */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { icon: '⚡', label: 'Instant Download' },
                { icon: '🔒', label: 'Secure Payment' },
                { icon: '🛡️', label: '30-Day Refund' },
              ].map((t) => (
                <div
                  key={t.label}
                  className="bg-dark-card border border-dark-border rounded-xl p-3 text-center"
                >
                  <div className="text-lg mb-1">{t.icon}</div>
                  <p className="text-white/50 text-xs">{t.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col gap-6">
            {/* Title + price */}
            <div>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight mb-4">
                {product.title}
              </h1>
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-5xl font-black text-white">${product.price}</span>
                <span className="text-white/40 text-sm">one-time · instant access</span>
              </div>
              <p className="text-white/65 text-lg leading-relaxed">
                {product.longDescription}
              </p>
            </div>

            {/* What's included */}
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                <span className="text-accent">✓</span> What's Included
              </h3>
              <ul className="space-y-2.5">
                {product.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                    <span className="mt-0.5 shrink-0">{item.split(' ')[0]}</span>
                    <span>{item.split(' ').slice(1).join(' ')}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who it's for */}
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                <span className="text-primary">🎯</span> Who This Is For
              </h3>
              <ul className="space-y-2">
                {product.forWho.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Buy CTA */}
            <div className="flex flex-col gap-3">
              <a
                href={product.buyLink || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow w-full bg-accent text-dark font-black text-xl py-5 rounded-2xl text-center hover:shadow-glow-green transition-all duration-300 shadow-glow-green"
              >
                Buy Now — ${product.price} →
              </a>
              <p className="text-white/35 text-xs text-center">
                {product.guarantee}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 mt-10">
          <div className="border-t border-dark-border pt-16">
            <h2 className="text-2xl font-black tracking-tight mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

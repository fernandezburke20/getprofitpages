import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/products'

export const metadata = {
  title: 'All Products — GetProfitPages',
  description: 'Browse our full collection of premium digital guides. Instant download, real results.',
}

export default function ProductsPage() {
  return (
    <div className="pt-16">
      {/* Page Header */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(108,60,225,0.2) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            Digital Library
          </p>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-5">
            All{' '}
            <span className="gradient-text">Products</span>
          </h1>
          <p className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed">
            Every guide is packed with actionable frameworks and real-world strategies. Download instantly and start today.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Filter bar (static for now) */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-white/40 text-sm">
            Showing <span className="text-white font-semibold">{products.length}</span> guides
          </p>
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-sm">Sort:</span>
            <span className="text-white text-sm font-medium border border-dark-border rounded-lg px-3 py-1.5 bg-dark-card">
              Best Sellers
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {/* Bottom trust strip */}
        <div className="mt-16 border border-dark-border rounded-2xl p-6 bg-dark-card flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚡</span>
            <span className="text-white/60 text-sm">Instant delivery to your inbox</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-dark-border" />
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔒</span>
            <span className="text-white/60 text-sm">Secure payment via Gumroad</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-dark-border" />
          <div className="flex items-center gap-3">
            <span className="text-2xl">🛡️</span>
            <span className="text-white/60 text-sm">30-day money-back guarantee</span>
          </div>
        </div>
      </section>
    </div>
  )
}

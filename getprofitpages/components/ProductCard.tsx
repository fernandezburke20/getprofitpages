import Link from 'next/link'

export interface Product {
  slug: string
  emoji: string
  title: string
  description: string
  price: number
  badge?: string
  buyLink?: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-dark-card border border-dark-border rounded-2xl p-6 flex flex-col gap-4 shadow-card hover:shadow-card-hover hover:border-primary/50 transition-all duration-400 hover:-translate-y-1 overflow-hidden">
      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-card opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-2xl" />

      {/* Badge */}
      {product.badge && (
        <span className="absolute top-4 right-4 bg-accent text-dark text-xs font-bold px-2.5 py-1 rounded-full z-10">
          {product.badge}
        </span>
      )}

      {/* Emoji icon */}
      <div className="relative z-10 w-14 h-14 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300 float-animate">
        {product.emoji}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-2 flex-1">
        <h3 className="text-white font-bold text-lg leading-tight group-hover:text-accent transition-colors duration-300">
          {product.title}
        </h3>
        <p className="text-white/60 text-sm leading-relaxed flex-1">
          {product.description}
        </p>
      </div>

      {/* Price + CTA */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-dark-border/60">
        <div className="flex flex-col">
          <span className="text-white/40 text-xs uppercase tracking-wider">One-time</span>
          <span className="text-white font-black text-2xl">${product.price}</span>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="text-white/60 hover:text-white text-sm font-medium px-3 py-2 rounded-lg border border-dark-border hover:border-white/30 transition-all duration-200"
          >
            Details
          </Link>
          <a
            href={product.buyLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow bg-accent text-dark font-bold text-sm px-4 py-2 rounded-lg hover:shadow-glow-green transition-all duration-300"
          >
            Buy Now
          </a>
        </div>
      </div>
    </div>
  )
}

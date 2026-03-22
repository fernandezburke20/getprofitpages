import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🗺️</div>
        <h1 className="text-5xl font-black mb-4">
          <span className="gradient-text">404</span>
        </h1>
        <p className="text-white font-bold text-2xl mb-3">Page Not Found</p>
        <p className="text-white/50 text-lg mb-8 max-w-md mx-auto">
          Looks like this page took a wrong turn. Let's get you back on the path to profit.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="btn-glow bg-accent text-dark font-black px-8 py-3 rounded-xl hover:shadow-glow-green transition-all duration-300"
          >
            Go Home →
          </Link>
          <Link
            href="/products"
            className="border border-dark-border text-white font-semibold px-8 py-3 rounded-xl hover:border-primary/60 hover:bg-primary/10 transition-all duration-300"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}

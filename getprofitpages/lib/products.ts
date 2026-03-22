import { Product } from '@/components/ProductCard'

export interface ProductDetail extends Product {
  longDescription: string
  includes: string[]
  forWho: string[]
  guarantee: string
  buyLink: string
}

export const products: ProductDetail[] = [
  {
    slug: 'forex-trading-fortunes',
    emoji: '📈',
    title: 'Forex Trading Fortunes',
    description: 'Build the mindset and strategy to trade forex like a pro — step-by-step, no experience needed.',
    price: 27,
    badge: 'Best Seller',
    longDescription: 'Forex Trading Fortunes is the complete guide to understanding the forex market and developing the winning mindset that separates profitable traders from the rest. Whether you are brand new or struggling to be consistent, this guide walks you through realistic expectations, proven trading psychology, risk management fundamentals, and how to read the market — so you can finally trade with confidence.',
    includes: [
      '📘 Comprehensive Forex Trading Fortunes PDF guide',
      '🧠 Trading mindset and psychology framework',
      '📊 How to read forex charts and market structure',
      '⚖️ Risk management rules every trader needs',
      '🎯 Realistic goal-setting for new traders',
      '💡 Common mistakes to avoid from day one',
    ],
    forWho: [
      'Complete beginners curious about forex',
      'Struggling traders who need a mindset reset',
      'Anyone who wants to understand the markets',
      'Side-hustlers exploring trading as an income stream',
    ],
    guarantee: '30-day no-questions-asked refund. If you are not happy, you get your money back.',
    buyLink: 'https://fernandezburke.gumroad.com/l/yzwfll',
  },
  {
    slug: 'tiktok-shop-masterclass',
    emoji: '🛍️',
    title: 'TikTok Shop Masterclass',
    description: 'The complete blueprint for launching, growing, and profiting from TikTok Shop — done-for-you strategy inside.',
    price: 37,
    badge: 'Hot 🔥',
    longDescription: 'TikTok Shop is the biggest ecommerce opportunity right now — and most people are sleeping on it. The TikTok Shop Masterclass gives you a done-for-you roadmap to launch your shop, find winning products, create content that converts, and build a real income stream on one of the fastest-growing platforms in the world. This is not theory — it is a step-by-step system you can start using today.',
    includes: [
      '📘 Full TikTok Shop Masterclass PDF guide',
      '🛒 Product research and winning product framework',
      '🎬 Content creation strategy for maximum reach',
      '🔗 Affiliate and commission setup walkthrough',
      '📦 Order fulfillment and logistics overview',
      '📈 Scaling strategies to grow your shop fast',
      '✅ Launch checklist to go live with confidence',
    ],
    forWho: [
      'Anyone who wants to sell on TikTok Shop',
      'Content creators ready to monetize their audience',
      'Ecommerce beginners looking for a proven system',
      'Entrepreneurs wanting a new income stream',
    ],
    guarantee: '30-day no-questions-asked refund. If you are not happy, you get your money back.',
    buyLink: 'https://fernandezburke.gumroad.com/l/hjkjvg',
  },
]

export function getProductBySlug(slug: string): ProductDetail | undefined {
  return products.find((p) => p.slug === slug)
}

export function getAllSlugs(): string[] {
  return products.map((p) => p.slug)
}

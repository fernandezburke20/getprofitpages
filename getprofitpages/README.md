# GetProfitPages

> **Your shortcut to financial freedom — premium digital guides, delivered instantly.**

A Next.js 14 static ecommerce site for a digital product store. Dark theme, purple/green palette, fully responsive.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Install & Run

```bash
# Navigate to the project folder
cd getprofitpages

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Build for Production

```bash
# Build static export
npm run build
```

The static site will be exported to the `out/` folder. Deploy this folder anywhere:
- **Vercel** (recommended — just connect your repo)
- **Netlify** (drag & drop the `out/` folder)
- **GitHub Pages**
- Any static hosting

---

## 📁 Project Structure

```
getprofitpages/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles + Tailwind
│   ├── not-found.tsx           # 404 page
│   ├── about/
│   │   └── page.tsx            # About page
│   └── products/
│       ├── page.tsx            # Products listing
│       └── [slug]/
│           └── page.tsx        # Individual product page
├── components/
│   ├── Navbar.tsx              # Top navigation (responsive)
│   ├── Footer.tsx              # Site footer
│   └── ProductCard.tsx         # Reusable product card
├── lib/
│   └── products.ts             # Product data & types
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

---

## 🛍️ Adding / Editing Products

All products live in `lib/products.ts`. To add a new product:

```ts
{
  slug: 'my-product-slug',         // URL: /products/my-product-slug
  emoji: '💰',                     // Icon shown on card
  title: 'My Product Name',
  description: 'Short one-liner for product cards.',
  price: 47,
  badge: 'New',                    // Optional badge (or omit)
  longDescription: 'Full description for the product page...',
  includes: [
    '📘 PDF guide',
    '📊 Spreadsheet template',
  ],
  forWho: [
    'Beginners starting out',
    'Anyone wanting to earn online',
  ],
  guarantee: '30-day refund, no questions asked.',
}
```

---

## 💳 Connecting Gumroad Buy Buttons

Currently all buy buttons have `href="#"` as placeholders.

To connect real Gumroad products:

1. Log into [gumroad.com](https://gumroad.com) and create your product
2. Copy your product URL (e.g. `https://yourname.gumroad.com/l/product-id`)
3. In `lib/products.ts`, add a `gumroadUrl` field to each product
4. In `components/ProductCard.tsx` and `app/products/[slug]/page.tsx`, replace `href="#"` with `href={product.gumroadUrl}`

Or use Gumroad's embed overlay by adding their JS snippet to `app/layout.tsx`:
```html
<script src="https://gumroad.com/js/gumroad.js"></script>
```
Then change buy buttons to:
```html
<a href="YOUR_GUMROAD_URL" class="gumroad-button">Buy Now</a>
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary (purple) | `#6C3CE1` |
| Accent (green) | `#00E676` |
| Background | `#0D0D0D` |
| Card bg | `#161616` |
| Border | `#2a2a2a` |

Colors are defined in `tailwind.config.js` and usable as `bg-primary`, `text-accent`, etc.

---

## 🌐 Deployment (Vercel — Recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Next.js — just click Deploy
4. Done ✅

> **Note:** If you want dynamic features later (cart, auth, etc.), remove `output: 'export'` from `next.config.js` and deploy with a serverless setup.

---

## 🧩 Tech Stack

- **Next.js 14** — App Router, static export
- **Tailwind CSS** — Utility-first styling
- **TypeScript** — Type-safe throughout
- **Google Fonts** — Inter (via CDN)

---

*Built with GetProfitPages. Go get that bag. 💰*

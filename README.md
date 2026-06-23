# Helpers — Academic Research & Writing Support

A production-ready, conversion-focused marketing website for **Helpers**, an academic support consultancy. Built with the latest **Next.js 16 (App Router)**, **React 19**, **JavaScript**, and **Tailwind CSS v4** — fully responsive, Vercel-ready, and audited with **0 known vulnerabilities**.

The centrepiece is a live **instant quote calculator** in the hero that updates in real time and pre-fills the contact form.

---

## ✨ Features

- **Instant Quote Calculator** — live estimates with assignment type, academic level, deadline, word count, referencing style and **GBP / USD / NGN** currency switching.
- **9 pages**: Home, Services, How It Works, About, Pricing, Contact, Blog (+ 3 articles), and 3 legal pages.
- **Lead capture** — detailed contact form that pre-fills from the calculator, with a WhatsApp fallback.
- **Reusable components** — Navbar, Footer, Hero, Quote Calculator, Service Cards, FAQ Accordion, Testimonials, Pricing Cards, Contact Form, CTA sections, and more.
- **SEO** — per-page metadata, Open Graph + Twitter tags, dynamic OG image, sitemap, robots, JSON-LD structured data.
- **Polished UX** — scroll-reveal animations, sticky navbar, floating WhatsApp button, accessible focus states, reduced-motion support.
- **Everything important lives in editable config files** (see below).

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js 20.9+** (required by Next.js 16; Node 22 LTS recommended)
- npm (ships with Node)

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open **http://localhost:3000** in your browser. The page hot-reloads as you edit.

### 4. Production build (optional, to test locally)
```bash
npm run build
npm run start
```

---

## ☁️ Deploy to Vercel

This project is Vercel-ready with zero configuration.

**Option A — Vercel Dashboard (easiest)**
1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — just click **Deploy**. No environment variables are required.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel          # follow the prompts to deploy a preview
vercel --prod   # deploy to production
```

After deploying, set your real domain in `config/site.js` (`url`) so SEO tags and the sitemap use the correct address.

---

## 🛠️ How to Edit (no deep coding needed)

Almost everything you'll want to change lives in the **`config/`** folder.

### Brand name
`config/site.js` → `site.name`. It updates the logo, page titles, footer and metadata everywhere.

### WhatsApp number
`config/site.js`:
```js
whatsappNumber: '447000000000',   // international format, digits only (no +, spaces or dashes)
whatsappDisplay: '+44 7000 000000', // the pretty version shown to users
```

### Email address
`config/site.js` → `email`.

### Pricing logic
`config/pricing.js` — fully commented. **All base prices are set in Naira (₦)** and
converted live to whatever currency the visitor picks. Edit:

- `pricingNGN` — every base price, in Naira. This is the main thing you'll change.
- `NAIRA_PER_USD` / `NAIRA_PER_GBP` — the exchange rates (e.g. ₦1,600 ≈ $1, ₦2,000 ≈ £1).
- `calculatorDefaults` — what the calculator shows on first load.

How a price is decided:
- **Deadline band** — "short" = 7 days or less; "long" = 14 or 30 days (a custom date is measured from today).
- **Academic level does NOT change the price** (it's collected for the quote only).
- **Word count** only matters for Assignment (> 3,000 words) and Proofreading (> 5,000 words).

Current model (Naira base):

| Type | 14 / 30 days | ≤ 7 days |
|---|---|---|
| Essay · Coursework · Report · Case Study · Literature/Article Review · Presentation | ₦100,000 | ₦150,000 |
| Assignment ≤ 3,000 words | ₦100,000 | ₦150,000 |
| Assignment > 3,000 words | ₦150,000 | ₦200,000 |
| Research Proposal | ₦100,000 (flat) | ₦100,000 |
| Dissertation | ₦400,000 | ₦500,000 |
| Dissertation Chapter (dissertation ÷ 5) | ₦80,000 | ₦100,000 |
| Proofreading ≤ 5,000 words | ₦50,000 | ₦50,000 |
| Proofreading > 5,000 words | ₦100,000 | ₦100,000 |
| Editing | ₦100,000 (flat) | ₦100,000 |

> Note: Literature Review, Article Review and Presentation were not given explicit prices, so they
> default to the Essay band (₦100k / ₦150k). Change them in `basePriceNGN()` if you want different fees.

### Services
`config/services.js` — add/edit/remove service entries. Each has a `title`, `short`/`long` descriptions, `points[]`, and an `icon` (icon names live in `components/Icons.js`).

### Testimonials
`config/testimonials.js` — edit the `testimonials` array and the `reviewStats`.

### FAQ content
`config/faq.js` — edit the `faqs` array (`q` / `a`).

### Blog articles
`config/blog.js` — edit the `articles` array. Content is built from simple blocks: `h2`, `h3`, `p`, `ul`, `ol`, `quote`, `callout`.

### Other content
`config/content.js` — stats, subject areas, "why choose us", process steps and trust badges.

---

## 🔌 Wiring up the contact form (lead capture)

The contact form currently confirms submission on the client and offers a WhatsApp hand-off (no backend needed to launch). To capture leads to your inbox or CRM, edit `components/ContactForm.js` → `handleSubmit`. Easy options:

- **Formspree / Getform / Web3Forms** — `POST` the form data to their endpoint.
- **Next.js Route Handler** — create `app/api/contact/route.js` and send an email (e.g. via Resend or Nodemailer).

A `// Wire a real endpoint here` comment marks the exact spot.

---

## 📁 Folder Structure

```
Helpers/
├── app/
│   ├── layout.js                 # Root layout: fonts, metadata, navbar/footer, JSON-LD
│   ├── page.js                   # Homepage
│   ├── globals.css               # Tailwind v4 entry (@import + @config) + design system
│   ├── fonts/                    # Self-hosted Inter + Fraunces (.woff2)
│   ├── icon.svg                  # Favicon
│   ├── opengraph-image.js        # Dynamic social share image
│   ├── manifest.js / robots.js / sitemap.js
│   ├── not-found.js              # 404 page
│   ├── services/page.js
│   ├── how-it-works/page.js
│   ├── about/page.js
│   ├── pricing/page.js
│   ├── contact/page.js
│   ├── blog/page.js
│   ├── blog/[slug]/page.js       # Individual article
│   ├── privacy-policy/page.js
│   ├── terms-of-service/page.js
│   └── academic-integrity-policy/page.js
├── components/                   # Reusable React components
│   ├── Navbar.js  Footer.js  Hero.js  QuoteCalculator.js
│   ├── ServiceCards.js  FAQAccordion.js  Testimonials.js
│   ├── PricingCards.js  ContactForm.js  CTASection.js
│   ├── Icons.js  Logo.js  Reveal.js  PageHeader.js  ...
├── config/                       # ← EDIT YOUR BUSINESS DETAILS HERE
│   ├── site.js                   # Brand, contacts, navigation
│   ├── pricing.js                # Quote calculator logic
│   ├── services.js  testimonials.js  faq.js  blog.js  content.js  seo.js
├── tailwind.config.js
├── next.config.mjs
├── postcss.config.mjs
├── jsconfig.json
└── package.json
```

---

## 🧩 Tech Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | JavaScript (no TypeScript) |
| Styling | Tailwind CSS v4 |
| UI | React 19 components |
| Fonts | Inter + Fraunces — self-hosted via `next/font/local` (`app/fonts/`) |
| Deployment | Vercel-ready |
| Security | `npm audit` → 0 vulnerabilities |

---

## ⚖️ Positioning note

Helpers is presented as an **academic support consultancy** — providing guidance, coaching, proofreading, editing, referencing and research support. The site's copy and the **Academic Integrity Policy** make clear that we support learning and do not provide work to be submitted as a student's own. Please keep this positioning when editing content.

---

© Helpers. Built to launch.

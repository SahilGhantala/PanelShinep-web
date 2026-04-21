# PanelShine — Static SEO Landing Page (Frontend Only)

## Original Problem Statement
Build a **static** SEO-optimized, WhatsApp-conversion-focused landing page for **PanelShine** — Indian solar panel cleaning brush brand. Targets: (1) Google ranking, (2) WhatsApp orders, (3) fast loading. NO backend, NO payment gateway.

## User Choices (confirmed)
- Dynamic pricing discount when "Water Flow System" is unchecked: **₹300 off** all sizes
- Cleaning Liquid price: **₹499 (sale) / ₹799 (actual)**
- Call Now number = WhatsApp number: **+91 6352000409**
- Company location (for SEO/schema): **Surat, Gujarat, India**

## Architecture
- **Frontend only**: React (CRA + Tailwind + Shadcn), deployed via preview URL
- **No backend** (backend still exists in pod but is unused; App.js makes no API calls)
- **Single-page app** — all sections on `/`
- SEO: Meta title/description, OG/Twitter tags, JSON-LD (Organization, Product, FAQPage)
- Fonts: Space Grotesk (display) + Manrope (body) — premium Dyson-style
- Palette: Yellow `#FFC107` + Black + White

## Key Features Implemented (2026-04-21)
- Sticky top offer bar (animated marquee): Save ₹1000 · Free Replacement · All India Shipping · Offer Ending Soon
- Sticky nav with Product / Before-After / Size Guide / FAQ / Call / Order
- Hero: H1 "Best Solar Panel Cleaning Brush in India", H2, trust badges, Buy + WhatsApp CTAs, in-action brush image
- Problem section (dark): "Why Solar Panels Lose Efficiency in India" with 3 stats (30% / ₹20k+ / 15d)
- Solution section: "How to Clean Solar Panels at Home in India" — no ladder, DIY, one-time investment
- **Product 1 (Brush)** with:
  - 3 size variants: 8ft (₹1,999), 12ft popular (₹2,199), 16ft (₹2,499)
  - Live price update on size change
  - **Water Flow System checkbox** — unchecking drops price by ₹300 instantly
  - WhatsApp CTA with dynamic pre-filled message including size & water-flow state
- **Product 2 (Cleaning Liquid)** — ₹499/₹799, eco-friendly, premium bottle mockup
- Before/After comparison section with real product images
- Size Guide section with 3 cards (most popular = 12ft)
- Benefits section (dark) with 4 benefit cards
- How It Works (3 steps)
- Testimonials (Rajesh Mumbai, Priya Delhi, Arjun Bangalore)
- Policy: Free Replacement with unboxing video condition (COD & 7-day returns removed)
- FAQ accordion (6 Q&As) with FAQ schema
- Final CTA (yellow) + Footer
- **Floating WhatsApp button** (pulse animation, sticky bottom-right)
- 12+ WhatsApp CTAs across the page, all with context-aware pre-filled messages
- All images use user-uploaded product photos
- Mobile-first responsive design
- Intersection Observer reveal animations for perceived performance
- `data-testid` attributes on all interactive elements

## SEO
- Meta title, description, keywords (solar panel cleaning brush India, etc.)
- Canonical URL, robots index/follow
- OG + Twitter card meta
- JSON-LD: Organization (Surat), Product (AggregateOffer ₹1999-₹2499, rating 4.8), FAQPage
- Semantic H1/H2/H3 hierarchy, alt text on all images (keyword-rich)

## WhatsApp Conversion
- Number: `+91 6352000409` → `wa.me/916352000409`
- Base message: "Hi, I want to order PanelShine solar cleaning brush"
- Dynamic messages include selected size + water flow state + price

## Prioritized Backlog
- P1: AI-generated Indian rooftop hero photography (current uses real product photos)
- P1: Video demo embed (unboxing / cleaning demo)
- P2: Google Analytics + GTM + Meta Pixel for conversion tracking
- P2: Multi-language (Hindi) toggle for regional SEO
- P2: Blog / knowledge base pages ("How to clean solar panels", etc.) for SEO long-tail
- P3: Bundled combo offer (Brush + Liquid) savings calculator
- P3: Zip-code delivery checker / EMI widget

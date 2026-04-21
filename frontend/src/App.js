import { useEffect, useMemo, useState } from "react";
import "@/App.css";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Phone,
  MessageCircle,
  Check,
  Shield,
  Zap,
  Droplets,
  Star,
  ArrowRight,
  Sun,
  Wind,
  IndianRupee,
  Sparkles,
  ShieldCheck,
  Truck,
  PlayCircle,
  ChevronRight,
} from "lucide-react";

/* ----------------------------- Constants ----------------------------- */
const WA_NUMBER = "916352000409"; // +91 6352000409
const WA_BASE_MSG = "Hi, I want to order PanelShine solar cleaning brush";
const PHONE_TEL = "+916352000409";
const PHONE_DISPLAY = "+91 63520 00409";

const BRUSH_IMG_1 =
  "https://customer-assets.emergentagent.com/job_37e035fb-d510-4e9a-9d2d-ba5ce294bd51/artifacts/u1w02wae_brush%201.png";
const BRUSH_IMG_2 =
  "https://customer-assets.emergentagent.com/job_37e035fb-d510-4e9a-9d2d-ba5ce294bd51/artifacts/abzj96nt_brush%202.jpg";
const BRUSH_IMG_3 =
  "https://customer-assets.emergentagent.com/job_37e035fb-d510-4e9a-9d2d-ba5ce294bd51/artifacts/eqw4sl2m_brush%203.jpg";
const BEFORE_IMG =
  "https://customer-assets.emergentagent.com/job_37e035fb-d510-4e9a-9d2d-ba5ce294bd51/artifacts/ibyyap9z_before%20image.jpg";
const AFTER_IMG =
  "https://customer-assets.emergentagent.com/job_37e035fb-d510-4e9a-9d2d-ba5ce294bd51/artifacts/gb9ha0mi_after%20image.png";

const SIZES = [
  { id: "8ft", label: "8 ft", actual: 2999, sale: 1999, blurb: "Small rooftops · 1–2 kW" },
  { id: "12ft", label: "12 ft", actual: 3299, sale: 2199, blurb: "Medium homes · 3–5 kW", popular: true },
  { id: "16ft", label: "16 ft", actual: 3699, sale: 2499, blurb: "Large systems · 6–10 kW+" },
];

const WATER_DISCOUNT = 300;

/* ----------------------------- Helpers ----------------------------- */
const buildWA = (msg) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg || WA_BASE_MSG)}`;

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

/* ----------------------------- Small Components ----------------------------- */
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.52 3.48A11.78 11.78 0 0 0 12.06 0C5.5 0 .14 5.33.14 11.88a11.7 11.7 0 0 0 1.6 5.93L0 24l6.35-1.67a11.85 11.85 0 0 0 5.7 1.45h.01c6.56 0 11.91-5.33 11.91-11.88a11.78 11.78 0 0 0-3.45-8.42ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.82 9.82 0 0 1-1.52-5.28c0-5.45 4.45-9.88 9.92-9.88a9.86 9.86 0 0 1 9.92 9.89c0 5.45-4.45 9.92-9.92 9.92Zm5.44-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.37.45-.55.15-.19.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.66-1.59-.9-2.18-.24-.57-.48-.5-.66-.51l-.56-.01a1.08 1.08 0 0 0-.78.36c-.27.3-1.02.99-1.02 2.43s1.05 2.82 1.2 3.02c.15.2 2.06 3.14 5 4.4.7.3 1.24.47 1.67.61.7.22 1.33.19 1.83.12.56-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.34Z"/>
  </svg>
);

const WABtn = ({ msg, label = "Order on WhatsApp", size = "md", className = "", testId }) => (
  <a
    href={buildWA(msg)}
    target="_blank"
    rel="noopener noreferrer"
    className={`btn-whatsapp ${size === "lg" ? "text-base px-8 py-4" : ""} ${className}`}
    data-testid={testId}
  >
    <WhatsAppIcon className="w-5 h-5" /> {label}
  </a>
);

const Eyebrow = ({ children }) => <span className="eyebrow">{children}</span>;

const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

/* ----------------------------- Sections ----------------------------- */
const OfferBar = () => (
  <div className="bg-black text-white text-sm overflow-hidden" data-testid="offer-bar">
    <div className="marquee-track py-2.5 font-medium">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="inline-flex items-center">
          <span className="inline-flex items-center gap-2"><Sparkles className="w-4 h-4 text-[color:var(--ps-yellow)]" /> Limited Time Offer — Save up to ₹1000</span>
          <span className="inline-flex items-center gap-2"><Zap className="w-4 h-4 text-[color:var(--ps-yellow)]" /> Free Replacement Guarantee</span>
          <span className="inline-flex items-center gap-2"><Truck className="w-4 h-4 text-[color:var(--ps-yellow)]" /> All India Shipping</span>
          <span className="inline-flex items-center gap-2"><Sun className="w-4 h-4 text-[color:var(--ps-yellow)]" /> Offer Ending Soon</span>
        </div>
      ))}
    </div>
  </div>
);

const Nav = () => (
  <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-black/5" data-testid="navbar">
    <div className="ps-container flex items-center justify-between py-4">
      <a href="#top" className="flex items-center gap-2" data-testid="logo-link">
        <div className="w-9 h-9 rounded-xl bg-black flex items-center justify-center">
          <Sun className="w-5 h-5 text-[color:var(--ps-yellow)]" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight">PanelShine</span>
      </a>
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#product" className="hover:text-black/70" data-testid="nav-product">Product</a>
        <a href="#compare" className="hover:text-black/70" data-testid="nav-compare">Before/After</a>
        <a href="#sizes" className="hover:text-black/70" data-testid="nav-sizes">Size Guide</a>
        <a href="#faq" className="hover:text-black/70" data-testid="nav-faq">FAQ</a>
      </nav>
      <div className="flex items-center gap-2">
        <a href={`tel:${PHONE_TEL}`} className="hidden sm:inline-flex btn-outline-dark !py-2 !px-4 text-xs" data-testid="nav-call-btn">
          <Phone className="w-4 h-4" /> Call
        </a>
        <WABtn label="Order" className="!py-2 !px-4 text-xs" testId="nav-wa-btn" />
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section id="top" className="relative overflow-hidden hero-grid" data-testid="hero-section">
    <div className="ps-container pt-10 md:pt-16 pb-14 md:pb-20 grid md:grid-cols-12 gap-10 items-center">
      <div className="md:col-span-7 relative z-10 reveal">
        <div className="inline-flex items-center gap-2 bg-[color:var(--ps-yellow)]/20 border border-[color:var(--ps-yellow)]/60 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide">
          <span className="pulse-dot" />
          Made for Indian rooftops · Trusted by 5000+ homes
        </div>

        <h1 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight">
          Best <span className="hl-underline">Solar Panel</span> Cleaning Brush<br />
          in India.
        </h1>

        <h2 className="mt-4 text-lg md:text-xl font-semibold text-black/70">
          Dirty Solar Panels = Power Loss.
        </h2>

        <p className="mt-3 text-base text-black/60 max-w-xl">
          Increase solar efficiency by up to <span className="font-bold text-black">30%</span> with PanelShine — the telescopic, water-fed cleaning kit engineered for Indian dust, pollution and bird droppings.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#product" className="btn-primary" data-testid="hero-buy-btn">
            Buy Now <ArrowRight className="w-4 h-4" />
          </a>
          <WABtn label="WhatsApp Order" testId="hero-wa-btn" />
        </div>

        <div className="mt-8 grid grid-cols-3 max-w-lg gap-4">
          {[
            { icon: <Sun className="w-4 h-4" />, text: "Made for Indian Conditions" },
            { icon: <ShieldCheck className="w-4 h-4" />, text: "Easy DIY Cleaning" },
            { icon: <IndianRupee className="w-4 h-4" />, text: "Save Electricity Bills" },
          ].map((b, i) => (
            <div key={i} className="flex items-start gap-2 text-xs font-semibold" data-testid={`trust-badge-${i}`}>
              <span className="mt-0.5 w-6 h-6 rounded-full bg-black text-[color:var(--ps-yellow)] flex items-center justify-center flex-shrink-0">
                {b.icon}
              </span>
              <span className="leading-snug">{b.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="md:col-span-5 relative reveal">
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-[color:var(--ps-gray-100)]">
          <img
            src={AFTER_IMG}
            alt="PanelShine water-fed telescopic solar panel cleaning brush cleaning Indian rooftop panels"
            className="w-full h-full object-cover"
            loading="eager"
            data-testid="hero-image"
          />
          <div className="absolute top-4 left-4 bg-black text-white rounded-full px-3 py-1.5 text-xs font-bold tracking-wide">
            ★ 4.8 (1247 reviews)
          </div>
          <div className="absolute bottom-4 right-4 bg-white rounded-2xl px-4 py-3 shadow-xl">
            <div className="text-[10px] tracking-widest font-semibold text-black/60 uppercase">From</div>
            <div className="font-display text-2xl font-bold leading-none">₹1,999</div>
            <div className="text-[10px] text-black/50 line-through">₹2,999</div>
          </div>
        </div>

        <div className="absolute -bottom-5 -left-5 hidden md:flex items-center gap-3 bg-white border border-black/10 rounded-2xl px-4 py-3 shadow-xl">
          <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center">
            <Zap className="w-5 h-5 text-[color:var(--ps-yellow)]" />
          </div>
          <div>
            <div className="text-xs text-black/60">Efficiency boost</div>
            <div className="font-display font-bold text-lg leading-none">+30%</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Problem = () => (
  <section className="bg-[color:var(--ps-black)] text-white py-20 md:py-28 relative grain" data-testid="problem-section">
    <div className="ps-container grid md:grid-cols-12 gap-10 items-center">
      <div className="md:col-span-5 reveal">
        <span className="eyebrow !text-white/80" style={{ color: "rgba(255,255,255,0.8)" }}>
          The Problem
        </span>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
          Why Solar Panels Lose Efficiency in India
        </h2>
        <p className="mt-4 text-white/70 max-w-md">
          Indian rooftops face extreme dust, pollution and bird droppings. Most homeowners lose thousands in electricity savings — without even knowing it.
        </p>
      </div>
      <div className="md:col-span-7 grid sm:grid-cols-3 gap-4 reveal">
        {[
          { n: "30%", l: "Efficiency loss from dust", icon: <Wind className="w-5 h-5" /> },
          { n: "₹20k+", l: "Lost savings per year", icon: <IndianRupee className="w-5 h-5" /> },
          { n: "15d", l: "Panels get dirty in", icon: <Sun className="w-5 h-5" /> },
        ].map((s, i) => (
          <div key={i} className="border border-white/10 rounded-2xl p-6 hover:border-[color:var(--ps-yellow)] transition-colors" data-testid={`problem-stat-${i}`}>
            <div className="w-10 h-10 rounded-xl bg-[color:var(--ps-yellow)] text-black flex items-center justify-center">
              {s.icon}
            </div>
            <div className="font-display stat-value text-5xl mt-5">{s.n}</div>
            <div className="text-white/60 text-sm mt-1">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Solution = () => (
  <section className="py-20 md:py-28" data-testid="solution-section">
    <div className="ps-container grid md:grid-cols-2 gap-12 items-center">
      <div className="reveal order-2 md:order-1">
        <img
          src={BRUSH_IMG_3}
          alt="Telescopic solar panel cleaning brush with water-fed system against Indian sky"
          className="rounded-3xl w-full aspect-[4/5] object-cover"
          loading="lazy"
          data-testid="solution-image"
        />
      </div>
      <div className="reveal order-1 md:order-2">
        <Eyebrow>The Solution</Eyebrow>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
          How to Clean Solar Panels<br /> at Home in India
        </h2>
        <p className="mt-4 text-black/60 text-base max-w-md">
          PanelShine gives you a safe, professional-grade cleaning system — without climbing a ladder or hiring a service.
        </p>

        <ul className="mt-8 space-y-4">
          {[
            { t: "No ladder required", d: "Telescopic reach up to 16ft cleans from the ground safely." },
            { t: "Easy DIY solution", d: "Soft nylon bristles + water-fed system. Attach, extend, clean." },
            { t: "One-time investment", d: "Pays for itself in the first month with restored solar output." },
          ].map((i, k) => (
            <li key={k} className="flex gap-4" data-testid={`solution-point-${k}`}>
              <span className="w-10 h-10 flex-shrink-0 rounded-full bg-[color:var(--ps-yellow)] text-black flex items-center justify-center font-bold">
                <Check className="w-5 h-5" strokeWidth={3} />
              </span>
              <div>
                <div className="font-display font-bold text-lg">{i.t}</div>
                <div className="text-black/60 text-sm">{i.d}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const ProductMain = () => {
  const [sizeId, setSizeId] = useState("12ft");
  const [withWater, setWithWater] = useState(true);
  const size = useMemo(() => SIZES.find((s) => s.id === sizeId), [sizeId]);
  const sale = size.sale - (withWater ? 0 : WATER_DISCOUNT);
  const actual = size.actual - (withWater ? 0 : WATER_DISCOUNT);
  const save = actual - sale;

  const msg = `Hi, I want to order PanelShine solar cleaning brush — ${size.label}${withWater ? " with Water Flow System" : " without Water Flow"}. Price: ${inr(sale)}`;

  return (
    <section id="product" className="py-20 md:py-28 bg-[color:var(--ps-gray-50)]" data-testid="product-main-section">
      <div className="ps-container">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <div className="grid grid-cols-5 gap-3">
              <div className="col-span-5 aspect-square rounded-3xl overflow-hidden bg-white border border-black/5">
                <img src={BRUSH_IMG_1} alt="PanelShine cleaning brush in action on solar panels" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="col-span-2 aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-black/5">
                <img src={BRUSH_IMG_2} alt="Ultra-soft nylon bristle close-up 18 inch" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="col-span-3 aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-black/5">
                <img src={BRUSH_IMG_3} alt="Telescopic pole and water-fed system" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>

          <div className="reveal md:sticky md:top-24">
            <Eyebrow>Product 01 · Best Seller</Eyebrow>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3 leading-tight">
              PanelShine Telescopic Solar Cleaning Brush
            </h2>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-0.5 text-[color:var(--ps-yellow-dark)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-black/60">4.8 · 1247 verified reviews</span>
            </div>

            <div className="mt-6 flex items-end gap-3">
              <div className="font-display text-5xl font-bold leading-none" data-testid="product-price-sale">
                {inr(sale)}
              </div>
              <div className="text-black/40 line-through text-lg" data-testid="product-price-actual">{inr(actual)}</div>
              <div className="bg-black text-white text-xs font-bold px-2.5 py-1 rounded-full">
                Save {inr(save)}
              </div>
            </div>
            <div className="text-xs text-black/50 mt-1">Inclusive of all taxes · Free All-India shipping</div>

            {/* Size selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-bold tracking-wide uppercase">Choose Size</div>
                <a href="#sizes" className="text-xs underline underline-offset-4 font-semibold">Size guide</a>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSizeId(s.id)}
                    className={`size-pill text-left ${sizeId === s.id ? "active" : ""}`}
                    data-testid={`size-option-${s.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-display font-bold text-lg leading-none">{s.label}</div>
                      {s.popular && (
                        <span className="text-[9px] font-bold bg-[color:var(--ps-yellow)] text-black px-1.5 py-0.5 rounded-full">POPULAR</span>
                      )}
                    </div>
                    <div className={`text-[11px] mt-1.5 ${sizeId === s.id ? "text-white/70" : "text-black/50"}`}>
                      {s.blurb}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Water flow checkbox */}
            <label className="mt-6 flex items-start gap-3 border-2 border-black rounded-2xl p-4 cursor-pointer hover:bg-black/[0.03] transition" data-testid="water-flow-toggle">
              <Checkbox
                checked={withWater}
                onCheckedChange={(v) => setWithWater(Boolean(v))}
                className="mt-0.5 border-2 border-black data-[state=checked]:bg-[color:var(--ps-yellow)] data-[state=checked]:text-black data-[state=checked]:border-black"
                data-testid="water-flow-checkbox"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4" />
                  <span className="font-display font-bold">With Water Flow System</span>
                  <span className="text-[10px] font-bold bg-[color:var(--ps-yellow)] text-black px-1.5 py-0.5 rounded-full">RECOMMENDED</span>
                </div>
                <div className="text-xs text-black/60 mt-1">
                  Integrated water pipe + valve for bird droppings & stubborn grime. Uncheck to save {inr(WATER_DISCOUNT)}.
                </div>
              </div>
            </label>

            {/* CTAs */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <WABtn msg={msg} label="Buy Now on WhatsApp" size="lg" testId="product-wa-buy" />
              <a href={`tel:${PHONE_TEL}`} className="btn-outline-dark" data-testid="product-call-btn">
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-[11px] font-semibold">
              <div className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Free Replacement</div>
              <div className="flex items-center gap-1.5"><Truck className="w-4 h-4" /> All India Shipping</div>
              <div className="flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> Premium Build</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductLiquid = () => (
  <section className="py-20 md:py-28 bg-white" data-testid="product-liquid-section">
    <div className="ps-container grid md:grid-cols-2 gap-12 items-center">
      <div className="reveal order-2 md:order-1">
        <Eyebrow>Product 02 · Pair With Brush</Eyebrow>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3 leading-tight">
          PanelShine Eco-Friendly Cleaning Liquid
        </h2>
        <p className="mt-3 text-black/60 max-w-md">
          A concentrated formula that dissolves oil, dust and bird droppings without harming the anti-reflective coating of your panels.
        </p>
        <ul className="mt-6 space-y-3 text-sm">
          {[
            "100% Eco-friendly & biodegradable",
            "Removes oil, dust & bird droppings",
            "Boosts panel efficiency instantly",
            "Safe for all solar panel types",
          ].map((t, i) => (
            <li key={i} className="flex items-center gap-3" data-testid={`liquid-feature-${i}`}>
              <span className="w-5 h-5 rounded-full bg-[color:var(--ps-yellow)] flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3" strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-end gap-3">
          <div className="font-display text-4xl font-bold leading-none">₹499</div>
          <div className="text-black/40 line-through">₹799</div>
          <div className="bg-black text-white text-xs font-bold px-2.5 py-1 rounded-full">Save ₹300</div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <WABtn
            msg="Hi, I want to order PanelShine Eco-Friendly Cleaning Liquid (₹499)"
            label="Order Liquid on WhatsApp"
            testId="liquid-wa-btn"
          />
          <a href="#product" className="btn-outline-dark" data-testid="liquid-combo-btn">
            Get Combo Offer <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="reveal order-1 md:order-2">
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-black to-black/80 p-8 flex items-center justify-center">
          <div className="absolute inset-0 opacity-30 grain" />
          <div className="relative z-10 w-48 md:w-60 aspect-[2/5] rounded-[2rem] bg-gradient-to-b from-[color:var(--ps-yellow)] via-[#FFD54F] to-[#FFA000] shadow-2xl flex flex-col items-center justify-end p-4">
            <div className="w-10 h-10 rounded-full bg-black absolute -top-5 left-1/2 -translate-x-1/2" />
            <div className="w-20 h-3 rounded-full bg-black/80 absolute -top-2 left-1/2 -translate-x-1/2" />
            <div className="bg-black rounded-xl w-full p-3 text-center text-white">
              <div className="font-display font-bold text-sm">PanelShine</div>
              <div className="text-[9px] tracking-widest uppercase opacity-70">Solar Clean</div>
              <div className="mt-2 text-[10px] border-t border-white/20 pt-2">500 ml · Eco Formula</div>
            </div>
          </div>
          <div className="absolute top-6 left-6 text-white/90 text-xs tracking-widest uppercase">New</div>
          <div className="absolute bottom-6 right-6 text-white/70 text-xs font-mono">500ml</div>
        </div>
      </div>
    </div>
  </section>
);

const Compare = () => (
  <section id="compare" className="py-20 md:py-28 bg-[color:var(--ps-gray-50)]" data-testid="compare-section">
    <div className="ps-container">
      <div className="max-w-2xl reveal">
        <Eyebrow>The Difference</Eyebrow>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
          Before PanelShine<br /> vs After PanelShine
        </h2>
        <p className="mt-4 text-black/60">
          The same rooftop, the same panels. Just a 10-minute clean.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="ba-wrap reveal" data-testid="compare-before">
          <img src={BEFORE_IMG} alt="Dirty solar panel with bird droppings and dust — 30% power loss" className="w-full aspect-[4/3] object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/25" />
          <span className="ba-label bg-red-600 text-white left-4">BEFORE</span>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="font-display font-bold text-3xl leading-none">20–30%</div>
            <div className="text-sm mt-1 opacity-90">Power Loss · Every single day</div>
          </div>
        </div>
        <div className="ba-wrap reveal" data-testid="compare-after">
          <img src={AFTER_IMG} alt="Clean solar panel after PanelShine — 100% performance" className="w-full aspect-[4/3] object-cover" loading="lazy" />
          <span className="ba-label bg-[color:var(--ps-yellow)] text-black right-4">AFTER</span>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="font-display font-bold text-3xl leading-none">100%</div>
            <div className="text-sm mt-1 opacity-90">Performance restored · Max output</div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3 reveal">
        <WABtn label="Order Now & Save 30% Power" testId="compare-wa-btn" />
        <a href="#product" className="btn-dark" data-testid="compare-buy-btn">Shop Brush <ArrowRight className="w-4 h-4" /></a>
      </div>
    </div>
  </section>
);

const SizeGuide = () => (
  <section id="sizes" className="py-20 md:py-28" data-testid="size-guide-section">
    <div className="ps-container">
      <div className="max-w-3xl reveal">
        <Eyebrow>Size Guide</Eyebrow>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
          Which Solar Cleaning Brush Size is Best?
        </h2>
        <p className="mt-4 text-black/60">
          Pick the right length based on your rooftop size and solar capacity (kW).
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-5">
        {SIZES.map((s, i) => (
          <div
            key={s.id}
            className={`ps-card p-7 relative reveal ${s.popular ? "border-2 border-black" : ""}`}
            data-testid={`size-card-${s.id}`}
          >
            {s.popular && (
              <span className="absolute -top-3 left-6 bg-[color:var(--ps-yellow)] text-black text-xs font-bold px-3 py-1 rounded-full">
                ⭐ MOST POPULAR
              </span>
            )}
            <div className="num-outline">0{i + 1}</div>
            <div className="mt-5 font-display text-3xl font-bold">{s.label} Brush</div>
            <div className="text-black/60 text-sm mt-1">{s.blurb}</div>
            <div className="mt-6 flex items-end gap-2">
              <div className="font-display text-2xl font-bold">{inr(s.sale)}</div>
              <div className="text-black/40 line-through text-sm">{inr(s.actual)}</div>
            </div>
            <WABtn
              msg={`Hi, I want to order PanelShine ${s.label} Solar Cleaning Brush (${inr(s.sale)})`}
              label={`Order ${s.label}`}
              className="mt-5 w-full"
              testId={`size-wa-${s.id}`}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Benefits = () => {
  const items = [
    { n: "01", t: "Instant output boost", d: "Recover up to 30% lost solar output after one cleaning session.", icon: <Zap className="w-5 h-5" /> },
    { n: "02", t: "₹10,000–₹20,000 saved/yr", d: "Stop throwing away money on lost kWh. The kit pays for itself.", icon: <IndianRupee className="w-5 h-5" /> },
    { n: "03", t: "No ladder required", d: "Clean safely from the ground with the telescopic pole.", icon: <Shield className="w-5 h-5" /> },
    { n: "04", t: "Panel-safe soft bristles", d: "Ultra-soft nylon bristles won't scratch the anti-reflective coating.", icon: <Sparkles className="w-5 h-5" /> },
  ];
  return (
    <section className="py-20 md:py-28 bg-[color:var(--ps-black)] text-white" data-testid="benefits-section">
      <div className="ps-container">
        <div className="max-w-2xl reveal">
          <span className="eyebrow" style={{ color: "rgba(255,255,255,0.75)" }}>Benefits</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
            Benefits of Solar<br /> Panel Cleaning
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-4 gap-5">
          {items.map((i, k) => (
            <div key={k} className="border border-white/10 rounded-2xl p-6 hover:border-[color:var(--ps-yellow)] hover:bg-white/5 transition-colors reveal" data-testid={`benefit-${k}`}>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[color:var(--ps-yellow)] text-black flex items-center justify-center">
                  {i.icon}
                </div>
                <span className="text-white/40 text-xs font-mono">{i.n}</span>
              </div>
              <div className="font-display font-bold text-xl mt-5">{i.t}</div>
              <div className="text-white/60 text-sm mt-2">{i.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { t: "Attach water pipe", d: "Connect any standard garden hose to the built-in quick valve. Optional for dry cleaning.", icon: <Droplets className="w-5 h-5" /> },
    { t: "Extend the brush", d: "Telescopic aluminium pole extends up to 16 ft. Lock at any length.", icon: <ArrowRight className="w-5 h-5" /> },
    { t: "Clean panels", d: "Glide the soft nylon brush across panels. Dust, droppings and grime lift off instantly.", icon: <Sparkles className="w-5 h-5" /> },
  ];
  return (
    <section className="py-20 md:py-28" data-testid="how-it-works-section">
      <div className="ps-container">
        <div className="max-w-2xl reveal">
          <Eyebrow>How it Works</Eyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
            How to Use Solar Panel Cleaning Brush
          </h2>
          <p className="mt-4 text-black/60">Three steps. Ten minutes. Full efficiency restored.</p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-8 relative">
          {steps.map((s, i) => (
            <div key={i} className="relative reveal" data-testid={`step-${i + 1}`}>
              <div className="num-outline">0{i + 1}</div>
              <div className="mt-4 w-12 h-12 rounded-full bg-[color:var(--ps-yellow)] flex items-center justify-center">
                {s.icon}
              </div>
              <div className="font-display font-bold text-2xl mt-4">{s.t}</div>
              <div className="text-black/60 text-sm mt-2 max-w-xs">{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const list = [
    { name: "Rajesh Kumar", city: "Mumbai", text: "My 5kW system was giving 18 units a day after monsoon dust. After using PanelShine, it's back to 26 units. ROI in 2 months.", size: "12ft Brush" },
    { name: "Priya Sharma", city: "Delhi", text: "Pollution in Delhi is brutal. This brush is a lifesaver — I clean every 2 weeks and my bill dropped ₹1800/month.", size: "12ft Brush" },
    { name: "Arjun Patel", city: "Bangalore", text: "Solid build quality. The water-fed system really helps with bird droppings. Wish I had bought this a year ago.", size: "16ft Brush" },
  ];
  return (
    <section className="py-20 md:py-28 bg-[color:var(--ps-gray-50)]" data-testid="testimonials-section">
      <div className="ps-container">
        <div className="flex flex-wrap items-end justify-between gap-6 reveal">
          <div className="max-w-xl">
            <Eyebrow>Customer Stories</Eyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
              Trusted by Indian homes across the country
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <div className="flex items-center gap-0.5 text-[color:var(--ps-yellow-dark)]">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            4.8 / 5 · 1247 reviews
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {list.map((t, i) => (
            <div key={i} className="ps-card p-7 reveal" data-testid={`testimonial-${i}`}>
              <div className="flex items-center gap-0.5 text-[color:var(--ps-yellow-dark)]">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-black/80">"{t.text}"</p>
              <div className="mt-6 pt-5 border-t border-black/10 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold">{t.name}</div>
                  <div className="text-xs text-black/50">{t.city}, India</div>
                </div>
                <div className="text-[10px] uppercase tracking-widest font-bold bg-black text-white px-2 py-1 rounded-full">
                  {t.size}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Policy = () => (
  <section className="py-20 md:py-28" data-testid="policy-section">
    <div className="ps-container grid md:grid-cols-2 gap-12 items-center">
      <div className="reveal">
        <Eyebrow>Our Policy</Eyebrow>
        <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
          Free Replacement Guarantee
        </h2>
        <p className="mt-4 text-black/60 max-w-md">
          We stand behind the build quality of every PanelShine kit that leaves our warehouse.
        </p>

        <div className="mt-8 border-2 border-black rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 flex-shrink-0" />
            <div>
              <div className="font-display font-bold text-lg">Free replacement on defects</div>
              <div className="text-sm text-black/60 mt-1">If your product arrives defective, we replace it at no cost.</div>
            </div>
          </div>
          <div className="mt-5 pt-5 border-t border-black/10 flex items-start gap-3 bg-[color:var(--ps-yellow)]/20 -m-6 mt-5 p-6 rounded-b-xl">
            <Sparkles className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <span className="font-bold">Condition:</span> Customer must record a clear, unedited unboxing video at the time of delivery to claim a free replacement.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 reveal">
        {[
          { t: "Free Replacement", d: "Defect claims", icon: <ShieldCheck className="w-5 h-5" /> },
          { t: "All-India Shipping", d: "Dispatched in 24h", icon: <Truck className="w-5 h-5" /> },
          { t: "Premium Build", d: "Aluminium + nylon", icon: <Sparkles className="w-5 h-5" /> },
          { t: "WhatsApp Support", d: "7 days a week", icon: <MessageCircle className="w-5 h-5" /> },
        ].map((b, i) => (
          <div key={i} className="ps-card p-6" data-testid={`policy-badge-${i}`}>
            <div className="w-10 h-10 rounded-xl bg-black text-[color:var(--ps-yellow)] flex items-center justify-center">
              {b.icon}
            </div>
            <div className="font-display font-bold mt-4">{b.t}</div>
            <div className="text-xs text-black/60 mt-1">{b.d}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const faqs = [
    { q: "How often should I clean solar panels?", a: "In Indian conditions with dust, pollution and birds, clean your panels every 15–30 days for peak output. Monsoon and dust-storm seasons may require weekly cleaning." },
    { q: "Can I clean panels without water?", a: "Yes — PanelShine works dry for light dust. For bird droppings, oil and stubborn grime, use it with water and our eco-friendly PanelShine cleaning liquid for best results." },
    { q: "Is it safe for solar panels?", a: "Absolutely. Our ultra-soft nylon bristles are engineered not to scratch or damage the anti-reflective coating on solar panels." },
    { q: "Does it really increase efficiency?", a: "Yes. Independent studies and customer data show regular cleaning restores 20–30% efficiency lost to dust and grime — saving thousands each year." },
    { q: "Which size should I order?", a: "8 ft for small rooftops (1–2 kW), 12 ft for typical Indian homes (3–5 kW — our bestseller), 16 ft for large commercial or industrial systems (6–10 kW+)." },
    { q: "Do you ship across India?", a: "Yes, we ship pan-India with free shipping. Most orders are dispatched within 24 hours." },
  ];
  return (
    <section id="faq" className="py-20 md:py-28 bg-[color:var(--ps-gray-50)]" data-testid="faq-section">
      <div className="ps-container grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5 reveal">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-black/60 max-w-sm">Still unsure? Message us on WhatsApp — we reply in minutes.</p>
          <WABtn label="Ask on WhatsApp" className="mt-6" testId="faq-wa-btn" />
        </div>
        <div className="md:col-span-7 reveal">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="faq-item border border-black/10 rounded-2xl px-5 bg-white" data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="font-display font-bold text-left hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-black/70 pb-5 text-[15px] leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="py-20 md:py-28 relative overflow-hidden bg-[color:var(--ps-yellow)]" data-testid="final-cta-section">
    <div className="absolute inset-0 grain" />
    <div className="ps-container relative">
      <div className="max-w-3xl reveal">
        <Eyebrow>Order Today</Eyebrow>
        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mt-4 leading-[1] tracking-tight">
          Order Solar Cleaning<br /> Brush in India Today
        </h2>
        <p className="mt-5 text-black/70 text-lg max-w-xl">
          Join 5,000+ Indian homes powering their rooftops at 100% efficiency with PanelShine. Same-day dispatch, WhatsApp support, free replacement.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <WABtn label="WhatsApp Now" size="lg" testId="final-wa-btn" />
          <a href={`tel:${PHONE_TEL}`} className="btn-dark" data-testid="final-call-btn">
            <Phone className="w-4 h-4" /> Call Now · {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black text-white py-14" data-testid="footer">
    <div className="ps-container grid md:grid-cols-4 gap-8">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-[color:var(--ps-yellow)] flex items-center justify-center">
            <Sun className="w-5 h-5 text-black" />
          </div>
          <span className="font-display font-bold text-xl">PanelShine</span>
        </div>
        <p className="mt-4 text-white/60 text-sm max-w-sm">
          India's trusted solar panel cleaning brand. Engineered for rooftops in Indian conditions — dust, pollution, droppings, sunshine.
        </p>
        <div className="mt-5 text-sm text-white/60">
          <div>Surat, Gujarat, India</div>
          <a href={`tel:${PHONE_TEL}`} className="hover:text-white">{PHONE_DISPLAY}</a>
        </div>
      </div>
      <div>
        <div className="font-display font-bold mb-4">Shop</div>
        <ul className="space-y-2 text-sm text-white/60">
          <li><a href="#product" className="hover:text-white">Cleaning Brush</a></li>
          <li><a href="#product" className="hover:text-white">Cleaning Liquid</a></li>
          <li><a href="#sizes" className="hover:text-white">Size Guide</a></li>
        </ul>
      </div>
      <div>
        <div className="font-display font-bold mb-4">Support</div>
        <ul className="space-y-2 text-sm text-white/60">
          <li><a href="#faq" className="hover:text-white">FAQ</a></li>
          <li><a href={buildWA()} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp</a></li>
          <li><a href={`tel:${PHONE_TEL}`} className="hover:text-white">Call</a></li>
        </ul>
      </div>
    </div>
    <div className="ps-container mt-10 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-4 text-xs text-white/40">
      <div>© {new Date().getFullYear()} PanelShine. All rights reserved.</div>
      <div>Made in India · For Indian Rooftops</div>
    </div>
  </footer>
);

const FloatingWA = () => (
  <a
    href={buildWA()}
    target="_blank"
    rel="noopener noreferrer"
    className="wa-float fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
    aria-label="Order on WhatsApp"
    data-testid="floating-wa-btn"
  >
    <WhatsAppIcon className="w-7 h-7" />
  </a>
);

/* ----------------------------- App ----------------------------- */
function App() {
  useReveal();
  return (
    <div className="App" data-testid="app-root">
      <OfferBar />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <ProductMain />
        <ProductLiquid />
        <Compare />
        <SizeGuide />
        <Benefits />
        <HowItWorks />
        <Testimonials />
        <Policy />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}

export default App;

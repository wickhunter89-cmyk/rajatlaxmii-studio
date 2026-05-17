import Background3D from "@/components/Background3D";
import Footer from "@/components/Footer";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  Clock,
  Droplets,
  Heart,
  Layers,
  Shield,
  Sparkles,
  Star,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const lookbookCards = [
  {
    id: 1,
    title: "Classic Bridal",
    img: "/assets/portfolio/photo1.png",
    desc: "Timeless elegance — a flawless silk-finish base, sculpted contour, and classic smokey kohl that celebrates every traditional bride.",
    tags: ["Airbrush Foundation", "Kohl Liner", "Classic Red Lip"],
    style: "Traditional Maharashtrian",
  },
  {
    id: 2,
    title: "South Indian Bridal",
    img: "/assets/portfolio/photo2.png",
    desc: "Kanjivaram silk and jasmine-bun styling meet bold Kohl eyes and rich gold-toned contour — celebrating heritage in every detail.",
    tags: ["Kanjivaram Tones", "Nath Contouring", "Dramatic Kohl"],
    style: "South Indian Tradition",
  },
  {
    id: 3,
    title: "Bollywood Glam",
    img: "/assets/portfolio/photo3.png",
    desc: "Red-carpet worthy drama — cut-glass glitter placement, ultra-defined liner, and hand-placed rhinestones for star-quality luminosity.",
    tags: ["Glitter Placement", "HD Contour", "Bold Lashes"],
    style: "Celebrity-Inspired",
  },
  {
    id: 4,
    title: "Natural Dewy",
    img: "/assets/portfolio/photo4.png",
    desc: "Skin-first radiance — feather-light serum foundation, blurred pores, dewy highlight, and a soft blushed lip for effortless beauty.",
    tags: ["Glass Skin", "Serum Foundation", "Peach Blush"],
    style: "Modern Minimalist",
  },
  {
    id: 5,
    title: "Heavy Lehenga Look",
    img: "/assets/portfolio/photo5.png",
    desc: "A richly embellished lehenga demands makeup to match — deep jewel-toned eyes, velvet lip, and hand-placed stone accents on the temples.",
    tags: ["Velvet Lip", "Temple Art", "Rich Eye Drama"],
    style: "Couture Bridal",
  },
  {
    id: 6,
    title: "Minimal Modern",
    img: "/assets/portfolio/photo6.png",
    desc: "For the bride who chooses understated luxury — clean skin, editorial brows, floating liner, and a barely-there champagne lip.",
    tags: ["Editorial Brows", "Floating Liner", "Champagne Lip"],
    style: "Contemporary Chic",
  },
];

const transformations = [
  {
    id: 1,
    title: "The Royal Shringaar",
    desc: "Complete Maharashtrian bridal transformation. 4.5-hour session with airbrush foundation, traditional chooda styling and full shringaar.",
    img: "/assets/portfolio/photo7.png",
    accentBefore: "#E8DCC8",
    accentAfter: "#C4956A",
    duration: "4.5 hours",
    style: "Maharashtrian Bridal",
  },
  {
    id: 2,
    title: "Bollywood Bride",
    desc: "Celebrity-level reception look with dramatic cut-crease, bold lashes and diamond-sharp liner. Worn at a Mumbai celebrity reception.",
    img: "/assets/portfolio/photo8.png",
    accentBefore: "#EDE3D0",
    accentAfter: "#8B7355",
    duration: "3 hours",
    style: "Celebrity Reception",
  },
  {
    id: 3,
    title: "South Silk Bride",
    desc: "Traditional South Indian makeover with rich Kanjivaram colour theory, maang tikka framing and signature jasmine-bun styling.",
    img: "/assets/portfolio/photo9.png",
    accentBefore: "#F5F1E8",
    accentAfter: "#5C3D2E",
    duration: "5 hours",
    style: "South Indian Bridal",
  },
];

const tipCards = [
  {
    icon: Droplets,
    title: "Pre-Bridal Care",
    body: "Begin a 30-day skin ritual — nightly hyaluronic acid serum, SPF50 daily, and professional facials at 4 weeks and 1 week out. Hydrated skin holds makeup 3× longer.",
  },
  {
    icon: Clock,
    title: "Day-of Timeline",
    body: "Start 4–5 hours before the ceremony. Airbrush base takes 45 mins. Allow 1 hour for eyes, 30 mins for lips & final set, 30 mins for draping and photography touch-up.",
  },
  {
    icon: Layers,
    title: "Products Used",
    body: "Only MAC, Charlotte Tilbury, Kryolan, and Inglot professional-grade products. Fragrance-free setting sprays, hypo-allergenic liners, and 24-hour-lock foundations.",
  },
  {
    icon: Shield,
    title: "Long-Lasting Tips",
    body: "Primer is non-negotiable. Bake under-eye concealer 5 minutes. Use lip liner as base. Reapply setting spray after photos. Our looks routinely last 14–18 hours.",
  },
];

const stats = [
  { value: 500, suffix: "+", label: "Happy Brides" },
  { value: 50, suffix: "+", label: "Celebrity Clients" },
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "%", label: "Premium Products" },
];

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({
  target,
  suffix,
}: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const increment = target / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// ─── Bridal 3D Floating Shapes ────────────────────────────────────────────────

const diamondPositions = [
  { id: "dp-1", top: "12%", left: "5%", size: 48, delay: 0, dur: 7 },
  { id: "dp-2", top: "20%", right: "6%", size: 36, delay: 1.2, dur: 9 },
  { id: "dp-3", top: "60%", left: "3%", size: 28, delay: 2.4, dur: 8 },
  { id: "dp-4", top: "70%", right: "4%", size: 44, delay: 0.8, dur: 11 },
  { id: "dp-5", top: "40%", left: "92%", size: 22, delay: 3, dur: 6 },
  { id: "dp-6", top: "85%", left: "18%", size: 32, delay: 1.8, dur: 10 },
];

function BridalShapes() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 1 }}
    >
      {diamondPositions.map((d) => (
        <div
          key={d.id}
          className="animate-float-3d"
          style={{
            position: "absolute",
            width: d.size,
            height: d.size,
            top: (d as Record<string, unknown>).top as string | undefined,
            left: (d as Record<string, unknown>).left as string | undefined,
            right: (d as Record<string, unknown>).right as string | undefined,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.dur}s`,
          }}
        >
          <svg
            viewBox="0 0 40 40"
            width={d.size}
            height={d.size}
            style={{ opacity: 0.55 }}
          >
            <title>Decorative diamond shape</title>
            <defs>
              <linearGradient id={`dg-${d.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D4AF8F" />
                <stop offset="100%" stopColor="#8B7355" />
              </linearGradient>
              <linearGradient id={`dfill-${d.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D4AF8F" />
                <stop offset="100%" stopColor="#C4956A" />
              </linearGradient>
            </defs>
            <polygon
              points="20,2 38,14 38,26 20,38 2,26 2,14"
              fill="none"
              stroke={`url(#dg-${d.id})`}
              strokeWidth="1.5"
            />
            <polygon
              points="20,8 32,16 32,24 20,32 8,24 8,16"
              fill={`url(#dfill-${d.id})`}
              opacity="0.3"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ─── 3D Tilt Card ─────────────────────────────────────────────────────────────

function TiltCard({
  children,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) scale(1.03)`;
  }

  function handleMouseLeave() {
    if (!ref.current) return;
    ref.current.style.transform =
      "perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)";
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        transition: "transform 0.3s ease",
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TransformationsPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <div
      className="relative min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #F5F1E8 0%, #EDE3D0 50%, #F5F1E8 100%)",
      }}
    >
      <Background3D />

      {/* ── HERO ── */}
      <section className="relative z-10 pt-36 pb-20 px-6 text-center overflow-hidden">
        <BridalShapes />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card glow-soft mb-8 text-xs tracking-widest uppercase font-body"
            style={{ color: "#5C3D2E" }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#C4956A" }} />
            Signature Bridal Collection
          </motion.span>

          <h1
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#3E2723",
            }}
          >
            Bridal{" "}
            <span className="text-gradient-gold italic animate-shimmer-glow">
              Transformations
            </span>
          </h1>

          <p
            className="text-lg sm:text-xl font-body max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(92,61,46,0.72)" }}
          >
            Every bride carries a universe of stories within her. Rajatlaxmii
            translates that universe into makeup that is timeless, precise, and
            unforgettable.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {["Classic", "South Indian", "Bollywood", "Minimal"].map(
              (tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="inline-flex items-center px-3 py-1.5 rounded-full glass-card text-xs font-body tracking-wide"
                  style={{
                    color: "#8B7355",
                    border: "1px solid rgba(212,175,143,0.4)",
                  }}
                >
                  <Star
                    className="w-2.5 h-2.5 mr-1.5"
                    style={{ color: "#C4956A" }}
                  />
                  {tag}
                </motion.span>
              ),
            )}
          </div>
        </motion.div>
      </section>

      {/* ── SIGNATURE LOOKS GRID ── */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2
            className="font-heading text-4xl sm:text-5xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#3E2723",
            }}
          >
            Signature{" "}
            <span className="text-gradient-gold italic">Bridal Looks</span>
          </h2>
          <p
            className="font-body text-base max-w-xl mx-auto"
            style={{ color: "rgba(92,61,46,0.65)" }}
          >
            Six distinct bridal aesthetics — each crafted to honour heritage
            while celebrating the modern bride.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {lookbookCards.map((card, i) => (
            <motion.div
              key={card.id}
              data-ocid={`transformations.lookbook.item.${i + 1}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <TiltCard
                className="group relative rounded-3xl overflow-hidden glass-card"
                style={{
                  border: "1px solid rgba(212,175,143,0.35)",
                  minHeight: 460,
                }}
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden"
                  style={{ height: 260 }}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/assets/generated/hero-bridal-new.dim_600x750.png";
                    }}
                  />
                  <div
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-body tracking-wide"
                    style={{
                      background: "rgba(245,241,232,0.85)",
                      backdropFilter: "blur(8px)",
                      color: "#5C3D2E",
                      border: "1px solid rgba(212,175,143,0.4)",
                    }}
                  >
                    {card.style}
                  </div>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 40%, rgba(196,149,106,0.35) 100%)",
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-3">
                  <h3
                    className="font-heading text-xl font-bold"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: "#3E2723",
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "rgba(92,61,46,0.70)" }}
                  >
                    {card.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-1">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full font-body"
                        style={{
                          background: "rgba(212,175,143,0.18)",
                          backdropFilter: "blur(6px)",
                          border: "1px solid rgba(212,175,143,0.3)",
                          color: "#8B7355",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <button
                      type="button"
                      data-ocid={`transformations.view_look.${i + 1}`}
                      onClick={() =>
                        setActiveCard(activeCard === card.id ? null : card.id)
                      }
                      className="text-xs px-5 py-2 rounded-full btn-premium font-body tracking-wide"
                    >
                      View Look
                    </button>
                    <Heart className="w-4 h-4" style={{ color: "#C4956A" }} />
                  </div>

                  {activeCard === card.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.35 }}
                      className="pt-3"
                    >
                      <div className="luxury-divider-sm mb-3" />
                      <a
                        href="tel:+919011551965"
                        data-ocid={`transformations.call.${i + 1}`}
                        className="block text-center text-xs font-body py-2.5 px-4 rounded-full btn-luxury"
                      >
                        📞 Book This Look — +91 90115 51965
                      </a>
                    </motion.div>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TRANSFORMATION SHOWCASE ── */}
      <section
        className="relative z-10 py-28 px-4 sm:px-6"
        style={{
          background:
            "linear-gradient(135deg, rgba(232,220,200,0.5) 0%, rgba(245,241,232,0.7) 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 max-w-7xl mx-auto"
        >
          <h2
            className="font-heading text-4xl sm:text-5xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#3E2723",
            }}
          >
            The Magic of{" "}
            <span className="text-gradient-gold italic">Makeover</span>
          </h2>
          <p
            className="font-body text-base max-w-xl mx-auto"
            style={{ color: "rgba(92,61,46,0.65)" }}
          >
            Before and after — where artistry meets identity. Each
            transformation is a story of confidence reborn.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {transformations.map((t, i) => (
            <motion.div
              key={t.id}
              data-ocid={`transformations.makeover.item.${i + 1}`}
              initial={{ opacity: 0, scale: 0.93, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.12 }}
              className="group relative rounded-3xl overflow-hidden glass-card glow-soft"
              style={{ border: "1px solid rgba(212,175,143,0.35)" }}
            >
              <div className="flex h-10">
                <div
                  className="flex-1 flex items-center justify-center text-xs font-body tracking-widest uppercase"
                  style={{ background: t.accentBefore, color: "#5C3D2E" }}
                >
                  Before
                </div>
                <div
                  className="flex-1 flex items-center justify-center text-xs font-body tracking-widest uppercase"
                  style={{ background: t.accentAfter, color: "#F5F1E8" }}
                >
                  After
                </div>
              </div>

              <div className="relative overflow-hidden" style={{ height: 280 }}>
                <img
                  src={t.img}
                  alt={t.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/assets/generated/hero-bridal-new.dim_600x750.png";
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(245,241,232,0.15) 0%, transparent 45%, transparent 55%, rgba(196,149,106,0.12) 100%)",
                  }}
                />
                <div
                  className="absolute inset-y-0 left-1/2 w-px"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent, rgba(212,175,143,0.6), transparent)",
                  }}
                />
              </div>

              <div className="p-5">
                <div
                  className="text-xs font-body tracking-widest uppercase mb-1"
                  style={{ color: "#C4956A" }}
                >
                  {t.style}
                </div>
                <h3
                  className="font-heading text-lg font-bold mb-2"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#3E2723",
                  }}
                >
                  {t.title}
                </h3>
                <p
                  className="text-sm font-body leading-relaxed mb-3"
                  style={{ color: "rgba(92,61,46,0.70)" }}
                >
                  {t.desc}
                </p>
                <div
                  className="flex items-center gap-2 text-xs font-body"
                  style={{ color: "#8B7355" }}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {t.duration} session
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── EXPERT TIPS ── */}
      <section className="relative z-10 py-28 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 max-w-7xl mx-auto"
        >
          <h2
            className="font-heading text-4xl sm:text-5xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#3E2723",
            }}
          >
            Expert{" "}
            <span className="text-gradient-gold italic">Bridal Tips</span>
          </h2>
          <p
            className="font-body text-base max-w-xl mx-auto"
            style={{ color: "rgba(92,61,46,0.65)" }}
          >
            Years of bridal experience distilled into actionable guidance for
            your perfect day.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
          {tipCards.map((tip, i) => (
            <motion.div
              key={tip.title}
              data-ocid={`transformations.tip.${i + 1}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass-card glow-soft rounded-3xl p-8 group card-hover"
              style={{ border: "1px solid rgba(212,175,143,0.3)" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{
                  background: "linear-gradient(135deg, #D4AF8F22, #C4956A33)",
                  border: "1px solid rgba(212,175,143,0.4)",
                }}
              >
                <tip.icon className="w-6 h-6" style={{ color: "#C4956A" }} />
              </div>
              <h3
                className="font-heading text-xl font-bold mb-3"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#3E2723",
                }}
              >
                {tip.title}
              </h3>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: "rgba(92,61,46,0.70)" }}
              >
                {tip.body}
              </p>
              <div
                className="mt-4 flex items-center gap-2 text-xs font-body"
                style={{ color: "#C4956A" }}
              >
                <CheckCircle className="w-3.5 h-3.5" />
                Rajatlaxmii Verified Technique
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section
        className="relative z-10 py-20 px-4 sm:px-6 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #3E2723 0%, #5C3D2E 50%, #3E2723 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,143,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2
              className="font-heading text-3xl sm:text-4xl font-bold mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#F5F1E8",
              }}
            >
              Numbers That{" "}
              <span className="text-gradient-gold italic">Speak</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                data-ocid={`transformations.stat.${i + 1}`}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="text-center glass-premium rounded-3xl py-8 px-4"
                style={{ border: "1px solid rgba(212,175,143,0.2)" }}
              >
                <div
                  className="font-heading text-4xl sm:text-5xl font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <span className="text-gradient-gold">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <div
                  className="font-body text-sm tracking-wide"
                  style={{ color: "rgba(212,175,143,0.8)" }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="relative z-10 py-28 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div
            className="glass-card glow-gold rounded-[2rem] px-8 sm:px-16 py-14 relative overflow-hidden"
            style={{ border: "1px solid rgba(212,175,143,0.45)" }}
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full animate-pulse-glow"
              style={{
                background:
                  "radial-gradient(circle, rgba(212,175,143,0.2) 0%, transparent 70%)",
                filter: "blur(30px)",
              }}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: "linear-gradient(135deg, #D4AF8F, #C4956A)",
                  boxShadow: "0 8px 32px rgba(196,149,106,0.4)",
                }}
              >
                <Sparkles className="w-7 h-7" style={{ color: "#F5F1E8" }} />
              </div>

              <h2
                className="font-heading text-3xl sm:text-4xl font-bold mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#3E2723",
                }}
              >
                Ready for Your{" "}
                <span className="text-gradient-gold italic">
                  Transformation?
                </span>
              </h2>

              <p
                className="font-body text-base mb-8 max-w-lg mx-auto leading-relaxed"
                style={{ color: "rgba(92,61,46,0.70)" }}
              >
                Every bride deserves a look crafted just for her. Book your
                bridal consultation with Rajatlaxmii and let artistry meet your
                most memorable day.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/"
                  data-ocid="transformations.book_appointment_button"
                  className="btn-luxury inline-flex items-center gap-2 px-10 py-4 rounded-full text-sm tracking-widest uppercase font-body"
                >
                  <Heart className="w-4 h-4" />
                  Book Appointment
                </Link>
                <a
                  href="tel:+919011551965"
                  data-ocid="transformations.call_now_button"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm tracking-wide font-body transition-all duration-300 hover:scale-105"
                  style={{
                    background: "rgba(212,175,143,0.15)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(212,175,143,0.4)",
                    color: "#5C3D2E",
                  }}
                >
                  📞 +91 90115 51965
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}

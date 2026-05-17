import Background3D from "@/components/Background3D";
import Footer from "@/components/Footer";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const CATEGORIES = [
  "All",
  "Bridal",
  "Celebrity",
  "Party",
  "Editorial",
  "HD Airbrush",
];

const portfolioItems = [
  {
    id: 1,
    cat: "Bridal",
    title: "Royal Rajasthani Bridal",
    desc: "Traditional shringaar with 18k gold jewellery draping",
    img: "/assets/portfolio/photo1.png",
    tag: "Signature Bridal",
  },
  {
    id: 2,
    cat: "Celebrity",
    title: "Bollywood Screen Glam",
    desc: "Red-carpet luminous finish for A-list celebrity shoot",
    img: "/assets/portfolio/photo2.png",
    tag: "Celebrity Glam",
  },
  {
    id: 3,
    cat: "Editorial",
    title: "Vogue-Style Editorial",
    desc: "High-fashion cover look for premium fashion magazine",
    img: "/assets/portfolio/photo3.png",
    tag: "Editorial Art",
  },
  {
    id: 4,
    cat: "Party",
    title: "Midnight Sangeet Glow",
    desc: "Smoky eye & contouring for an upscale destination event",
    img: "/assets/portfolio/photo4.png",
    tag: "Party Glam",
  },
  {
    id: 5,
    cat: "HD Airbrush",
    title: "Airbrush HD Perfection",
    desc: "Flawless HD airbrush — camera-ready in 60 minutes",
    img: "/assets/portfolio/photo5.png",
    tag: "HD Airbrush",
  },
  {
    id: 6,
    cat: "Bridal",
    title: "South Indian Silk Bride",
    desc: "Kanjivaram silk bride with temple jewellery & jasmine gajra",
    img: "/assets/portfolio/photo6.png",
    tag: "Traditional Bridal",
  },
  {
    id: 7,
    cat: "Celebrity",
    title: "Television Star Makeup",
    desc: "On-set character makeup for prime-time television serial",
    img: "/assets/portfolio/photo7.png",
    tag: "TV & Cinema",
  },
  {
    id: 8,
    cat: "Editorial",
    title: "Conceptual Art Fusion",
    desc: "Avant-garde look blending Indian and western artistry",
    img: "/assets/portfolio/photo8.png",
    tag: "Art Direction",
  },
  {
    id: 9,
    cat: "Party",
    title: "Destination Wedding Glam",
    desc: "Vibrant, stage-ready look for a luxury destination wedding",
    img: "/assets/portfolio/photo9.png",
    tag: "Destination Party",
  },
  {
    id: 10,
    cat: "Bridal",
    title: "Mughal Empress Bridal",
    desc: "Regal Mughal-inspired bridal look with heavy jadau jewellery",
    img: "/assets/portfolio/photo10.png",
    tag: "Heritage Bridal",
  },
];

// ── Floating gem shapes specific to gallery page ──
const galleryGems = [
  {
    id: "gem-1",
    w: 28,
    h: 28,
    top: "22%",
    left: "3%",
    rot: "45deg",
    delay: "0s",
    dur: "7s",
    color: "linear-gradient(135deg,#D4AF8F,#C4956A)",
  },
  {
    id: "gem-2",
    w: 18,
    h: 18,
    top: "48%",
    right: "3%",
    rot: "20deg",
    delay: "1.2s",
    dur: "5s",
    color: "linear-gradient(135deg,#8B7355,#D4AF8F)",
  },
  {
    id: "gem-3",
    w: 22,
    h: 22,
    top: "70%",
    left: "6%",
    rot: "60deg",
    delay: "2s",
    dur: "9s",
    color: "linear-gradient(135deg,#C4956A,#8B7355)",
  },
  {
    id: "gem-4",
    w: 14,
    h: 14,
    top: "35%",
    right: "6%",
    rot: "30deg",
    delay: "0.5s",
    dur: "6s",
    color: "linear-gradient(135deg,#D4AF8F,#8B7355)",
  },
  {
    id: "gem-5",
    w: 20,
    h: 20,
    top: "85%",
    right: "10%",
    rot: "15deg",
    delay: "3s",
    dur: "8s",
    color: "linear-gradient(135deg,#C4956A,#D4AF8F)",
  },
  {
    id: "gem-6",
    w: 12,
    h: 12,
    top: "12%",
    left: "15%",
    rot: "0deg",
    delay: "1.8s",
    dur: "4s",
    color: "linear-gradient(135deg,#8B7355,#C4956A)",
  },
  {
    id: "gem-7",
    w: 16,
    h: 16,
    top: "60%",
    right: "18%",
    rot: "50deg",
    delay: "2.5s",
    dur: "7.5s",
    color: "linear-gradient(135deg,#D4AF8F,#C4956A)",
  },
  {
    id: "gem-8",
    w: 10,
    h: 10,
    top: "90%",
    left: "35%",
    rot: "25deg",
    delay: "4s",
    dur: "5.5s",
    color: "linear-gradient(135deg,#C4956A,#8B7355)",
  },
];

// ── Sparkle particles ──
const sparkles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${3 + ((i * 3.4) % 94)}%`,
  top: `${5 + ((i * 7.7) % 85)}%`,
  size: 2 + (i % 4),
  delay: `${(i * 0.22) % 5}s`,
  dur: `${1.8 + (i % 3) * 0.6}s`,
}));

// ── 3D Tilt Card ──
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  dataOcid?: string;
}

function TiltCard({
  children,
  className = "",
  style = {},
  onClick,
  dataOcid,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], ["12deg", "-12deg"]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], ["-12deg", "12deg"]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const { left, top, width, height } = el.getBoundingClientRect();
      x.set((e.clientX - left) / width - 0.5);
      y.set((e.clientY - top) / height - 0.5);
    },
    [x, y],
  );

  const handleLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      data-ocid={dataOcid}
      className={className}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 900,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

// ── Lightbox ──
interface LightboxProps {
  items: typeof portfolioItems;
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

function Lightbox({ items, index, onClose, onNext, onPrev }: LightboxProps) {
  const item = items[index];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      data-ocid="portfolio.lightbox.dialog"
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        background: "rgba(30,18,12,0.88)",
        backdropFilter: "blur(18px)",
      }}
      onClick={onClose}
    >
      {/* Glass panel */}
      <motion.div
        className="relative max-w-3xl w-full mx-4 rounded-3xl overflow-hidden"
        style={{
          background: "rgba(245,241,232,0.09)",
          border: "1px solid rgba(212,175,143,0.35)",
          boxShadow:
            "0 40px 100px rgba(92,61,46,0.5), 0 0 60px rgba(212,175,143,0.15)",
        }}
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ type: "spring", damping: 26, stiffness: 220 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div
          className="relative"
          style={{ maxHeight: "70vh", overflow: "hidden" }}
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full object-cover"
            style={{ maxHeight: "70vh" }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, transparent 55%, rgba(30,18,12,0.7) 100%)",
            }}
          />
          {/* Tag chip */}
          <span
            className="absolute top-5 left-5 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase font-body"
            style={{
              background: "rgba(212,175,143,0.25)",
              border: "1px solid rgba(212,175,143,0.45)",
              color: "#F5F1E8",
              backdropFilter: "blur(10px)",
            }}
          >
            {item.tag}
          </span>
        </div>
        {/* Info */}
        <div className="p-6">
          <h3 className="font-heading text-2xl font-bold text-[#3E2723] mb-1">
            {item.title}
          </h3>
          <p className="text-sm font-body text-[#5C3D2E]/80">{item.desc}</p>
        </div>

        {/* Close */}
        <button
          type="button"
          data-ocid="portfolio.lightbox.close_button"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-[#F5F1E8] transition-smooth hover:scale-110"
          style={{
            background: "rgba(92,61,46,0.6)",
            border: "1px solid rgba(212,175,143,0.4)",
            backdropFilter: "blur(8px)",
          }}
          aria-label="Close lightbox"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 4L4 12M4 4l8 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </button>
      </motion.div>

      {/* Prev arrow */}
      <button
        type="button"
        data-ocid="portfolio.lightbox.prev_button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className="fixed left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-smooth hover:scale-110"
        style={{
          background: "rgba(92,61,46,0.55)",
          border: "1px solid rgba(212,175,143,0.4)",
          backdropFilter: "blur(8px)",
          color: "#F5F1E8",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M13 4L7 10l6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Next arrow */}
      <button
        type="button"
        data-ocid="portfolio.lightbox.next_button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className="fixed right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-smooth hover:scale-110"
        style={{
          background: "rgba(92,61,46,0.55)",
          border: "1px solid rgba(212,175,143,0.4)",
          backdropFilter: "blur(8px)",
          color: "#F5F1E8",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 4l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Counter */}
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full text-xs font-body tracking-widest"
        style={{
          background: "rgba(62,39,35,0.6)",
          border: "1px solid rgba(212,175,143,0.3)",
          color: "#D4AF8F",
          backdropFilter: "blur(8px)",
        }}
      >
        {index + 1} / {items.length}
      </div>
    </motion.div>
  );
}

// ── Main Page ──
export default function PortfolioGalleryPage() {
  const [active, setActive] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.cat === active);
  const allItems = portfolioItems;

  const openLightbox = useCallback(
    (img: string) => {
      const idx = allItems.findIndex((p) => p.img === img);
      if (idx >= 0) setLightboxIdx(idx);
    },
    [allItems],
  );

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const nextImg = useCallback(
    () => setLightboxIdx((i) => (i !== null ? (i + 1) % allItems.length : 0)),
    [allItems.length],
  );
  const prevImg = useCallback(
    () =>
      setLightboxIdx((i) =>
        i !== null ? (i - 1 + allItems.length) % allItems.length : 0,
      ),
    [allItems.length],
  );

  // Prevent scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxIdx !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIdx]);

  return (
    <div
      className="relative min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #F5F1E8 0%, #EDE3D0 50%, #F5F1E8 100%)",
      }}
    >
      <Background3D />

      {/* ── Gallery-specific floating gems ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: 1 }}
      >
        {galleryGems.map((g) => (
          <div
            key={g.id}
            className="animate-float-3d"
            style={{
              position: "absolute",
              width: g.w,
              height: g.h,
              top: g.top,
              left: "left" in g ? g.left : undefined,
              right: "right" in g ? g.right : undefined,
              background: g.color,
              borderRadius: "4px",
              transform: `rotate(${g.rot})`,
              opacity: 0.45,
              animationDelay: g.delay,
              animationDuration: g.dur,
              boxShadow: "0 0 12px rgba(212,175,143,0.5)",
            }}
          />
        ))}
        {sparkles.map((s) => (
          <div
            key={`sparkle-${s.id}`}
            className="animate-twinkle rounded-full"
            style={{
              position: "absolute",
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              background: "radial-gradient(circle, #D4AF8F, #C4956A)",
              opacity: 0.6,
              animationDelay: s.delay,
              animationDuration: s.dur,
            }}
          />
        ))}
      </div>

      {/* ── Hero header ── */}
      <section
        className="relative pt-36 pb-20 text-center px-6"
        style={{ zIndex: 10 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          {/* Badge */}
          <span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-body text-xs tracking-widest uppercase mb-8"
            style={{
              background: "rgba(245,241,232,0.55)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(212,175,143,0.45)",
              color: "#5C3D2E",
              boxShadow: "0 0 20px rgba(212,175,143,0.25)",
            }}
          >
            <span style={{ color: "#C4956A" }}>✦</span>
            Artistry in Every Frame
            <span style={{ color: "#C4956A" }}>✦</span>
          </span>

          {/* Heading */}
          <h1
            className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-[#3E2723] mb-6 leading-tight"
            style={{ lineHeight: 1.08 }}
          >
            Portfolio{" "}
            <span
              className="text-gradient-gold italic"
              style={{
                display: "inline-block",
                textShadow: "0 0 40px rgba(212,175,143,0.5)",
              }}
            >
              Gallery
            </span>
          </h1>

          {/* Animated underline */}
          <motion.div
            className="mx-auto mb-8"
            style={{
              height: 3,
              background:
                "linear-gradient(90deg, transparent, #D4AF8F, #C4956A, #D4AF8F, transparent)",
              borderRadius: 4,
            }}
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 220, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          />

          <p className="text-[#5C3D2E]/75 text-lg md:text-xl font-body max-w-2xl mx-auto leading-relaxed">
            Every look is a masterpiece — a fusion of artistry, precision, and
            the radiant beauty of each individual soul.
          </p>
        </motion.div>

        {/* ── Category filter tabs ── */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-12"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid={`portfolio.filter.${cat.toLowerCase().replace(/ /g, "_")}_tab`}
              onClick={() => setActive(cat)}
              className="transition-smooth font-body text-sm tracking-wide"
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                border:
                  active === cat
                    ? "1.5px solid rgba(212,175,143,0.9)"
                    : "1.5px solid rgba(212,175,143,0.3)",
                background:
                  active === cat
                    ? "linear-gradient(135deg, #C4956A, #D4AF8F, #8B7355)"
                    : "rgba(245,241,232,0.5)",
                color: active === cat ? "#F5F1E8" : "#5C3D2E",
                backdropFilter: "blur(12px)",
                boxShadow:
                  active === cat
                    ? "0 4px 20px rgba(196,149,106,0.4), 0 0 16px rgba(212,175,143,0.3)"
                    : "0 2px 10px rgba(139,115,85,0.1)",
                transform: active === cat ? "scale(1.06)" : "scale(1)",
                fontFamily: "var(--font-body)",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      {/* ── Portfolio grid ── */}
      <section
        className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-24"
        style={{ zIndex: 10 }}
      >
        {/* Results count */}
        <motion.p
          className="text-center text-[#5C3D2E]/50 text-sm font-body mb-10 tracking-wide"
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          Showing {filtered.length} of {portfolioItems.length} looks
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item, i) => (
            <motion.div
              key={`${item.id}-${active}`}
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <TiltCard
                dataOcid={`portfolio.item.${i + 1}`}
                className="group relative overflow-hidden rounded-3xl cursor-pointer h-full"
                style={{
                  background: "rgba(245,241,232,0.55)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(212,175,143,0.35)",
                  boxShadow:
                    "0 8px 32px rgba(139,115,85,0.15), 0 0 0 0.5px rgba(212,175,143,0.2)",
                  transition: "box-shadow 0.35s ease",
                }}
                onClick={() => openLightbox(item.img)}
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden"
                  style={{ height: 300 }}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(30,18,12,0.72) 100%)",
                    }}
                  />

                  {/* Tag chip */}
                  <span
                    className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-body tracking-wide"
                    style={{
                      background: "rgba(245,241,232,0.82)",
                      backdropFilter: "blur(8px)",
                      color: "#5C3D2E",
                      border: "1px solid rgba(212,175,143,0.4)",
                    }}
                  >
                    {item.tag}
                  </span>

                  {/* Hover overlay — view button */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-end pb-8 px-4 opacity-0 group-hover:opacity-100 transition-all duration-500"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    <span
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-body tracking-widest uppercase"
                      style={{
                        background: "linear-gradient(135deg, #C4956A, #D4AF8F)",
                        color: "#F5F1E8",
                        boxShadow: "0 4px 16px rgba(196,149,106,0.5)",
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6M10 14L21 3M21 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h6" />
                      </svg>
                      View Look
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5" style={{ transform: "translateZ(10px)" }}>
                  <span
                    className="inline-block text-xs font-body tracking-widest uppercase mb-2"
                    style={{ color: "#C4956A" }}
                  >
                    {item.cat}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#3E2723] mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[#5C3D2E]/65 text-xs font-body leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom glow shimmer on hover */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #D4AF8F, #C4956A, #D4AF8F, transparent)",
                  }}
                />
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div
            data-ocid="portfolio.empty_state"
            className="text-center py-24 rounded-3xl"
            style={{
              background: "rgba(245,241,232,0.4)",
              border: "1px dashed rgba(212,175,143,0.4)",
            }}
          >
            <div className="text-5xl mb-4">✦</div>
            <p className="font-heading text-2xl text-[#3E2723] mb-2">
              No looks yet in this category
            </p>
            <p className="text-[#5C3D2E]/60 font-body">
              Check back soon — new work is coming.
            </p>
          </div>
        )}
      </section>

      {/* ── Bottom CTA Banner ── */}
      <section className="relative px-4 sm:px-6 pb-28" style={{ zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto rounded-3xl relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(196,149,106,0.18) 0%, rgba(212,175,143,0.12) 50%, rgba(139,115,85,0.15) 100%)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(212,175,143,0.4)",
            boxShadow:
              "0 20px 80px rgba(139,115,85,0.2), 0 0 40px rgba(212,175,143,0.12)",
            padding: "56px 40px",
          }}
        >
          {/* Background shimmer rings */}
          <div
            className="absolute animate-spin-slow"
            style={{
              width: 400,
              height: 400,
              top: "50%",
              left: "50%",
              marginTop: -200,
              marginLeft: -200,
              border: "1px solid rgba(212,175,143,0.15)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />
          <div
            className="absolute animate-spin-reverse"
            style={{
              width: 280,
              height: 280,
              top: "50%",
              left: "50%",
              marginTop: -140,
              marginLeft: -140,
              border: "1px solid rgba(196,149,106,0.12)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          <div className="relative text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-body text-xs tracking-widest uppercase mb-6"
              style={{
                background: "rgba(212,175,143,0.2)",
                border: "1px solid rgba(212,175,143,0.4)",
                color: "#5C3D2E",
              }}
            >
              ✦ Reserve Your Date ✦
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#3E2723] mb-4 leading-tight">
              Book Your{" "}
              <span className="text-gradient-gold italic">Transformation</span>
            </h2>
            <p className="text-[#5C3D2E]/70 font-body text-lg mb-10 max-w-xl mx-auto">
              Join the hundreds of brides, celebrities and professionals who
              trust Rajatlaxmii for their most important moments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="tel:+919011551965"
                data-ocid="portfolio.cta.call_button"
                className="btn-luxury inline-flex items-center gap-3 px-10 py-4 rounded-full text-sm tracking-widest uppercase font-body"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 012 2.18 2 2 0 014 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
                </svg>
                Call +91 90115 51965
              </a>
              <a
                href="https://wa.me/919011551965?text=Hi%20Rajatlaxmii%2C%20I%20want%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="portfolio.cta.book_link"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm tracking-widest uppercase font-body transition-smooth hover:scale-105"
                style={{
                  background: "rgba(245,241,232,0.55)",
                  backdropFilter: "blur(12px)",
                  border: "1.5px solid rgba(212,175,143,0.55)",
                  color: "#5C3D2E",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "0.08em",
                }}
              >
                Book on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />

      {/* ── Lightbox ── */}
      {lightboxIdx !== null && (
        <Lightbox
          items={allItems}
          index={lightboxIdx}
          onClose={closeLightbox}
          onNext={nextImg}
          onPrev={prevImg}
        />
      )}
    </div>
  );
}

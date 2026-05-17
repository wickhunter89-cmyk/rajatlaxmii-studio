import { Award, ChevronDown, Sparkles, Star } from "lucide-react";
import { useEffect, useRef } from "react";

const floatingShapes = [
  {
    size: 80,
    top: "12%",
    left: "8%",
    delay: "0s",
    duration: "7s",
    opacity: 0.15,
  },
  {
    size: 50,
    top: "25%",
    right: "10%",
    delay: "1.5s",
    duration: "9s",
    opacity: 0.12,
  },
  {
    size: 120,
    bottom: "20%",
    left: "5%",
    delay: "3s",
    duration: "11s",
    opacity: 0.08,
  },
  {
    size: 40,
    top: "60%",
    right: "6%",
    delay: "0.8s",
    duration: "6s",
    opacity: 0.18,
  },
  {
    size: 60,
    top: "45%",
    left: "15%",
    delay: "2s",
    duration: "8s",
    opacity: 0.1,
  },
];

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 5.5) % 90)}%`,
  bottom: `${10 + ((i * 7) % 40)}%`,
  size: 3 + (i % 4),
  delay: `${(i * 0.4) % 5}s`,
  duration: `${2.5 + (i % 3)}s`,
}));

export default function HeroSection() {
  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #F5F1E8 0%, #EDE3D0 30%, #E8DCC8 60%, #F5F1E8 100%)",
      }}
    >
      {/* Animated background orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 600,
          height: 600,
          background: "#D4AF8F",
          opacity: 0.12,
          top: "-15%",
          right: "-10%",
        }}
      />
      <div
        className="orb animate-float-slow"
        style={{
          width: 400,
          height: 400,
          background: "#C4956A",
          opacity: 0.1,
          bottom: "10%",
          left: "-8%",
        }}
      />
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 300,
          height: 300,
          background: "#8B7355",
          opacity: 0.08,
          top: "40%",
          left: "35%",
          animationDelay: "1.5s",
        }}
      />

      {/* Floating geometric shapes */}
      {floatingShapes.map((s, i) => (
        <div
          key={s.delay}
          className="absolute pointer-events-none animate-float"
          style={{
            width: s.size,
            height: s.size,
            top: s.top,
            bottom: (s as { bottom?: string }).bottom,
            left: s.left,
            right: (s as { right?: string }).right,
            animationDelay: s.delay,
            animationDuration: s.duration,
            opacity: s.opacity,
            background:
              i % 2 === 0
                ? "linear-gradient(135deg, #C4956A, #D4AF8F)"
                : "linear-gradient(135deg, #8B7355, #C4956A)",
            borderRadius: i % 3 === 0 ? "50%" : i % 3 === 1 ? "30%" : "12px",
            transform: `rotate(${i * 25}deg)`,
          }}
        />
      ))}

      {/* Rising particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none animate-particle-rise"
          style={{
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            background: "#C4956A",
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: 0.6,
          }}
        />
      ))}

      {/* Spinning ring */}
      <div
        className="absolute animate-spin-slow pointer-events-none"
        style={{
          width: 500,
          height: 500,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          border: "1px solid rgba(196,149,106,0.15)",
          borderRadius: "50%",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 350,
          height: 350,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          border: "1px solid rgba(212,175,143,0.12)",
          borderRadius: "50%",
          animation: "spin-reverse 30s linear infinite",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text column */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 glass-card glow-soft"
              style={{ animationDelay: "0.1s" }}
            >
              <Star className="w-4 h-4 text-[#C4956A] fill-current" />
              <span className="text-[#5C3D2E] text-xs tracking-widest uppercase font-body">
                Celebrity Makeup Artist
              </span>
              <Star className="w-4 h-4 text-[#C4956A] fill-current" />
            </div>

            {/* Headline */}
            <h1
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span className="text-[#3E2723]">Where Beauty</span>
              <br />
              <span className="text-gradient-gold italic">Becomes Art</span>
            </h1>

            <p className="text-[#5C3D2E]/80 text-lg leading-relaxed mb-8 font-body max-w-xl">
              Premium bridal, party &amp; celebrity makeup transformations by{" "}
              <strong className="text-[#8B7355]">Rajatlaxmii</strong> — Satara's
              most prestigious makeup studio trusted by celebrities and brides
              across Maharashtra.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { num: "500+", label: "Happy Brides" },
                { num: "50+", label: "Celebrities" },
                { num: "8+", label: "Years Mastery" },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-4 text-center glow-soft"
                >
                  <div
                    className="text-2xl font-bold text-gradient-gold"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {num}
                  </div>
                  <div className="text-[#5C3D2E]/70 text-xs tracking-wide font-body">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                type="button"
                data-ocid="hero.book_button"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-luxury px-8 py-4 rounded-full text-base tracking-widest uppercase font-body"
              >
                Book Your Session
              </button>
              <button
                type="button"
                data-ocid="hero.portfolio_button"
                onClick={() =>
                  document
                    .getElementById("portfolio")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-4 rounded-full text-sm tracking-widest uppercase font-body border-2 transition-smooth hover:shadow-elevated"
                style={{
                  borderColor: "#C4956A",
                  color: "#5C3D2E",
                  background: "transparent",
                }}
              >
                View Portfolio
              </button>
            </div>
          </div>

          {/* Image column */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative rings */}
              <div
                className="absolute inset-0 rounded-[3rem] animate-pulse-glow"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,143,0.4), rgba(196,149,106,0.2))",
                  transform: "scale(1.08)",
                }}
              />
              <div
                className="absolute inset-0 rounded-[3rem]"
                style={{
                  background: "transparent",
                  border: "2px solid rgba(212,175,143,0.5)",
                  transform: "scale(1.04) rotate(3deg)",
                }}
              />

              {/* Hero photo */}
              <div
                className="relative z-10 rounded-[2.5rem] overflow-hidden glow-gold"
                style={{ width: 340, height: 440 }}
              >
                <img
                  src="/assets/generated/hero-bridal-new.dim_600x750.png"
                  alt="Premium bridal makeup by Rajatlaxmii"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-6 -left-8 glass-card glow-soft rounded-2xl px-4 py-3 animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#C4956A]" />
                  <div>
                    <div className="text-xs font-body text-[#5C3D2E]/70">
                      Trusted by
                    </div>
                    <div
                      className="text-sm font-bold text-[#3E2723]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Celebrities
                    </div>
                  </div>
                </div>
              </div>

              {/* Top badge */}
              <div
                className="absolute -top-4 -right-6 glass-card glow-soft rounded-2xl px-4 py-3 animate-float"
                style={{ animationDelay: "2s" }}
              >
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-3 h-3 fill-[#C4956A] text-[#C4956A]"
                    />
                  ))}
                </div>
                <div className="text-xs font-body text-[#5C3D2E] mt-1">
                  5.0 Rating
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="flex justify-center mt-20">
          <button
            type="button"
            data-ocid="hero.scroll_down_button"
            onClick={scrollToServices}
            className="flex flex-col items-center gap-2 text-[#8B7355]/60 hover:text-[#C4956A] transition-colors"
            aria-label="Scroll to services"
          >
            <span className="text-xs tracking-widest uppercase font-body">
              Discover
            </span>
            <ChevronDown className="w-5 h-5 animate-float" />
          </button>
        </div>
      </div>
    </section>
  );
}

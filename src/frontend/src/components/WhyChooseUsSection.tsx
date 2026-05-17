import { Award, CheckCircle, Clock, Gem, Heart, Shield } from "lucide-react";

const reasons = [
  {
    icon: <Gem className="w-7 h-7" />,
    title: "8+ Years of Mastery",
    desc: "Over eight years of perfecting the art of makeup, from classical bridal to avant-garde editorial. Every technique refined through thousands of transformations.",
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: "Celebrity-Endorsed Artistry",
    desc: "Trusted by 50+ celebrities, actresses, and influencers across Maharashtra. When the stars need to look their best, they choose Rajatlaxmii.",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Premium Products Only",
    desc: "We use exclusively MAC, Charlotte Tilbury, Huda Beauty, and international luxury brands. Zero compromise on product quality or skin safety.",
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: "Customised for You",
    desc: "Every face is unique. We analyse your bone structure, skin tone, and the occasion to create a look that's unmistakably, beautifully you.",
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: "Long-Lasting Results",
    desc: "Our techniques and setting methods ensure your look stays flawless from morning ceremonies through late-night celebrations — 16+ hours guaranteed.",
  },
  {
    icon: <CheckCircle className="w-7 h-7" />,
    title: "Trial Consultations",
    desc: "Comprehensive trial sessions so you know exactly how you'll look on your day. No surprises — only confidence and excitement.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      data-ocid="why.section"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #F5F1E8 0%, #EDE3D0 50%, #E8DCC8 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="orb animate-float-slow"
        style={{
          width: 450,
          height: 450,
          background: "#C4956A",
          opacity: 0.1,
          top: "0%",
          left: "-10%",
        }}
      />
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 350,
          height: 350,
          background: "#D4AF8F",
          opacity: 0.08,
          bottom: "5%",
          right: "-8%",
        }}
      />

      {/* Animated spinning rings */}
      {[600, 450, 300].map((size, i) => (
        <div
          key={size}
          className="absolute pointer-events-none"
          style={{
            width: size,
            height: size,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            border: `1px solid rgba(196,149,106,${0.06 - i * 0.015})`,
            borderRadius: "50%",
            animation:
              i % 2 === 0
                ? `spin-slow ${20 + i * 5}s linear infinite`
                : `spin-reverse ${25 + i * 5}s linear infinite`,
          }}
        />
      ))}

      {/* Twinkling stars */}
      {[
        { id: "ws1", l: "0%", t: "0%", fs: 12, delay: "0s" },
        { id: "ws2", l: "12.5%", t: "9.7%", fs: 16, delay: "0.45s" },
        { id: "ws3", l: "25%", t: "19.4%", fs: 20, delay: "0.9s" },
        { id: "ws4", l: "37.5%", t: "29.1%", fs: 12, delay: "1.35s" },
        { id: "ws5", l: "50%", t: "38.8%", fs: 16, delay: "1.8s" },
        { id: "ws6", l: "62.5%", t: "48.5%", fs: 20, delay: "0s" },
        { id: "ws7", l: "75%", t: "58.2%", fs: 12, delay: "0.45s" },
        { id: "ws8", l: "87.5%", t: "67.9%", fs: 16, delay: "0.9s" },
      ].map((s) => (
        <div
          key={s.id}
          className="absolute text-[#C4956A] animate-twinkle pointer-events-none"
          style={{
            left: s.l,
            top: s.t,
            fontSize: s.fs,
            opacity: 0.35,
            animationDelay: s.delay,
          }}
        >
          ✦
        </div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6">
            <span className="text-[#5C3D2E] text-xs tracking-widest uppercase font-body">
              ✦ Excellence
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Why Brides &amp; Celebrities
            <br />
            <span className="text-gradient-gold italic">
              Choose Rajatlaxmii
            </span>
          </h2>
          <hr className="luxury-divider w-48 mx-auto mb-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              data-ocid={`why.item.${i + 1}`}
              className="group glass-card glow-warm card-hover rounded-3xl p-8 relative overflow-hidden"
            >
              {/* Floating bubble */}
              <div
                className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-10 animate-float"
                style={{
                  background: "linear-gradient(135deg, #D4AF8F, #C4956A)",
                  animationDelay: `${i * 0.4}s`,
                }}
              />

              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-smooth group-hover:scale-110"
                style={{
                  background: "linear-gradient(135deg, #C4956A, #8B7355)",
                  color: "#F5F1E8",
                  boxShadow: "0 6px 20px rgba(196,149,106,0.4)",
                }}
              >
                {reason.icon}
              </div>

              <h3
                className="text-xl font-bold text-[#3E2723] mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {reason.title}
              </h3>
              <p className="text-[#5C3D2E]/75 text-sm leading-relaxed font-body">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

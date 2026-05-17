import Background3D from "@/components/Background3D";
import Footer from "@/components/Footer";
import {
  Award,
  CheckCircle,
  Crown,
  Gem,
  Heart,
  Palette,
  Phone,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const milestones = [
  {
    year: "2015",
    title: "Studio Founded",
    desc: "Rajatlaxmii opened her first boutique makeup studio in Satara with a crystal-clear vision: redefine what luxury beauty looks like outside Mumbai.",
    side: "left",
  },
  {
    year: "2017",
    title: "First Celebrity Project",
    desc: "A breakthrough collaboration with a leading Marathi TV actress launched a stellar career in celebrity makeup — word spread fast across Maharashtra's entertainment industry.",
    side: "right",
  },
  {
    year: "2019",
    title: "Bollywood Backstage",
    desc: "Invited to Mumbai for backstage makeup at a major Bollywood awards event — gaining national recognition and unlocking doors to Bollywood's inner circle.",
    side: "left",
  },
  {
    year: "2021",
    title: "500+ Bridal Milestone",
    desc: "Reached a landmark: 500+ brides transformed across Maharashtra, Goa, and beyond — each look a bespoke masterpiece crafted with precision and heart.",
    side: "right",
  },
  {
    year: "2023",
    title: "Pioneer Tower Studio",
    desc: "Moved to an iconic 3-floor luxury suite at Pioneer Tower, Kalyani Nagar — establishing Satara's most premium destination salon.",
    side: "left",
  },
  {
    year: "2025",
    title: "Celebrity Hall of Fame",
    desc: "50+ celebrity clients from Bollywood, Marathi film, OTT platforms, and national TV — cementing a legacy of artistry that transcends boundaries.",
    side: "right",
  },
];

const values = [
  {
    icon: Heart,
    label: "Passion for Perfection",
    desc: "Every brushstroke is an act of love. We pour genuine passion into crafting looks that are not just beautiful — but unforgettable.",
  },
  {
    icon: Crown,
    label: "Celebrity Experience",
    desc: "Trusted by 50+ film, TV, and OTT celebrities. The same elite expertise is delivered to every client who walks through our doors.",
  },
  {
    icon: Gem,
    label: "Premium Products Only",
    desc: "Exclusively using MAC, Huda Beauty, NARS, Charlotte Tilbury and top luxury brands — your skin deserves nothing less.",
  },
  {
    icon: Palette,
    label: "Custom Looks",
    desc: "No templates, no shortcuts. Every look is designed uniquely for your skin tone, bone structure, outfit, and occasion.",
  },
  {
    icon: Zap,
    label: "Lasting Results",
    desc: "From 6-hour bridal marathons to overnight celebrity shoots — our looks stay flawless through every flash, tear, and dance move.",
  },
  {
    icon: CheckCircle,
    label: "Trial Consultations",
    desc: "We offer dedicated trial sessions so you arrive on your big day with complete confidence — no surprises, only perfection.",
  },
];

const celebrities = [
  {
    name: "Priya Bapat",
    role: "Award-Winning Marathi Actress",
    quote:
      "Rajatlaxmii truly understands the soul of Indian beauty. She creates magic that photographs beautifully and lasts all day on set.",
    stars: 5,
  },
  {
    name: "Shivani Surve",
    role: "Popular TV Star — Colors Marathi",
    quote:
      "My absolute go-to for every red-carpet look. She captures exactly what I want — effortlessly glamorous and always flawless.",
    stars: 5,
  },
  {
    name: "Aditi Sarangdhar",
    role: "Renowned Film Actress",
    quote:
      "She makes you feel like absolute royalty from the very first brushstroke. The transformation is stunning every single time.",
    stars: 5,
  },
  {
    name: "Rucha Hasabnis",
    role: "Television Screen Actress",
    quote:
      "Precision, artistry, and true luxury — all in one place. Rajatlaxmii is the only name I trust for any important appearance.",
    stars: 5,
  },
  {
    name: "Tejashri Pradhan",
    role: "Celebrated Marathi Film Actress",
    quote:
      "What sets her apart is her instinct for beauty. She reads your personality and creates a look that is uniquely, authentically you.",
    stars: 5,
  },
  {
    name: "Sai Tamhankar",
    role: "National Award-Considered Actress",
    quote:
      "In an industry full of makeup artists, Rajatlaxmii stands alone. Her work speaks the language of cinema — bold, expressive, and perfect.",
    stars: 5,
  },
];

const specialties = [
  "Luxury Bridal Makeup",
  "Celebrity Red-Carpet Looks",
  "Bollywood-Inspired Editorial",
  "Airbrush HD Makeup",
  "Saree & Lehenga Styling",
  "Pre-Wedding Photoshoot",
];

export default function AboutPage() {
  return (
    <div
      className="relative min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #F5F1E8 0%, #EDE3D0 50%, #F5F1E8 100%)",
      }}
    >
      <Background3D />

      {/* HERO */}
      <section className="relative z-10 pt-36 pb-24 px-6 text-center overflow-hidden">
        {/* Animated gold rings */}
        {[280, 440, 600, 760].map((size, i) => (
          <div
            key={size}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2"
            style={{
              width: size,
              height: size,
              marginLeft: -size / 2,
              marginTop: -size / 2,
              border: `1px solid rgba(196,149,106,${0.18 - i * 0.04})`,
              borderRadius: "50%",
              animation:
                i % 2 === 0
                  ? `spin-slow ${18 + i * 6}s linear infinite`
                  : `spin-reverse ${22 + i * 5}s linear infinite`,
            }}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card glow-soft mb-8 text-xs tracking-widest uppercase font-body"
            style={{ color: "#5C3D2E" }}
          >
            <Sparkles className="w-3 h-3" style={{ color: "#C4956A" }} />
            Our Story
          </span>

          <h1
            className="font-heading font-bold text-5xl md:text-7xl text-[#3E2723] mb-6 leading-tight animate-shimmer-glow"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The <span className="text-gradient-gold italic">Artistry</span>
            <br className="hidden md:block" />
            Behind Rajatlaxmii
          </h1>

          <p className="text-[#5C3D2E]/70 text-lg md:text-xl font-body max-w-3xl mx-auto leading-relaxed">
            From a profound passion for beauty to Maharashtra's most celebrated
            makeup studio — Rajatlaxmii's story is one of unwavering dedication,
            artistic mastery, and the transformative power of genuine craft.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {[
              "8+ Years of Mastery",
              "500+ Brides Transformed",
              "50+ Celebrity Clients",
            ].map((badge, i) => (
              <motion.div
                key={badge}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
                className="glass-card glow-soft rounded-full px-5 py-2 text-sm font-body"
                style={{ color: "#5C3D2E" }}
              >
                <span className="text-gradient-gold font-bold">
                  {badge.split(" ")[0]} {badge.split(" ")[1]}
                </span>{" "}
                {badge.split(" ").slice(2).join(" ")}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ARTIST PROFILE */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative flex justify-center"
          >
            {/* Spinning ring decorations */}
            {[460, 390, 320].map((size, i) => (
              <div
                key={size}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 pointer-events-none"
                style={{
                  width: size,
                  height: size,
                  marginLeft: -size / 2,
                  marginTop: -size / 2,
                  border: `1.5px ${i === 1 ? "dashed" : "solid"} rgba(196,149,106,${0.22 - i * 0.06})`,
                  borderRadius: "50%",
                  animation:
                    i % 2 === 0
                      ? `spin-slow ${20 + i * 7}s linear infinite`
                      : `spin-reverse ${25 + i * 6}s linear infinite`,
                }}
              />
            ))}

            {/* Glass photo frame */}
            <div
              className="relative rounded-[3rem] overflow-hidden glow-gold"
              style={{
                width: 340,
                height: 440,
                backdropFilter: "blur(4px)",
                border: "2px solid rgba(212,175,143,0.5)",
                boxShadow:
                  "0 0 60px 15px rgba(212,175,143,0.3), 0 20px 60px rgba(139,115,85,0.2), inset 0 1px 0 rgba(255,255,255,0.3)",
              }}
            >
              <img
                src="/assets/generated/hero-bridal-new.dim_600x750.png"
                alt="Rajatlaxmii — Master Makeup Artist"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(62,39,35,0.5) 100%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div
                  className="glass-card rounded-2xl p-3 text-center"
                  style={{ border: "1px solid rgba(212,175,143,0.4)" }}
                >
                  <div className="text-xs tracking-widest uppercase font-body text-[#C4956A] mb-0.5">
                    Master Artist
                  </div>
                  <div
                    className="font-heading font-bold text-[#3E2723] text-base"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Rajatlaxmii
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cert badge */}
            <div
              className="absolute -bottom-6 -right-4 glass-card glow-soft rounded-2xl p-4 animate-float"
              style={{ border: "1px solid rgba(212,175,143,0.4)" }}
            >
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-[#C4956A]" />
                <div>
                  <div
                    className="text-sm font-bold text-[#3E2723]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Certified Expert
                  </div>
                  <div className="text-xs text-[#5C3D2E]/70 font-body">
                    Mumbai Academy of Beauty
                  </div>
                </div>
              </div>
            </div>

            {/* Floating crown badge */}
            <div
              className="absolute -top-4 -left-4 glass-card glow-soft rounded-2xl p-4 animate-float-slow"
              style={{
                border: "1px solid rgba(212,175,143,0.4)",
                animationDelay: "1.5s",
              }}
            >
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-[#C4956A]" />
                <div>
                  <div
                    className="text-sm font-bold text-gradient-gold"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    50+
                  </div>
                  <div className="text-xs text-[#5C3D2E]/70 font-body">
                    Celebrities
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            data-ocid="about.artist_bio"
          >
            <span className="text-xs tracking-widest uppercase font-body text-[#C4956A] mb-3 block">
              Meet the Artist
            </span>
            <h2
              className="font-heading text-4xl md:text-5xl font-bold text-[#3E2723] mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Rajatlaxmii —{" "}
              <span className="text-gradient-gold italic">The Artist</span>
            </h2>

            <div className="space-y-4 text-[#5C3D2E]/80 font-body text-base leading-relaxed mb-8">
              <p>
                With over{" "}
                <strong className="text-[#8B7355]">
                  8 years of experience
                </strong>
                , Rajatlaxmii has established herself as Maharashtra's most
                sought-after luxury makeup artist, specialising in bridal,
                celebrity, and high-fashion editorial makeup.
              </p>
              <p>
                Trained at the prestigious{" "}
                <strong className="text-[#8B7355]">
                  Mumbai Academy of Beauty Arts
                </strong>
                , she blends rare traditional Indian artistry with contemporary
                global techniques — creating looks that are simultaneously
                timeless and trend-forward.
              </p>
              <p>
                Her iconic studio at Pioneer Tower, Satara has become a
                destination for brides across Maharashtra, Goa, and beyond — and
                a trusted inner sanctum for over
                <strong className="text-[#8B7355]"> 50 celebrities</strong> from
                Bollywood, Marathi films, and OTT platforms.
              </p>
              <p>
                For Rajatlaxmii, makeup is never mere enhancement — it is
                storytelling, identity, and the ultimate act of
                self-celebration.
              </p>
            </div>

            {/* Specialties */}
            <div
              className="glass-card rounded-3xl p-6 mb-8 glow-soft"
              style={{ border: "1px solid rgba(212,175,143,0.3)" }}
            >
              <div className="text-xs tracking-widest uppercase font-body text-[#C4956A] mb-4">
                Specialty Areas
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {specialties.map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-2 text-sm font-body text-[#5C3D2E]/80"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #C4956A, #D4AF8F)",
                      }}
                    />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { num: "500+", label: "Brides Transformed" },
                { num: "50+", label: "Celebrity Clients" },
                { num: "8+", label: "Years Mastery" },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-4 text-center glow-soft"
                  style={{ border: "1px solid rgba(212,175,143,0.3)" }}
                >
                  <div
                    className="text-2xl font-bold text-gradient-gold mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {num}
                  </div>
                  <div className="text-xs text-[#5C3D2E]/70 font-body">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CELEBRITY COLLABORATIONS */}
      <section
        className="relative z-10 py-24 px-6 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(232,220,200,0.5) 0%, rgba(245,241,232,0.5) 50%, rgba(232,220,200,0.5) 100%)",
        }}
        data-ocid="about.celebrities_section"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          {(
            [
              {
                id: "celeb-orb-1",
                w: 300,
                top: "10%",
                left: "5%",
                bottom: undefined,
                right: undefined,
                dur: "18s",
              },
              {
                id: "celeb-orb-2",
                w: 200,
                top: undefined,
                left: undefined,
                bottom: "15%",
                right: "8%",
                dur: "24s",
              },
            ] as Array<{
              id: string;
              w: number;
              top?: string;
              left?: string;
              bottom?: string;
              right?: string;
              dur: string;
            }>
          ).map((o, i) => (
            <div
              key={o.id}
              style={{
                position: "absolute",
                width: o.w,
                height: o.w,
                borderRadius: "50%",
                background: "#D4AF8F",
                filter: "blur(70px)",
                opacity: 0.1,
                top: o.top,
                bottom: o.bottom,
                left: o.left,
                right: o.right,
                animation: `pulse-glow ${o.dur} ease-in-out infinite`,
                animationDelay: `${i * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6 text-xs tracking-widest uppercase font-body text-[#5C3D2E]">
              <Crown className="w-3 h-3 text-[#C4956A]" /> Celebrity & VIP
              Clientele
            </span>
            <h2
              className="font-heading text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Trusted by{" "}
              <span className="text-gradient-gold italic">Celebrities</span>
            </h2>
            <p className="text-[#5C3D2E]/70 font-body max-w-2xl mx-auto">
              From Marathi cinema to Bollywood stages — the industry's finest
              trust Rajatlaxmii for their most important moments on screen and
              on stage.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {celebrities.map((c, i) => (
              <motion.div
                key={c.name}
                data-ocid={`about.celebrity.${i + 1}`}
                className="glass-card rounded-3xl p-8 card-hover relative overflow-hidden"
                style={{ border: "1px solid rgba(212,175,143,0.4)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  boxShadow:
                    "0 0 40px 8px rgba(212,175,143,0.35), 0 8px 32px rgba(139,115,85,0.2)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 40%, rgba(212,175,143,0.08) 50%, transparent 60%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 3s linear infinite",
                  }}
                />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: c.stars }, (_, n) => n).map((n) => (
                    <Star
                      key={`star-${n}`}
                      className="w-4 h-4 fill-[#C4956A] text-[#C4956A]"
                    />
                  ))}
                </div>
                <p className="text-[#5C3D2E]/80 font-body text-base italic mb-6 leading-relaxed">
                  &ldquo;{c.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[#F5F1E8] text-sm font-bold flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #C4956A, #8B7355)",
                    }}
                  >
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <div
                      className="font-bold text-[#3E2723]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {c.name}
                    </div>
                    <div className="text-xs text-[#C4956A] font-body tracking-wide">
                      {c.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY TIMELINE */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-6 py-28"
        data-ocid="about.timeline_section"
      >
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6 text-xs tracking-widest uppercase font-body text-[#5C3D2E]">
            <Sparkles className="w-3 h-3 text-[#C4956A]" /> 10 Years of Legacy
          </span>
          <h2
            className="font-heading text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our <span className="text-gradient-gold italic">Journey</span>
          </h2>
          <p className="text-[#5C3D2E]/70 font-body max-w-xl mx-auto">
            A decade of milestones, celebrations, and the relentless pursuit of
            beauty's highest standards.
          </p>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block"
            style={{
              background:
                "linear-gradient(180deg, transparent, #D4AF8F 15%, #C4956A 50%, #D4AF8F 85%, transparent)",
            }}
          />
          <div className="space-y-14">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                data-ocid={`about.milestone.${i + 1}`}
                className={`flex flex-col md:flex-row gap-6 md:gap-0 items-center ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <div className="md:w-5/12">
                  <div
                    className="glass-card glow-soft rounded-3xl p-7 card-hover"
                    style={{ border: "1px solid rgba(212,175,143,0.35)" }}
                  >
                    <div
                      className="text-xs tracking-widest uppercase font-body mb-2 font-bold"
                      style={{ color: "#C4956A" }}
                    >
                      {m.year}
                    </div>
                    <h3
                      className="text-[#3E2723] text-xl font-bold mb-3"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {m.title}
                    </h3>
                    <p className="text-[#5C3D2E]/70 text-sm font-body leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
                <div className="md:w-2/12 flex justify-center relative z-10">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center glow-soft"
                    style={{
                      background: "linear-gradient(135deg, #C4956A, #D4AF8F)",
                      border: "3px solid rgba(245,241,232,0.8)",
                      boxShadow: "0 0 20px rgba(196,149,106,0.6)",
                    }}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: "#F5F1E8" }}
                    />
                  </div>
                </div>
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section
        className="relative z-10 py-24 px-6 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(245,241,232,0.8) 0%, rgba(232,220,200,0.6) 50%, rgba(245,241,232,0.8) 100%)",
        }}
        data-ocid="about.values_section"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6 text-xs tracking-widest uppercase font-body text-[#5C3D2E]">
              <Gem className="w-3 h-3 text-[#C4956A]" /> What We Stand For
            </span>
            <h2
              className="font-heading text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Core <span className="text-gradient-gold italic">Values</span>
            </h2>
            <p className="text-[#5C3D2E]/70 font-body max-w-xl mx-auto">
              Six pillars that define every look we create and every client
              relationship we cherish.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {values.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                data-ocid={`about.value.${i + 1}`}
                className="glass-card rounded-3xl p-8 glow-soft card-hover text-center relative overflow-hidden"
                style={{ border: "1px solid rgba(212,175,143,0.35)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(212,175,143,0.4), rgba(196,149,106,0.25))",
                    boxShadow: "0 0 20px rgba(212,175,143,0.3)",
                  }}
                >
                  <Icon className="w-7 h-7 text-[#C4956A]" />
                </div>
                <h3
                  className="text-[#3E2723] text-xl font-bold mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {label}
                </h3>
                <p className="text-[#5C3D2E]/70 text-sm font-body leading-relaxed">
                  {desc}
                </p>
                <div
                  aria-hidden="true"
                  className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(212,175,143,0.2) 0%, transparent 70%)",
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section
        className="relative z-10 max-w-5xl mx-auto px-6 py-24"
        data-ocid="about.cta_section"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card glow-gold rounded-[2.5rem] p-12 md:p-16 text-center relative overflow-hidden"
          style={{
            border: "1px solid rgba(212,175,143,0.5)",
            background:
              "linear-gradient(135deg, rgba(245,241,232,0.7) 0%, rgba(232,220,200,0.5) 50%, rgba(245,241,232,0.7) 100%)",
          }}
        >
          {/* Decorative rings */}
          {[220, 340, 460].map((size, i) => (
            <div
              key={size}
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 pointer-events-none"
              style={{
                width: size,
                height: size,
                marginLeft: -size / 2,
                marginTop: -size / 2,
                border: `1px solid rgba(196,149,106,${0.15 - i * 0.04})`,
                borderRadius: "50%",
                animation:
                  i % 2 === 0
                    ? `spin-slow ${20 + i * 8}s linear infinite`
                    : `spin-reverse ${24 + i * 6}s linear infinite`,
              }}
            />
          ))}

          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center animate-float"
                style={{
                  background: "linear-gradient(135deg, #C4956A, #D4AF8F)",
                  boxShadow: "0 0 40px rgba(196,149,106,0.5)",
                }}
              >
                <Sparkles className="w-9 h-9 text-[#F5F1E8]" />
              </div>
            </div>

            <h2
              className="font-heading text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ready for Your{" "}
              <span className="text-gradient-gold italic">Transformation?</span>
            </h2>
            <p className="text-[#5C3D2E]/70 font-body text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Join 500+ brides and 50+ celebrities who trusted Rajatlaxmii for
              their most important moments. Book your consultation today and
              experience luxury beauty at its finest.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:09011551965"
                data-ocid="about.cta_call_button"
                className="btn-premium inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-heading text-base font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <Phone className="w-5 h-5" />
                Book Now — Call Us
              </a>
              <a
                href="https://wa.me/919011551965"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="about.cta_whatsapp_button"
                className="glass-card glow-soft inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-body text-base text-[#5C3D2E] hover:glow-gold transition-smooth"
                style={{ border: "1px solid rgba(212,175,143,0.5)" }}
              >
                <Users className="w-5 h-5 text-[#C4956A]" />
                WhatsApp Enquiry
              </a>
            </div>

            <p className="text-xs text-[#5C3D2E]/50 font-body mt-6">
              3rd Floor, Pioneer Tower, Kalyani Nagar, Satara, Maharashtra
              415001
            </p>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}

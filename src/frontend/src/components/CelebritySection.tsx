import { Quote, Star } from "lucide-react";

const celebrities = [
  {
    name: "Priya Deshmukh",
    role: "Marathi Film Actress",
    quote:
      "Rajatlaxmii transformed my look for the film premiere. The airbrushed finish held through an 8-hour shoot under intense studio lights. Absolutely phenomenal craft.",
    work: "Film Premiere Makeup",
    rating: 5,
  },
  {
    name: "Sneha Jadhav",
    role: "Television Star, Zee Marathi",
    quote:
      "I've worked with makeup artists across Mumbai — none match the precision and artistry I experience every time at Rajatlaxmii's studio. My go-to for every shoot.",
    work: "TV Show & Photoshoots",
    rating: 5,
  },
  {
    name: "Ruchika Patil",
    role: "Fashion Model & Influencer",
    quote:
      "The studio's attention to detail is unmatched. They understand camera lighting, editorial aesthetics, and how to make skin look luminous — true professionals.",
    work: "Brand Campaign Makeup",
    rating: 5,
  },
  {
    name: "Ananya Kulkarni",
    role: "Award-Winning Dancer",
    quote:
      "For my classical dance performance and the photoshoot that followed, Rajatlaxmii created a look that was both stage-ready and exquisitely feminine. Stunning work.",
    work: "Stage Performance Makeup",
    rating: 5,
  },
];

export default function CelebritySection() {
  return (
    <section
      data-ocid="celebrity.section"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #3E2723 0%, #5C3D2E 40%, #3E2723 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 500,
          height: 500,
          background: "#D4AF8F",
          opacity: 0.08,
          top: "-10%",
          right: "-10%",
        }}
      />
      <div
        className="orb animate-float-slow"
        style={{
          width: 300,
          height: 300,
          background: "#C4956A",
          opacity: 0.06,
          bottom: "10%",
          left: "-5%",
        }}
      />

      {/* Animated gold ring */}
      <div
        className="absolute animate-spin-slow pointer-events-none"
        style={{
          width: 600,
          height: 600,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          border: "1px solid rgba(212,175,143,0.1)",
          borderRadius: "50%",
        }}
      />

      {/* Drifting sparkles */}
      {[
        { id: "sp1", size: 4, l: "0%", t: "0%", delay: "0s" },
        { id: "sp2", size: 6, l: "8.3%", t: "7.7%", delay: "0.35s" },
        { id: "sp3", size: 8, l: "16.6%", t: "15.4%", delay: "0.7s" },
        { id: "sp4", size: 4, l: "24.9%", t: "23.1%", delay: "1.05s" },
        { id: "sp5", size: 6, l: "33.2%", t: "30.8%", delay: "1.4s" },
        { id: "sp6", size: 8, l: "41.5%", t: "38.5%", delay: "1.75s" },
        { id: "sp7", size: 4, l: "49.8%", t: "46.2%", delay: "2.1s" },
        { id: "sp8", size: 6, l: "58.1%", t: "53.9%", delay: "0s" },
        { id: "sp9", size: 8, l: "66.4%", t: "61.6%", delay: "0.35s" },
        { id: "sp10", size: 4, l: "74.7%", t: "69.3%", delay: "0.7s" },
        { id: "sp11", size: 6, l: "83%", t: "77%", delay: "1.05s" },
        { id: "sp12", size: 8, l: "91.3%", t: "84.7%", delay: "1.4s" },
      ].map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full animate-twinkle pointer-events-none"
          style={{
            width: s.size,
            height: s.size,
            left: s.l,
            top: s.t,
            background: "#D4AF8F",
            opacity: 0.4,
            animationDelay: s.delay,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-dark glow-soft mb-6">
            <Star className="w-4 h-4 text-[#D4AF8F] fill-current" />
            <span className="text-[#D4AF8F] text-xs tracking-widest uppercase font-body">
              Trusted by Celebrities
            </span>
            <Star className="w-4 h-4 text-[#D4AF8F] fill-current" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5F1E8] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The Artist Behind
            <br />
            <span className="text-gradient-gold italic">The Stars</span>
          </h2>
          <hr className="luxury-divider w-48 mx-auto mb-6" />
          <p className="text-[#F5F1E8]/60 max-w-2xl mx-auto font-body">
            From Marathi cinema to national brand campaigns — celebrities across
            Maharashtra choose Rajatlaxmii for their most important moments.
          </p>
        </div>

        {/* Celebrity cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {celebrities.map((celeb, i) => (
            <div
              key={celeb.name}
              data-ocid={`celebrity.item.${i + 1}`}
              className="relative glass-card-dark rounded-3xl p-8 card-hover"
            >
              {/* Quote mark */}
              <Quote
                className="absolute top-6 right-6 w-10 h-10 opacity-15"
                style={{ color: "#D4AF8F" }}
              />

              {/* Floating orb */}
              <div
                className="absolute -top-3 -right-3 w-6 h-6 rounded-full animate-float"
                style={{
                  background: "linear-gradient(135deg, #D4AF8F, #C4956A)",
                  animationDelay: `${i * 0.6}s`,
                  opacity: 0.7,
                }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].slice(0, celeb.rating).map((n) => (
                  <Star
                    key={n}
                    className="w-4 h-4 fill-[#D4AF8F] text-[#D4AF8F]"
                  />
                ))}
              </div>

              <blockquote className="text-[#F5F1E8]/85 text-sm leading-relaxed mb-6 font-body italic">
                "{celeb.quote}"
              </blockquote>

              <hr className="luxury-divider-sm mb-4" />

              <div className="flex items-center justify-between">
                <div>
                  <div
                    className="font-bold text-[#D4AF8F]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {celeb.name}
                  </div>
                  <div className="text-[#F5F1E8]/50 text-xs font-body">
                    {celeb.role}
                  </div>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-body tracking-wide"
                  style={{
                    background: "rgba(212,175,143,0.15)",
                    color: "#D4AF8F",
                    border: "1px solid rgba(212,175,143,0.25)",
                  }}
                >
                  {celeb.work}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Compliment banner */}
        <div
          className="mt-16 rounded-3xl p-10 text-center relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(212,175,143,0.1), rgba(196,149,106,0.05))",
            border: "1px solid rgba(212,175,143,0.2)",
          }}
        >
          <div
            className="orb animate-pulse-glow"
            style={{
              width: 300,
              height: 300,
              background: "#D4AF8F",
              opacity: 0.06,
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
            }}
          />
          <div className="relative z-10">
            <p
              className="text-3xl font-bold text-[#D4AF8F] mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              ✦ &nbsp;50+ Celebrity Collaborations &nbsp; ✦
            </p>
            <p className="text-[#F5F1E8]/60 font-body">
              Marathi cinema · Television stars · Brand ambassadors · Fashion
              models
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

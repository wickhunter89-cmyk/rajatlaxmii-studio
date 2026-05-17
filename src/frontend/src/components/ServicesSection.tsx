import { Sparkles } from "lucide-react";

const services = [
  {
    icon: "💍",
    title: "Bridal Makeup",
    desc: "Timeless, flawless bridal looks crafted for your most special day. From traditional to contemporary, every detail perfected.",
    highlight: "Most Popular",
    price: "Starting ₹8,000",
  },
  {
    icon: "✨",
    title: "Party & Event Makeup",
    desc: "Glamorous looks that photograph beautifully. Perfect for receptions, sangeet, cocktail evenings, and milestone celebrations.",
    price: "Starting ₹3,500",
  },
  {
    icon: "🎬",
    title: "Celebrity & Editorial",
    desc: "High-fashion and camera-ready looks for film shoots, magazine spreads, brand campaigns, and TV appearances.",
    highlight: "Celebrity Choice",
    price: "Starting ₹12,000",
  },
  {
    icon: "🌸",
    title: "Pre-Bridal Treatment",
    desc: "Comprehensive skin prep treatments including facials, glow packages, and skin rejuvenation for a radiant base.",
    price: "Starting ₹2,500",
  },
  {
    icon: "💄",
    title: "HD & Airbrush Makeup",
    desc: "Ultra-smooth, long-lasting airbrushed finish that looks perfect under any lighting — ideal for weddings and shoots.",
    price: "Starting ₹6,000",
  },
  {
    icon: "💅",
    title: "Saloon & Hair Services",
    desc: "Complete hair styling, treatments, and coloring services. Signature blowouts, updos, and hair spa services.",
    price: "Starting ₹1,500",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      data-ocid="services.section"
      className="relative overflow-hidden py-28"
      style={{
        background:
          "linear-gradient(180deg, #E8DCC8 0%, #F5F1E8 50%, #E8DCC8 100%)",
      }}
    >
      {/* Background blur orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 500,
          height: 500,
          background: "#D4AF8F",
          opacity: 0.1,
          top: "10%",
          right: "-10%",
        }}
      />
      <div
        className="orb animate-float-slow"
        style={{
          width: 350,
          height: 350,
          background: "#8B7355",
          opacity: 0.08,
          bottom: "5%",
          left: "-8%",
        }}
      />

      {/* Spinning decorative ring */}
      <div
        className="absolute animate-spin-slow pointer-events-none"
        style={{
          width: 700,
          height: 700,
          top: "50%",
          right: "-20%",
          transform: "translateY(-50%)",
          border: "1px solid rgba(196,149,106,0.08)",
          borderRadius: "50%",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6">
            <Sparkles className="w-4 h-4 text-[#C4956A]" />
            <span className="text-[#5C3D2E] text-xs tracking-widest uppercase font-body">
              Our Expertise
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6 text-[#3E2723]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Luxury Services
            <br />
            <span className="text-gradient-gold italic">Crafted for You</span>
          </h2>
          <hr className="luxury-divider w-48 mx-auto mb-6" />
          <p className="text-[#5C3D2E]/70 max-w-2xl mx-auto font-body text-lg">
            Each service is a masterclass in beauty — tailored to your unique
            features, personality, and the occasion that deserves nothing less
            than perfection.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              data-ocid={`services.item.${i + 1}`}
              className="group relative glass-card glow-warm card-hover rounded-3xl p-8"
            >
              {/* Highlight badge */}
              {svc.highlight && (
                <span
                  className="absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-body tracking-widest text-white uppercase"
                  style={{
                    background: "linear-gradient(135deg, #C4956A, #8B7355)",
                  }}
                >
                  {svc.highlight}
                </span>
              )}

              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-3xl transition-smooth group-hover:scale-110"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,143,0.3), rgba(196,149,106,0.2))",
                }}
              >
                {svc.icon}
              </div>

              {/* 3D floating element */}
              <div
                className="absolute top-6 right-6 w-8 h-8 rounded-full opacity-30 animate-float"
                style={{
                  background: "linear-gradient(135deg, #D4AF8F, #C4956A)",
                  animationDelay: `${i * 0.5}s`,
                }}
              />

              <h3
                className="text-xl font-bold text-[#3E2723] mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {svc.title}
              </h3>
              <p className="text-[#5C3D2E]/75 text-sm leading-relaxed mb-6 font-body">
                {svc.desc}
              </p>
              <div
                className="text-sm font-semibold font-body"
                style={{ color: "#C4956A" }}
              >
                {svc.price}
              </div>
            </div>
          ))}
        </div>

        {/* CTA below services */}
        <div className="text-center mt-16">
          <button
            type="button"
            data-ocid="services.book_button"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-luxury px-10 py-4 rounded-full text-sm tracking-widest uppercase font-body"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </section>
  );
}

import { Instagram, Phone, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section
      data-ocid="cta.section"
      className="relative py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #5C3D2E 0%, #8B7355 40%, #C4956A 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 600,
          height: 600,
          background: "#F5F1E8",
          opacity: 0.06,
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />
      <div
        className="orb animate-float-slow"
        style={{
          width: 300,
          height: 300,
          background: "#D4AF8F",
          opacity: 0.15,
          top: "-10%",
          right: "5%",
        }}
      />
      <div
        className="orb"
        style={{
          width: 250,
          height: 250,
          background: "#3E2723",
          opacity: 0.2,
          bottom: "-5%",
          left: "5%",
        }}
      />

      {/* Spinning rings */}
      {[700, 500, 350].map((size, i) => (
        <div
          key={size}
          className="absolute pointer-events-none"
          style={{
            width: size,
            height: size,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            border: `1px solid rgba(245,241,232,${0.08 - i * 0.02})`,
            borderRadius: "50%",
            animation:
              i % 2 === 0
                ? `spin-slow ${18 + i * 6}s linear infinite`
                : `spin-reverse ${22 + i * 6}s linear infinite`,
          }}
        />
      ))}

      {/* Drifting shapes */}
      {[
        {
          id: "d1",
          w: 30,
          h: 30,
          l: "0%",
          t: "0%",
          bg: "rgba(245,241,232,0.05)",
          br: "50%",
          delay: "0s",
        },
        {
          id: "d2",
          w: 45,
          h: 45,
          l: "16.6%",
          t: "13.5%",
          bg: "rgba(245,241,232,0.08)",
          br: "12px",
          delay: "0.8s",
        },
        {
          id: "d3",
          w: 60,
          h: 60,
          l: "33.2%",
          t: "27%",
          bg: "rgba(245,241,232,0.11)",
          br: "50%",
          delay: "1.6s",
        },
        {
          id: "d4",
          w: 45,
          h: 45,
          l: "49.8%",
          t: "40.5%",
          bg: "rgba(245,241,232,0.05)",
          br: "12px",
          delay: "2.4s",
        },
        {
          id: "d5",
          w: 60,
          h: 60,
          l: "66.4%",
          t: "54%",
          bg: "rgba(245,241,232,0.08)",
          br: "50%",
          delay: "3.2s",
        },
        {
          id: "d6",
          w: 75,
          h: 75,
          l: "83%",
          t: "67.5%",
          bg: "rgba(245,241,232,0.11)",
          br: "12px",
          delay: "0s",
        },
      ].map((s) => (
        <div
          key={s.id}
          className="absolute pointer-events-none animate-drift"
          style={{
            width: s.w,
            height: s.h,
            left: s.l,
            top: s.t,
            background: s.bg,
            borderRadius: s.br,
            animationDelay: s.delay,
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            background: "rgba(245,241,232,0.15)",
            border: "1px solid rgba(245,241,232,0.3)",
          }}
        >
          <Sparkles className="w-4 h-4 text-[#F5F1E8]" />
          <span className="text-[#F5F1E8] text-xs tracking-widest uppercase font-body">
            Begin Your Transformation
          </span>
        </div>

        <h2
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#F5F1E8] mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Your Most Beautiful
          <br />
          <span
            className="italic"
            style={{
              background: "linear-gradient(135deg, #F5F1E8, #E8DCC8, #D4AF8F)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Day Awaits You
          </span>
        </h2>

        <p className="text-[#F5F1E8]/80 text-lg md:text-xl font-body mb-12 max-w-2xl mx-auto leading-relaxed">
          Don't leave your most important moments to chance. Book with Satara's
          most trusted and celebrated makeup studio — where every face is a
          canvas and every look is a masterpiece.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <a
            href="https://wa.me/919011551965"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="cta.whatsapp_button"
            className="flex items-center justify-center gap-3 px-10 py-5 rounded-full text-sm tracking-widest uppercase font-body transition-smooth hover:scale-105"
            style={{
              background: "#25D366",
              color: "white",
              boxShadow: "0 8px 32px rgba(37,211,102,0.5)",
            }}
          >
            <svg
              className="w-5 h-5 fill-white"
              viewBox="0 0 24 24"
              aria-hidden="true"
              role="img"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.12 1.524 5.857L.057 23.882a.5.5 0 0 0 .614.644l6.23-1.638A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5.134-1.452l-.369-.219-3.821 1.003 1.02-3.717-.241-.38A9.797 9.797 0 0 1 2.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
            </svg>
            Book on WhatsApp
          </a>
          <a
            href="tel:+919011551965"
            data-ocid="cta.call_button"
            className="flex items-center justify-center gap-3 px-10 py-5 rounded-full text-sm tracking-widest uppercase font-body transition-smooth hover:scale-105"
            style={{
              background: "rgba(245,241,232,0.2)",
              color: "#F5F1E8",
              border: "2px solid rgba(245,241,232,0.4)",
              backdropFilter: "blur(12px)",
            }}
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <a
            href="https://instagram.com/rajatlaxmii_makeupartist"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="cta.instagram_button"
            className="flex items-center justify-center gap-3 px-10 py-5 rounded-full text-sm tracking-widest uppercase font-body transition-smooth hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, #f58529 0%, #dd2a7b 50%, #515bd4 100%)",
              color: "white",
              boxShadow: "0 8px 32px rgba(221,42,123,0.4)",
            }}
          >
            <Instagram className="w-5 h-5" />
            Follow Us
          </a>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: "500+", label: "Brides Transformed" },
            { num: "50+", label: "Celebrity Clients" },
            { num: "8+", label: "Years of Artistry" },
            { num: "5.0", label: "Average Rating" },
          ].map(({ num, label }) => (
            <div
              key={label}
              className="rounded-2xl p-4 text-center"
              style={{
                background: "rgba(245,241,232,0.12)",
                border: "1px solid rgba(245,241,232,0.2)",
              }}
            >
              <div
                className="text-3xl font-bold text-[#F5F1E8] mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {num}
              </div>
              <div className="text-[#F5F1E8]/60 text-xs font-body tracking-wide">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

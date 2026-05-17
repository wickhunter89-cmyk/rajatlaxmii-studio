import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How far in advance should I book bridal makeup?",
    a: "We recommend booking 3–6 months in advance, especially for peak wedding season (October–February). Popular dates fill up quickly. A small advance secures your date.",
  },
  {
    q: "Do you offer makeup trials before the wedding?",
    a: "Absolutely! A bridal trial is strongly recommended and included in most packages. We suggest scheduling it 4–6 weeks before your wedding so we can fine-tune everything perfectly.",
  },
  {
    q: "What products do you use?",
    a: "We use exclusively premium international brands including MAC, Charlotte Tilbury, Huda Beauty, NARS, Giorgio Armani, and Dior. All products are skin-safe, long-lasting, and camera-ready.",
  },
  {
    q: "How long does the makeup last?",
    a: "With our HD setting techniques, bridal makeup lasts 14–18 hours. Airbrush makeup is especially durable and resistant to tears, humidity, and sweat — perfect for emotional wedding moments!",
  },
  {
    q: "Do you provide at-home or destination makeup services?",
    a: "Yes, we offer home visits and destination services for an additional travel charge. Please contact us with your location and date for a custom quote.",
  },
  {
    q: "What is included in the bridal package?",
    a: "Bridal packages typically include pre-bridal skin consultation, makeup trial, wedding day makeup, touch-up kit, and a complimentary party look if booked together. Contact us for detailed package breakdowns.",
  },
  {
    q: "Do you also do hair styling?",
    a: "Yes! Our full-service saloon offers hair styling for all occasions — updos, extensions, blowouts, and more. We can handle your complete look from head to toe.",
  },
  {
    q: "What are your payment terms?",
    a: "A 30% advance is required to confirm bookings. The balance is due on the day of service. We accept bank transfers, UPI, and cash. No hidden charges.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-ocid="faq.section"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #3E2723 0%, #5C3D2E 50%, #3E2723 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 400,
          height: 400,
          background: "#D4AF8F",
          opacity: 0.08,
          top: "5%",
          right: "-8%",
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

      {/* Sparkles */}
      {[
        { id: "fq1", l: "0%", t: "0%", fs: 10, delay: "0s" },
        { id: "fq2", l: "10.3%", t: "8.7%", fs: 14, delay: "0.4s" },
        { id: "fq3", l: "20.6%", t: "17.4%", fs: 18, delay: "0.8s" },
        { id: "fq4", l: "30.9%", t: "26.1%", fs: 10, delay: "1.2s" },
        { id: "fq5", l: "41.2%", t: "34.8%", fs: 14, delay: "1.6s" },
        { id: "fq6", l: "51.5%", t: "43.5%", fs: 18, delay: "2s" },
        { id: "fq7", l: "61.8%", t: "52.2%", fs: 10, delay: "0s" },
        { id: "fq8", l: "72.1%", t: "60.9%", fs: 14, delay: "0.4s" },
        { id: "fq9", l: "82.4%", t: "69.6%", fs: 18, delay: "0.8s" },
        { id: "fq10", l: "92.7%", t: "78.3%", fs: 10, delay: "1.2s" },
      ].map((s) => (
        <div
          key={s.id}
          className="absolute animate-twinkle pointer-events-none"
          style={{
            left: s.l,
            top: s.t,
            color: "#D4AF8F",
            fontSize: s.fs,
            opacity: 0.3,
            animationDelay: s.delay,
          }}
        >
          ✦
        </div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-dark glow-soft mb-6">
            <span className="text-[#D4AF8F] text-xs tracking-widest uppercase font-body">
              ✦ Questions & Answers
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5F1E8] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Frequently Asked
            <br />
            <span className="text-gradient-gold italic">Questions</span>
          </h2>
          <hr className="luxury-divider w-32 mx-auto" />
        </div>

        {/* FAQ accordion */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              data-ocid={`faq.item.${i + 1}`}
              className="glass-card-dark rounded-2xl overflow-hidden transition-smooth"
              style={{
                boxShadow:
                  open === i ? "0 8px 32px rgba(212,175,143,0.2)" : "none",
              }}
            >
              <button
                type="button"
                data-ocid={`faq.toggle.${i + 1}`}
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-[#F5F1E8] font-body font-medium pr-4 leading-relaxed">
                  {faq.q}
                </span>
                <span className="flex-shrink-0 text-[#D4AF8F]">
                  {open === i ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-6">
                  <p className="text-[#F5F1E8]/70 text-sm leading-relaxed font-body">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

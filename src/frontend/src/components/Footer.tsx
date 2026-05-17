import { Instagram, MapPin, Phone, Sparkles } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      id="contact"
      data-ocid="footer"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #3E2723 0%, #5C3D2E 50%, #3E2723 100%)",
      }}
    >
      {/* Decorative orbs */}
      <div
        className="orb w-96 h-96 opacity-10 top-0 left-0 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "#D4AF8F" }}
      />
      <div
        className="orb w-80 h-80 opacity-10 bottom-0 right-0 translate-x-1/3 translate-y-1/3"
        style={{ background: "#C4956A" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-[#D4AF8F]" />
              <span
                className="text-2xl font-bold text-[#F5F1E8]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Rajatlaxmii
              </span>
            </div>
            <p className="text-[#D4AF8F]/80 text-sm leading-relaxed mb-4 font-body">
              Premium Makeup Artist &amp; Saloon. Transforming beauty dreams
              into reality with artistic mastery and luxury care.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/rajatlaxmii_makeupartist"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram_link"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-smooth hover:scale-110"
                style={{
                  background:
                    "linear-gradient(135deg, #f58529, #dd2a7b, #8134af, #515bd4)",
                }}
                aria-label="Follow on Instagram"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://wa.me/919011551965"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp_link"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-smooth hover:scale-110"
                style={{ backgroundColor: "#25D366" }}
                aria-label="Message on WhatsApp"
              >
                <svg
                  className="w-5 h-5 text-white fill-white"
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label="WhatsApp"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.12 1.524 5.857L.057 23.882a.5.5 0 0 0 .614.644l6.23-1.638A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5.134-1.452l-.369-.219-3.821 1.003 1.02-3.717-.241-.38A9.797 9.797 0 0 1 2.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-[#D4AF8F] text-lg font-semibold mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-[#C4956A] mt-1 flex-shrink-0" />
                <a
                  href="tel:+919011551965"
                  data-ocid="footer.phone_link"
                  className="text-[#F5F1E8]/80 text-sm font-body hover:text-[#D4AF8F] transition-colors"
                >
                  +91 90115 51965
                </a>
              </div>
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-[#C4956A] mt-1 flex-shrink-0" />
                <address className="text-[#F5F1E8]/80 text-sm font-body not-italic leading-relaxed">
                  3rd Floor, Pioneer Tower,
                  <br />
                  Visava Naka, opposite to Satara Diagnostic Centre,
                  <br />
                  Kalyani Nagar, Powai Naka,
                  <br />
                  Satara, Maharashtra 415001
                </address>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3
              className="text-[#D4AF8F] text-lg font-semibold mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Studio Hours
            </h3>
            <div className="space-y-2 font-body text-sm">
              {[
                { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
                { day: "Saturday", hours: "8:00 AM – 9:00 PM" },
                { day: "Sunday", hours: "By Appointment" },
              ].map(({ day, hours }) => (
                <div key={day} className="flex justify-between gap-4">
                  <span className="text-[#F5F1E8]/70">{day}</span>
                  <span className="text-[#D4AF8F]">{hours}</span>
                </div>
              ))}
            </div>
            <div
              className="mt-6 p-4 rounded-xl"
              style={{
                background: "rgba(212,175,143,0.1)",
                border: "1px solid rgba(212,175,143,0.2)",
              }}
            >
              <p className="text-[#D4AF8F] text-xs font-body">
                ✨ Special bridal packages available. Contact us for customised
                quotes.
              </p>
            </div>
          </div>
        </div>

        <hr className="luxury-divider mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-body">
          <p className="text-[#F5F1E8]/50">
            &copy; {currentYear} Rajatlaxmii Makeup Artist &amp; Saloon. All
            rights reserved.
          </p>
          <p className="text-[#F5F1E8]/40">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF8F]/60 hover:text-[#D4AF8F] transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

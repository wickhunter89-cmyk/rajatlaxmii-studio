import { MapPin, Navigation, Phone } from "lucide-react";

export default function MapSection() {
  const address =
    "3rd Floor, Pioneer Tower, Visava Naka, Satara, Maharashtra 415001";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section
      data-ocid="map.section"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #E8DCC8 0%, #F5F1E8 50%, #E8DCC8 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="orb animate-float-slow"
        style={{
          width: 350,
          height: 350,
          background: "#C4956A",
          opacity: 0.1,
          top: "0%",
          right: "0%",
        }}
      />
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 250,
          height: 250,
          background: "#D4AF8F",
          opacity: 0.08,
          bottom: "10%",
          left: "-5%",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6">
            <MapPin className="w-4 h-4 text-[#C4956A]" />
            <span className="text-[#5C3D2E] text-xs tracking-widest uppercase font-body">
              Find Us
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Visit Our
            <br />
            <span className="text-gradient-gold italic">Luxury Studio</span>
          </h2>
          <hr className="luxury-divider w-32 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map embed */}
          <div
            className="rounded-3xl overflow-hidden glow-soft"
            style={{
              height: 420,
              boxShadow: "0 8px 48px rgba(139,115,85,0.2)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3797.6!2d74.0!3d17.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc238f5c00e3f67%3A0x12345!2sPioneer+Tower%2C+Visava+Naka%2C+Satara!5e0!3m2!1sen!2sin!4v1700000000000"
              title="Rajatlaxmii Studio Location"
              className="w-full h-full"
              style={{ border: 0, filter: "sepia(20%) saturate(1.2)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Info card */}
          <div className="space-y-6">
            <div className="glass-card glow-soft rounded-3xl p-8">
              <h3
                className="text-2xl font-bold text-[#3E2723] mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Rajatlaxmii Makeup Artist &amp; Saloon
              </h3>

              <div className="space-y-5">
                <div className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #C4956A, #8B7355)",
                    }}
                  >
                    <MapPin className="w-5 h-5 text-[#F5F1E8]" />
                  </div>
                  <div>
                    <div className="text-xs font-body text-[#8B7355] uppercase tracking-widest mb-1">
                      Address
                    </div>
                    <address className="text-[#3E2723] text-sm font-body not-italic leading-relaxed">
                      3rd Floor, Pioneer Tower, Visava Naka,
                      <br />
                      opposite to Satara Diagnostic Centre,
                      <br />
                      Kalyani Nagar, Powai Naka,
                      <br />
                      Satara, Maharashtra 415001
                    </address>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #C4956A, #8B7355)",
                    }}
                  >
                    <Phone className="w-5 h-5 text-[#F5F1E8]" />
                  </div>
                  <div>
                    <div className="text-xs font-body text-[#8B7355] uppercase tracking-widest mb-1">
                      Phone
                    </div>
                    <a
                      href="tel:+919011551965"
                      data-ocid="map.phone_link"
                      className="text-[#3E2723] text-sm font-body hover:text-[#C4956A] transition-colors"
                    >
                      +91 90115 51965
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="map.directions_button"
                className="mt-8 flex items-center justify-center gap-2 w-full py-4 rounded-2xl btn-luxury text-sm tracking-widest uppercase font-body"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

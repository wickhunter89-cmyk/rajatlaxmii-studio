import { X, ZoomIn } from "lucide-react";
import { useState } from "react";

const photos = [
  {
    src: "/assets/portfolio/photo1.png",
    label: "Bridal Transformation",
    tag: "Bridal",
  },
  {
    src: "/assets/portfolio/photo2.png",
    label: "Golden Hour Glow",
    tag: "Editorial",
  },
  {
    src: "/assets/portfolio/photo3.png",
    label: "Reception Elegance",
    tag: "Party",
  },
  {
    src: "/assets/portfolio/photo4.png",
    label: "Silk Saree Bridal",
    tag: "Bridal",
  },
  { src: "/assets/portfolio/photo5.png", label: "Sangeet Glam", tag: "Event" },
  {
    src: "/assets/portfolio/photo6.png",
    label: "Cinematic Bridal",
    tag: "Celebrity",
  },
  {
    src: "/assets/portfolio/photo7.png",
    label: "Mehndi Morning",
    tag: "Bridal",
  },
  {
    src: "/assets/portfolio/photo8.png",
    label: "High Fashion Look",
    tag: "Editorial",
  },
  { src: "/assets/portfolio/photo9.png", label: "Classic Glam", tag: "Party" },
  {
    src: "/assets/portfolio/photo10.png",
    label: "Royal Bridal Look",
    tag: "Celebrity",
  },
];

const tags = ["All", "Bridal", "Celebrity", "Editorial", "Party", "Event"];

export default function PortfolioSection() {
  const [activeTag, setActiveTag] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    activeTag === "All" ? photos : photos.filter((p) => p.tag === activeTag);

  return (
    <section
      id="portfolio"
      data-ocid="portfolio.section"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #F5F1E8 0%, #EDE3D0 50%, #F5F1E8 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: "#C4956A",
          opacity: 0.08,
          top: "20%",
          left: "-5%",
        }}
      />
      <div
        className="orb animate-float-slow"
        style={{
          width: 300,
          height: 300,
          background: "#D4AF8F",
          opacity: 0.1,
          bottom: "10%",
          right: "0%",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6">
            <span className="text-[#5C3D2E] text-xs tracking-widest uppercase font-body">
              ✨ Portfolio
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Art in Every
            <br />
            <span className="text-gradient-gold italic">Brushstroke</span>
          </h2>
          <hr className="luxury-divider w-32 mx-auto mb-6" />
          <p className="text-[#5C3D2E]/70 max-w-xl mx-auto font-body">
            A glimpse into the transformations, editorial masterpieces, and
            bridal stories we've crafted.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tags.map((tag) => (
            <button
              type="button"
              key={tag}
              data-ocid={`portfolio.filter.${tag.toLowerCase()}_tab`}
              onClick={() => setActiveTag(tag)}
              className={`px-6 py-2 rounded-full text-xs tracking-widest uppercase font-body transition-smooth ${
                activeTag === tag
                  ? "btn-luxury"
                  : "glass-card text-[#5C3D2E] hover:text-[#C4956A]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((photo, i) => (
            <button
              type="button"
              key={photo.src}
              data-ocid={`portfolio.item.${i + 1}`}
              aria-label={`View ${photo.label}`}
              className={`group relative rounded-2xl overflow-hidden card-hover cursor-pointer text-left ${
                i % 5 === 0 ? "row-span-2" : ""
              }`}
              style={{
                height: i % 5 === 0 ? 380 : 200,
                boxShadow: "0 4px 24px rgba(139,115,85,0.12)",
                background: "transparent",
                border: "none",
                padding: 0,
                display: "block",
                width: "100%",
              }}
              onClick={() => setLightbox(photos.indexOf(photo))}
            >
              <img
                src={photo.src}
                alt={photo.label}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4"
                style={{
                  background:
                    "linear-gradient(to top, rgba(62,39,35,0.8), transparent)",
                }}
              >
                <ZoomIn className="absolute top-4 right-4 w-5 h-5 text-white" />
                <span className="text-white text-xs font-body tracking-widest uppercase">
                  {photo.tag}
                </span>
                <span className="text-[#D4AF8F] font-heading text-sm">
                  {photo.label}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox !== null && (
          // biome-ignore lint/a11y/useKeyWithClickEvents: dialog handles Escape natively
          <dialog
            open
            aria-label="Photo lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center m-0 p-0 border-none w-full h-full max-w-none max-h-none"
            style={{
              background: "rgba(62,39,35,0.9)",
              backdropFilter: "blur(12px)",
            }}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              data-ocid="portfolio.lightbox.close_button"
              className="absolute top-6 right-6 text-white hover:text-[#D4AF8F] transition-colors"
              aria-label="Close lightbox"
              onClick={() => setLightbox(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              onKeyUp={(e) => e.stopPropagation()}
              className="max-w-3xl max-h-[90vh] rounded-3xl overflow-hidden"
            >
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].label}
                className="max-w-full max-h-[85vh] object-contain"
              />
              <div
                className="p-4 text-center"
                style={{ background: "rgba(62,39,35,0.95)" }}
              >
                <p className="text-[#D4AF8F] font-heading text-lg">
                  {photos[lightbox].label}
                </p>
                <p className="text-white/60 text-xs tracking-widest font-body uppercase">
                  {photos[lightbox].tag}
                </p>
              </div>
            </div>
          </dialog>
        )}
      </div>
    </section>
  );
}

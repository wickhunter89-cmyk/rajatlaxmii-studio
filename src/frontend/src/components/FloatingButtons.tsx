import { Instagram } from "lucide-react";

export default function FloatingButtons() {
  return (
    <>
      {/* WhatsApp — bottom right */}
      <a
        href="https://wa.me/919011551965"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="floating.whatsapp_button"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-glow transition-smooth hover:scale-110 hover:shadow-glow-lg"
        style={{
          backgroundColor: "#25D366",
          boxShadow: "0 4px 24px rgba(37,211,102,0.5)",
        }}
      >
        <svg
          className="w-7 h-7 fill-white"
          viewBox="0 0 24 24"
          role="img"
          aria-label="WhatsApp"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.12 1.524 5.857L.057 23.882a.5.5 0 0 0 .614.644l6.23-1.638A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5.134-1.452l-.369-.219-3.821 1.003 1.02-3.717-.241-.38A9.797 9.797 0 0 1 2.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
        </svg>
        <span
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full animate-pulse-glow"
          style={{
            backgroundColor: "#25D366",
            boxShadow: "0 0 8px rgba(37,211,102,0.9)",
          }}
        />
      </a>

      {/* Instagram — bottom left */}
      <a
        href="https://instagram.com/rajatlaxmii_makeupartist"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="floating.instagram_button"
        aria-label="Follow on Instagram"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-glow transition-smooth hover:scale-110"
        style={{
          background:
            "linear-gradient(135deg, #f58529 0%, #dd2a7b 50%, #515bd4 100%)",
          boxShadow: "0 4px 24px rgba(221,42,123,0.5)",
        }}
      >
        <Instagram className="w-7 h-7 text-white" />
      </a>
    </>
  );
}

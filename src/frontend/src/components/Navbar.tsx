import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

const pageLinks = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Our Story", to: "/about" },
  { label: "Bridal Lookbook", to: "/transformations" },
];

const homeAnchors = [
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const routerState = useRouterState();
  const isHome = routerState.location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnchorClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      data-ocid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-2xl shadow-[0_4px_32px_rgba(139,115,85,0.18)] border-b border-[#D4AF8F]/50"
          : "backdrop-blur-md"
      }`}
      style={{
        background: scrolled
          ? "rgba(245,241,232,0.92)"
          : "rgba(245,241,232,0.55)",
        boxShadow: scrolled
          ? "0 4px 32px rgba(196,149,106,0.15), 0 1px 0 rgba(212,175,143,0.3) inset"
          : undefined,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          data-ocid="nav.logo_link"
          className="flex items-center gap-2 group"
          aria-label="Go to home"
        >
          <Sparkles className="w-5 h-5 text-[#C4956A] group-hover:text-[#8B7355] transition-colors" />
          <span
            className="font-heading text-xl font-bold text-gradient-gold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Rajatlaxmii
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {pageLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
              className="text-[#5C3D2E] hover:text-[#C4956A] font-body text-sm tracking-widest uppercase transition-colors duration-300 relative group"
              activeProps={{
                className:
                  "text-[#C4956A] font-body text-sm tracking-widest uppercase transition-colors duration-300 relative group",
              }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C4956A] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          {isHome &&
            homeAnchors.map((link) => (
              <button
                type="button"
                key={link.label}
                data-ocid={`nav.${link.label.toLowerCase()}_link`}
                onClick={() => handleAnchorClick(link.href)}
                className="text-[#5C3D2E] hover:text-[#C4956A] font-body text-sm tracking-widest uppercase transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C4956A] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          <a
            href="tel:+919011551965"
            data-ocid="nav.book_button"
            className="btn-luxury px-6 py-2 rounded-full text-sm tracking-widest uppercase font-body"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          data-ocid="nav.mobile_menu_button"
          className="md:hidden text-[#5C3D2E] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="md:hidden border-t border-[#D4AF8F]/30 px-6 py-8"
          style={{
            background: "rgba(245,241,232,0.98)",
            backdropFilter: "blur(24px)",
            boxShadow: "0 20px 60px rgba(139,115,85,0.2)",
          }}
        >
          <div className="flex flex-col gap-1">
            {pageLinks.map((link, i) => (
              <Link
                key={link.label}
                to={link.to}
                data-ocid={`nav.mobile.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                onClick={() => setMenuOpen(false)}
                className="block py-4 px-4 rounded-2xl text-[#5C3D2E] hover:text-[#C4956A] hover:bg-[#D4AF8F]/10 font-body text-base tracking-widest uppercase transition-all duration-200"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {link.label}
              </Link>
            ))}
            <div className="luxury-divider-sm my-4" />
            <a
              href="tel:+919011551965"
              data-ocid="nav.mobile.book_button"
              onClick={() => setMenuOpen(false)}
              className="btn-luxury px-6 py-4 rounded-full text-sm tracking-widest uppercase font-body text-center mt-2"
            >
              💎 Book Your Session
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

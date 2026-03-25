import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "FILM", href: "#stories" },
  { label: "ARCHIVES", href: "#map" },
  { label: "EDUCATION", href: "#principles" },
  { label: "MEDIA", href: "#stories" },
  { label: "ABOUT", href: "#about" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ocean-deep/95 backdrop-blur-md border-b border-teal"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          aria-label="Lokono — Caribbean Cultural Movement"
          className="flex flex-col leading-none group"
          data-ocid="nav.link"
        >
          <span className="font-display text-2xl font-bold tracking-[0.2em] text-gold-bright group-hover:text-white transition-colors">
            LOKONO
          </span>
          <span className="text-[9px] tracking-[0.35em] text-muted-foreground uppercase font-medium mt-0.5">
            Caribbean Cultural Movement
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-ocid="nav.link"
              className="text-xs tracking-[0.25em] font-semibold text-muted-foreground hover:text-gold transition-colors uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#about"
            data-ocid="nav.primary_button"
            className="text-xs tracking-[0.2em] font-bold uppercase px-5 py-2.5 rounded-sm border border-gold/70 text-gold hover:bg-gold hover:text-ocean-deep transition-all duration-200"
          >
            JOIN
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="lg:hidden text-muted-foreground hover:text-gold transition-colors p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-ocean-deep/98 border-b border-teal overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  data-ocid="nav.link"
                  className="text-sm tracking-[0.25em] font-semibold text-muted-foreground hover:text-gold transition-colors uppercase"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="nav.primary_button"
                className="text-xs tracking-[0.2em] font-bold uppercase px-5 py-3 rounded-sm border border-gold/70 text-gold hover:bg-gold hover:text-ocean-deep transition-all text-center"
              >
                JOIN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

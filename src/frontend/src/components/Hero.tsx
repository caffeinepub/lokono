import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/caribbean-hero.dim_1920x1080.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/80 via-ocean-deep/60 to-ocean-deep/90" />
      <div className="absolute inset-0 pattern-texture" />

      {/* Decorative wave lines */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <svg
          className="absolute bottom-0 left-0 right-0 w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <title>Decorative wave</title>
          <path
            d="M0 60 C360 20 720 100 1080 60 C1260 40 1380 70 1440 60 L1440 120 L0 120 Z"
            fill="oklch(0.18 0.045 220)"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs tracking-[0.5em] uppercase font-semibold text-gold mb-8"
        >
          A Caribbean Cultural Movement
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-[0.06em] text-foreground leading-[1.1] mb-8"
        >
          REVEALING THE <span className="text-gold">TRUE VALUE</span>
          <br />
          OF THE CARIBBEAN
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-20 h-px bg-gold mx-auto mb-8"
        />

        {/* Manifesto excerpt */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12 font-light"
        >
          The Caribbean is more than a place. It is a source of culture, rhythm,
          resilience, creativity, and knowledge that has shaped the world.
          Lokono stands to reveal what has long been hidden.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#map"
            data-ocid="hero.primary_button"
            className="font-display text-xs tracking-[0.3em] font-semibold uppercase px-8 py-4 bg-gold text-ocean-deep hover:bg-gold-bright transition-colors rounded-sm"
          >
            Explore the Map
          </a>
          <a
            href="#about"
            data-ocid="hero.secondary_button"
            className="font-display text-xs tracking-[0.3em] font-semibold uppercase px-8 py-4 border border-gold/50 text-gold hover:border-gold transition-colors rounded-sm"
          >
            Our Mission
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/60"
        aria-hidden="true"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

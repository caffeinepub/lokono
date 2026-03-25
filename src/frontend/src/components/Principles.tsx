import { Eye, Link, Shield, Sparkles, Star, Zap } from "lucide-react";
import { motion } from "motion/react";

const PRINCIPLES = [
  {
    icon: Eye,
    name: "REVEAL",
    description:
      "Uncover hidden Caribbean stories, history, and knowledge that the world has yet to fully encounter.",
  },
  {
    icon: Star,
    name: "ELEVATE",
    description:
      "Celebrate Caribbean culture and creativity, lifting it to the global stage where it rightfully belongs.",
  },
  {
    icon: Zap,
    name: "EMPOWER",
    description:
      "Strengthen Caribbean people and communities through access to knowledge, resources, and platforms.",
  },
  {
    icon: Shield,
    name: "PRESERVE",
    description:
      "Protect heritage, traditions, and indigenous wisdom before they are lost to history and time.",
  },
  {
    icon: Sparkles,
    name: "CREATE",
    description:
      "Build new cultural works, technology, and ideas that carry Caribbean identity into the future.",
  },
  {
    icon: Link,
    name: "CONNECT",
    description:
      "Unite the Caribbean and its global diaspora — spanning generations, borders, and continents.",
  },
];

export function Principles() {
  return (
    <section
      id="principles"
      className="py-24 lg:py-32 bg-ocean-deep pattern-texture"
      data-ocid="principles.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-gold font-semibold mb-3">
            Guiding Principles
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold tracking-[0.05em] text-foreground mb-4">
            THE LOKONO WAY
          </h2>
          <div className="w-16 h-px bg-gold mx-auto" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRINCIPLES.map((principle, i) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                data-ocid={`principles.item.${i + 1}`}
                className="group relative p-7 bg-card border border-teal rounded-sm hover:border-gold/50 transition-all duration-300"
              >
                {/* Corner accent */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold/60" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold/30 group-hover:border-gold/60 transition-colors" />

                <div className="mb-5 w-10 h-10 rounded-sm bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Icon size={18} className="text-gold" />
                </div>

                <h3 className="font-display text-base font-bold tracking-[0.3em] text-foreground mb-3">
                  {principle.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

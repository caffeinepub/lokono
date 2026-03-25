import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { CountryInfo } from "../data/countries";

interface CountryPanelProps {
  country: CountryInfo | null;
  onClose: () => void;
}

export function CountryPanel({ country, onClose }: CountryPanelProps) {
  return (
    <AnimatePresence>
      {country && (
        <motion.div
          key={country.id}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 60 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="absolute top-4 right-4 bottom-4 w-80 lg:w-96 bg-card border border-teal rounded-sm shadow-2xl flex flex-col z-20 overflow-hidden"
          data-ocid="map.panel"
        >
          {/* Header */}
          <div className="p-6 pb-4 border-b border-teal">
            <div className="flex items-start justify-between mb-3">
              <span className="text-[9px] tracking-[0.5em] uppercase text-gold font-semibold">
                Caribbean Nation
              </span>
              <button
                type="button"
                onClick={onClose}
                data-ocid="map.close_button"
                className="text-muted-foreground hover:text-gold transition-colors -mt-1"
                aria-label="Close panel"
              >
                <X size={18} />
              </button>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-[0.08em] text-foreground">
              {country.name.toUpperCase()}
            </h2>
            <p className="text-xs text-muted-foreground mt-1 tracking-wider">
              Capital: {country.capital}
            </p>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
            {/* Cultural tags */}
            <div className="flex flex-wrap gap-2">
              {country.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] tracking-[0.2em] font-bold uppercase px-2.5 py-1 border border-gold/40 text-gold rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              {country.description}
            </p>

            {/* Cultural highlights */}
            <div>
              <h3 className="font-display text-xs tracking-[0.3em] uppercase text-gold mb-3 font-semibold">
                Cultural Highlights
              </h3>
              <ul className="flex flex-col gap-2.5">
                {country.culturalHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="text-gold mt-0.5 shrink-0">◆</span>
                    <span className="text-xs text-muted-foreground leading-relaxed">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="p-6 pt-4 border-t border-teal">
            <button
              type="button"
              data-ocid="map.primary_button"
              className="w-full flex items-center justify-center gap-2 font-display text-xs tracking-[0.25em] font-bold uppercase py-3.5 bg-gold text-ocean-deep hover:bg-gold-bright transition-colors rounded-sm"
            >
              Explore Culture
              <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Play } from "lucide-react";
import { motion } from "motion/react";

const STORIES = [
  {
    id: 1,
    category: "FILM",
    title: "Children of the Drum",
    subtitle: "How Caribbean percussion shaped global music — a documentary",
    hasVideo: true,
    accentColor: "oklch(0.76 0.11 72)",
    bg: "linear-gradient(135deg, oklch(0.20 0.06 240), oklch(0.13 0.04 210))",
  },
  {
    id: 2,
    category: "ARCHIVES",
    title: "The Kalinago Keepers",
    subtitle:
      "Preserving the last pre-Columbian voices of the Eastern Caribbean",
    hasVideo: false,
    bg: "linear-gradient(135deg, oklch(0.18 0.04 180), oklch(0.12 0.035 215))",
    accentColor: "oklch(0.65 0.15 180)",
  },
  {
    id: 3,
    category: "EDUCATION",
    title: "Négritude: A Literary Revolution",
    subtitle: "How Aimé Césaire and Martinique redefined the African diaspora",
    hasVideo: false,
    bg: "linear-gradient(135deg, oklch(0.20 0.06 30), oklch(0.12 0.04 220))",
    accentColor: "oklch(0.72 0.15 40)",
  },
  {
    id: 4,
    category: "FILM",
    title: "The Steel Pan Chronicles",
    subtitle:
      "From colonial yard to Carnegie Hall — the steel pan's global journey",
    hasVideo: true,
    bg: "linear-gradient(135deg, oklch(0.22 0.05 270), oklch(0.13 0.04 218))",
    accentColor: "oklch(0.68 0.14 270)",
  },
  {
    id: 5,
    category: "MEDIA",
    title: "Diaspora Voices Project",
    subtitle:
      "Caribbean people around the world share their stories of identity",
    hasVideo: false,
    bg: "linear-gradient(135deg, oklch(0.19 0.05 150), oklch(0.12 0.04 210))",
    accentColor: "oklch(0.68 0.14 150)",
  },
  {
    id: 6,
    category: "ARCHIVES",
    title: "Maroon Nation",
    subtitle:
      "Jamaica's unconquered Maroon communities and their living legacy",
    hasVideo: true,
    bg: "linear-gradient(135deg, oklch(0.20 0.07 50), oklch(0.13 0.04 215))",
    accentColor: "oklch(0.75 0.14 55)",
  },
];

export function FeaturedStories() {
  return (
    <section
      id="stories"
      className="py-24 lg:py-32 bg-ocean-surface pattern-texture"
      data-ocid="stories.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <p className="text-[10px] tracking-[0.5em] uppercase text-gold font-semibold mb-3">
              Cultural Stories
            </p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold tracking-[0.05em] text-foreground mb-4">
              FEATURED WORKS
            </h2>
            <div className="w-16 h-px bg-gold" />
          </div>
          <button
            type="button"
            data-ocid="stories.secondary_button"
            className="text-xs tracking-[0.2em] font-semibold uppercase text-gold border border-gold/40 hover:border-gold px-6 py-3 rounded-sm transition-colors self-start lg:self-auto"
          >
            View All Works
          </button>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STORIES.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              data-ocid={`stories.item.${story.id}`}
              className="group relative rounded-sm overflow-hidden border border-teal hover:border-gold/40 transition-all duration-300 cursor-pointer"
              style={{ background: story.bg }}
            >
              {/* Visual area */}
              <div className="relative h-48 flex items-center justify-center overflow-hidden">
                {/* Pattern overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `radial-gradient(circle at 30% 70%, ${story.accentColor} 0%, transparent 60%)`,
                  }}
                />

                {/* Play icon */}
                {story.hasVideo && (
                  <div className="relative z-10 w-12 h-12 rounded-full border border-white/30 bg-black/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    <Play
                      size={18}
                      fill="white"
                      className="text-white ml-0.5"
                    />
                  </div>
                )}

                {/* Cultural symbol backdrop */}
                <div
                  className="absolute text-[80px] font-display font-black opacity-[0.04] select-none"
                  style={{ color: story.accentColor }}
                >
                  ◆
                </div>
              </div>

              {/* Content */}
              <div className="p-5 border-t border-teal/50">
                <span
                  className="text-[9px] tracking-[0.4em] font-bold uppercase mb-2 block"
                  style={{ color: story.accentColor }}
                >
                  {story.category}
                </span>
                <h3 className="font-display text-sm font-bold tracking-[0.05em] text-foreground mb-1.5 leading-snug">
                  {story.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {story.subtitle}
                </p>
              </div>

              {/* Hover accent line */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: story.accentColor }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";

export function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 bg-ocean-mid pattern-texture"
      data-ocid="about.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — manifesto */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] tracking-[0.5em] uppercase text-gold font-semibold mb-4">
              Our Mission
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-[0.05em] text-foreground mb-6 leading-tight">
              THE LOKONO
              <br />
              <span className="text-gold">MANIFESTO</span>
            </h2>
            <div className="w-16 h-px bg-gold mb-8" />
            <div className="space-y-5 text-sm text-muted-foreground leading-relaxed">
              <p>
                The Caribbean is more than a place. It is a source of culture,
                rhythm, resilience, creativity, and knowledge that has shaped
                the world.
              </p>
              <p>
                Lokono stands to reveal what has long been hidden — the true
                value of the Caribbean and its people. Through storytelling,
                film, research, education, and innovation, Lokono will uncover
                the stories that define our past and inspire our future.
              </p>
              <p>
                We believe the Caribbean has the power to shape global culture,
                inspire new ways of living, and guide the world toward
                creativity, community, and sustainability.
              </p>
              <p className="text-foreground font-medium">
                Lokono is not only about remembering history. It is about
                building the future.
              </p>
            </div>

            <div className="mt-10">
              <button
                type="button"
                data-ocid="about.primary_button"
                className="font-display text-xs tracking-[0.3em] font-bold uppercase px-8 py-4 bg-gold text-ocean-deep hover:bg-gold-bright transition-colors rounded-sm"
              >
                Join the Movement
              </button>
            </div>
          </motion.div>

          {/* Right — pillars */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <p className="text-[10px] tracking-[0.5em] uppercase text-gold font-semibold mb-6">
              Strategic Pillars
            </p>
            {[
              {
                num: "01",
                label: "Film & Documentary",
                desc: "Telling authentic Caribbean stories through the cinematic lens.",
              },
              {
                num: "02",
                label: "Cultural Archives",
                desc: "Preserving history, language, and traditions for future generations.",
              },
              {
                num: "03",
                label: "Education",
                desc: "Teaching Caribbean identity, knowledge, and history to the world.",
              },
              {
                num: "04",
                label: "Media Platforms",
                desc: "Amplifying Caribbean voices through global digital channels.",
              },
              {
                num: "05",
                label: "Innovation & Future",
                desc: "Imagining and building the Caribbean of tomorrow.",
              },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                data-ocid={`about.item.${i + 1}`}
                className="flex items-start gap-5 p-5 bg-card border border-teal rounded-sm hover:border-gold/40 transition-colors"
              >
                <span className="font-display text-xs font-bold text-gold/50 mt-0.5 shrink-0">
                  {pillar.num}
                </span>
                <div>
                  <h4 className="font-display text-xs tracking-[0.15em] font-bold text-foreground uppercase mb-1">
                    {pillar.label}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

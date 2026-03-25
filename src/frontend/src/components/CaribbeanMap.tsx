import { motion } from "motion/react";
import { useRef, useState } from "react";
import { COUNTRIES, type CountryInfo } from "../data/countries";
import { CountryPanel } from "./CountryPanel";

const SVG_WIDTH = 900;
const SVG_HEIGHT = 540;

function CountryNode({
  country,
  isSelected,
  onClick,
}: {
  country: CountryInfo;
  isSelected: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const active = isSelected || hovered;

  return (
    <g
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "pointer" }}
      tabIndex={0}
      aria-label={`Explore ${country.name}`}
      data-country={country.id}
    >
      {/* Outer glow ring */}
      {active && (
        <motion.circle
          cx={country.mapX}
          cy={country.mapY}
          r={country.radius + 8}
          fill="none"
          stroke="oklch(0.76 0.11 72)"
          strokeWidth="1"
          opacity={0.4}
          initial={{ r: country.radius + 4, opacity: 0 }}
          animate={{ r: country.radius + 10, opacity: 0.4 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Main island shape */}
      <motion.ellipse
        cx={country.mapX}
        cy={country.mapY}
        rx={country.radius}
        ry={country.radius * 0.7}
        fill={
          isSelected
            ? "oklch(0.79 0.13 70)"
            : hovered
              ? "oklch(0.76 0.11 72)"
              : "oklch(0.30 0.055 200)"
        }
        stroke={active ? "oklch(0.79 0.13 70)" : "oklch(0.40 0.06 210)"}
        strokeWidth={active ? 1.5 : 0.8}
        animate={{
          fill: isSelected
            ? "oklch(0.79 0.13 70)"
            : hovered
              ? "oklch(0.76 0.11 72)"
              : "oklch(0.30 0.055 200)",
        }}
        transition={{ duration: 0.2 }}
        style={{
          filter: active
            ? "drop-shadow(0 0 8px oklch(0.76 0.11 72 / 0.7))"
            : undefined,
        }}
      />

      {/* Country label */}
      <text
        x={country.mapX}
        y={country.mapY + country.radius + 14}
        textAnchor="middle"
        fontSize={country.radius > 16 ? 10 : 8.5}
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        fill={active ? "oklch(0.79 0.13 70)" : "oklch(0.75 0.010 220)"}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        {country.name}
      </text>
    </g>
  );
}

export function CaribbeanMap() {
  const [selected, setSelected] = useState<CountryInfo | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const handleSelect = (country: CountryInfo) => {
    setSelected((prev) => (prev?.id === country.id ? null : country));
  };

  return (
    <section
      id="map"
      className="relative py-24 lg:py-32 bg-ocean-mid pattern-texture"
      data-ocid="map.section"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-gold font-semibold mb-3">
            Interactive Atlas
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold tracking-[0.05em] text-foreground mb-4">
            EXPLORE THE CARIBBEAN
          </h2>
          <div className="w-16 h-px bg-gold mb-5" />
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
            Select any island or nation to uncover its cultural story, heritage,
            and contribution to the world.
          </p>
        </motion.div>
      </div>

      {/* Map container */}
      <div ref={mapRef} className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          className="relative w-full rounded-sm border border-teal overflow-hidden"
          style={{
            background:
              "linear-gradient(160deg, oklch(0.12 0.042 225) 0%, oklch(0.16 0.050 210) 50%, oklch(0.14 0.038 215) 100%)",
          }}
        >
          {/* Ocean grid pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-10"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
          >
            <title>Ocean grid pattern</title>
            <defs>
              <pattern
                id="ocean-grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="oklch(0.60 0.08 210)"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ocean-grid)" />
          </svg>

          {/* Main SVG map */}
          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            className="w-full"
            style={{ maxHeight: "560px" }}
            aria-label="Interactive Caribbean map"
            role="img"
          >
            <title>Interactive Caribbean Map</title>
            {/* Ocean texture circles */}
            <circle
              cx="450"
              cy="300"
              r="380"
              fill="oklch(0.14 0.045 218 / 0.4)"
            />
            <circle
              cx="450"
              cy="300"
              r="260"
              fill="oklch(0.13 0.042 220 / 0.3)"
            />

            {/* Subtle current lines */}
            <path
              d="M 50 300 Q 200 260 350 300 Q 500 340 650 300 Q 780 265 880 290"
              fill="none"
              stroke="oklch(0.40 0.06 210)"
              strokeWidth="0.5"
              opacity="0.4"
            />
            <path
              d="M 50 350 Q 250 310 450 350 Q 650 390 850 340"
              fill="none"
              stroke="oklch(0.40 0.06 210)"
              strokeWidth="0.5"
              opacity="0.3"
            />

            {/* Country nodes */}
            {COUNTRIES.map((country) => (
              <CountryNode
                key={country.id}
                country={country}
                isSelected={selected?.id === country.id}
                onClick={() => handleSelect(country)}
              />
            ))}

            {/* Compass rose */}
            <g transform="translate(840, 60)" opacity="0.5">
              <circle
                cx="0"
                cy="0"
                r="18"
                fill="none"
                stroke="oklch(0.40 0.05 215)"
                strokeWidth="0.8"
              />
              <text
                x="0"
                y="-24"
                textAnchor="middle"
                fontSize="8"
                fill="oklch(0.60 0.08 72)"
                fontFamily="Cinzel, serif"
                fontWeight="600"
              >
                N
              </text>
              <text
                x="0"
                y="30"
                textAnchor="middle"
                fontSize="7"
                fill="oklch(0.50 0.04 215)"
                fontFamily="Inter, sans-serif"
              >
                S
              </text>
              <text
                x="26"
                y="4"
                textAnchor="middle"
                fontSize="7"
                fill="oklch(0.50 0.04 215)"
                fontFamily="Inter, sans-serif"
              >
                E
              </text>
              <text
                x="-26"
                y="4"
                textAnchor="middle"
                fontSize="7"
                fill="oklch(0.50 0.04 215)"
                fontFamily="Inter, sans-serif"
              >
                W
              </text>
              <line
                x1="0"
                y1="-15"
                x2="0"
                y2="15"
                stroke="oklch(0.60 0.08 72)"
                strokeWidth="0.8"
              />
              <line
                x1="-15"
                y1="0"
                x2="15"
                y2="0"
                stroke="oklch(0.50 0.04 215)"
                strokeWidth="0.6"
              />
            </g>

            {/* Legend */}
            <g transform="translate(30, 490)">
              <circle cx="0" cy="0" r="5" fill="oklch(0.79 0.13 70)" />
              <text
                x="12"
                y="4"
                fontSize="8"
                fill="oklch(0.70 0.012 220)"
                fontFamily="Inter, sans-serif"
              >
                Selected nation
              </text>
              <circle
                cx="100"
                cy="0"
                r="5"
                fill="oklch(0.30 0.055 200)"
                stroke="oklch(0.40 0.06 210)"
                strokeWidth="0.8"
              />
              <text
                x="112"
                y="4"
                fontSize="8"
                fill="oklch(0.70 0.012 220)"
                fontFamily="Inter, sans-serif"
              >
                Click to explore
              </text>
            </g>
          </svg>

          {/* Floating country panel */}
          <CountryPanel country={selected} onClose={() => setSelected(null)} />
        </div>

        {/* Helper text */}
        <p className="text-center text-xs text-muted-foreground mt-4 tracking-wider">
          {selected
            ? `Viewing: ${selected.name} — click elsewhere to deselect`
            : "Click any island to explore its culture"}
        </p>
      </div>
    </section>
  );
}

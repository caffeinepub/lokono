export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "lokono")}`;

  return (
    <footer
      className="bg-ocean-deep border-t border-teal py-10"
      data-ocid="footer.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex flex-col items-center lg:items-start">
            <span className="font-display text-xl font-bold tracking-[0.2em] text-gold">
              LOKONO
            </span>
            <span className="text-[8px] tracking-[0.3em] text-muted-foreground uppercase mt-0.5">
              Caribbean Cultural Movement
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {["Film", "Archives", "Education", "Media", "About"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                data-ocid="footer.link"
                className="text-[10px] tracking-[0.2em] uppercase font-medium text-muted-foreground hover:text-gold transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-[10px] text-muted-foreground tracking-wider text-center lg:text-right">
            © {year}. Built with ♥ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/70 hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>

        {/* Bottom tagline */}
        <div className="mt-8 pt-6 border-t border-teal/40 text-center">
          <p className="font-display text-[10px] tracking-[0.5em] uppercase text-gold/40">
            Revealing the True Value of the Caribbean
          </p>
        </div>
      </div>
    </footer>
  );
}

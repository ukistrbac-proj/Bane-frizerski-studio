const items = [
  "Muško šišanje",
  "Žensko šišanje",
  "Brijanje britvom",
  "Oblikovanje brade",
  "Fade & lineup",
  "Pranje i feniranje",
  "Dečje šišanje",
  "Topli peškir",
  "Profesionalni proizvodi",
];

export function Marquee() {
  const loop = [...items, ...items];
  return (
    <section
      aria-label="Usluge studija"
      className="relative border-y border-border/40 bg-charcoal/60 py-6 overflow-hidden marquee-pause"
    >
      <div className="marquee whitespace-nowrap">
        {loop.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-2xl uppercase tracking-[0.18em] text-cream/70 sm:text-3xl"
          >
            {t}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
    </section>
  );
}

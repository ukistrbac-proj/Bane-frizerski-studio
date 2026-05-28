import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Beograd · Od 2010.",
    title: ["Šišanje koje", "se", "pamti."],
    subtitle:
      "Klasična brijačka tradicija sa modernim osećajem za stil. Svaki rez je potpis.",
  },
  {
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Muški i ženski stil",
    title: ["Tvoj izgled,", "naša", "preciznost."],
    subtitle:
      "Frizura napravljena po tvojim crtama lica — bez kompromisa, bez prečica.",
  },
  {
    img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Topli peškir · Brijanje · Brada",
    title: ["Ritual za", "pravog", "gospodina."],
    subtitle:
      "Britva, topli peškir i miran trenutak. Zato se vraćaš nazad — uvek.",
  },
];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];

  return (
    <section id="vrh" className="relative h-[100svh] min-h-[680px] overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div
            className="ken-burns absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${s.img})` }}
          />
          <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/25 blur-[140px] glow-pulse" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[520px] w-[520px] rounded-full bg-bronze-deep/30 blur-[160px] glow-pulse" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 sm:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${i}`}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-primary" />
              <span className="text-xs uppercase tracking-[0.32em] text-primary">
                {s.eyebrow}
              </span>
            </div>
            <h1 className="font-display text-5xl leading-[0.95] text-cream sm:text-7xl md:text-[5.5rem]">
              {s.title[0]} <span className="italic-serif text-gradient-bronze">{s.title[1]}</span>{" "}
              {s.title[2]}
            </h1>
            <p className="mt-7 max-w-xl text-base text-cream/75 sm:text-lg">
              {s.subtitle}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#kontakt"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm uppercase tracking-[0.22em] text-primary-foreground shadow-[0_20px_60px_-15px_oklch(0.66_0.105_60_/_0.7)] transition-all hover:brightness-110"
              >
                Zakaži termin
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#usluge"
                className="inline-flex items-center gap-3 rounded-full border border-cream/30 px-7 py-4 text-sm uppercase tracking-[0.22em] text-cream transition-all hover:border-primary hover:text-primary"
              >
                Pogledaj usluge
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide indicators */}
        <div className="mt-14 flex items-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slajd ${idx + 1}`}
              onClick={() => setI(idx)}
              className="group relative h-px w-16 overflow-hidden bg-cream/20"
            >
              <span
                className={`absolute inset-y-0 left-0 bg-primary transition-all duration-[6500ms] ease-linear ${
                  idx === i ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
          <span className="ml-3 text-xs tracking-[0.3em] text-cream/60">
            0{i + 1} / 0{slides.length}
          </span>
        </div>
      </div>

      <div className="scroll-cue pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/60">
        <ChevronDown className="h-5 w-5" />
      </div>
    </section>
  );
}

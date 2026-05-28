import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

// NAPOMENA: Ovo su placeholder ilustracije. Zameni stvarnim Google recenzijama klijenata.
const testimonials = [
  {
    initials: "M.J.",
    role: "Stalni klijent",
    text:
      "Nikad nisam izašao nezadovoljan. Slušaju šta tražiš, ali znaju i da predlože ono što ti zaista pristaje.",
  },
  {
    initials: "S.P.",
    role: "Klijentkinja",
    text:
      "Atmosfera je topla, ekipa je profesionalna, a frizura traje danima onakva kakvu su je napravili.",
  },
  {
    initials: "N.V.",
    role: "Klijent",
    text:
      "Brijanje britvom uz topli peškir je pravi mali ritual. Vraćam se isključivo ovde već godinama.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const next = () => setI((p) => (p + 1) % n);
  const prev = () => setI((p) => (p - 1 + n) % n);

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/15 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionTitle
            eyebrow="Reči klijenata"
            title="Ono što"
            italic="kažu o nama."
            description="Iskreni utisci ljudi koji nam veruju izgled — i vraćaju se nazad."
          />
          <div className="mt-10 flex items-center gap-3">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-sm text-cream/70">Pažljivo birano iskustvo</span>
          </div>
          <div className="mt-10 flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Prethodno"
              className="grid h-12 w-12 place-items-center rounded-full border border-border/60 text-cream transition-all hover:border-primary hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Sledeće"
              className="grid h-12 w-12 place-items-center rounded-full border border-border/60 text-cream transition-all hover:border-primary hover:text-primary"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="ml-3 text-xs tracking-[0.3em] text-cream/60">
              0{i + 1} / 0{n}
            </span>
          </div>
        </div>

        <div className="relative h-[360px] lg:col-span-7">
          <AnimatePresence>
            {testimonials.map((t, idx) => {
              const offset = (idx - i + n) % n;
              if (offset > 2) return null;
              return (
                <motion.article
                  key={t.initials + idx}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{
                    opacity: 1 - offset * 0.25,
                    y: offset * 22,
                    scale: 1 - offset * 0.04,
                    zIndex: 10 - offset,
                  }}
                  exit={{ opacity: 0, y: -40, scale: 0.95 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "top center" }}
                  className="absolute inset-x-0 top-0 rounded-2xl border border-border/60 bg-card/80 p-8 sm:p-10 backdrop-blur"
                >
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 ring-1 ring-primary/30 font-display text-primary">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-display text-cream">{t.initials}</div>
                      <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                        {t.role}
                      </div>
                    </div>
                    <div className="ml-auto flex">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-7 font-display text-xl leading-relaxed text-cream sm:text-2xl">
                    “{t.text}”
                  </p>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

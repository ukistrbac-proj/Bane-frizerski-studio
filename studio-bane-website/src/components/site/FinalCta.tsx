import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section id="kontakt" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-espresso via-charcoal to-charcoal" />
        <div className="absolute left-1/4 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/30 blur-[160px] glow-pulse" />
        <div className="absolute right-0 bottom-0 h-[520px] w-[520px] rounded-full bg-bronze-deep/30 blur-[160px] glow-pulse" />
      </div>

      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-3 rounded-full border border-primary/40 px-5 py-2 text-xs uppercase tracking-[0.32em] text-primary"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Slobodni termini ove nedelje
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 font-display text-5xl leading-[1] text-cream sm:text-6xl md:text-7xl"
        >
          Tvoj sledeći izgled <br />
          počinje <span className="italic-serif text-gradient-bronze">jednim pozivom.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl text-base text-cream/75 sm:text-lg"
        >
          Rezerviši termin i prepusti detalje nama. Bez žurbe, bez improvizacije — samo rezultat
          koji se vidi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {site.phone ? (
            <a
              href={`tel:${site.phone}`}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm uppercase tracking-[0.22em] text-primary-foreground shadow-[0_30px_80px_-20px_oklch(0.66_0.105_60_/_0.7)] transition-all hover:brightness-110"
            >
              <Phone className="h-4 w-4" /> Pozovi odmah
            </a>
          ) : (
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm uppercase tracking-[0.22em] text-primary-foreground shadow-[0_30px_80px_-20px_oklch(0.66_0.105_60_/_0.7)] transition-all hover:brightness-110"
            >
              Zakaži termin <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          )}
          <a
            href={site.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-cream/30 px-8 py-4 text-sm uppercase tracking-[0.22em] text-cream transition-all hover:border-primary hover:text-primary"
          >
            Pronađi nas
          </a>
        </motion.div>
      </div>
    </section>
  );
}

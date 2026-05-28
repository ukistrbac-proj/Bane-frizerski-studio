import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

export const faqs = [
  {
    q: "Kako mogu da zakažem termin?",
    a: "Najlakše je telefonom ili porukom putem društvenih mreža. Trudimo se da odgovorimo u najkraćem mogućem roku i predložimo prvi slobodan termin.",
  },
  {
    q: "Da li primate klijente bez zakazivanja?",
    a: "Da, kada je termin slobodan rado primamo i bez najave. Za garantovan termin preporučujemo da nas pozovete unapred.",
  },
  {
    q: "Koliko traje jedan termin?",
    a: "U proseku 30 do 60 minuta, u zavisnosti od usluge. Brijanje i šišanje zajedno najčešće traje oko sat vremena.",
  },
  {
    q: "Da li radite oblikovanje i negu brade?",
    a: "Da, radimo definisanje linije, oblikovanje i tretman toplim peškirom — sve što čini bradu urednom i negovanom.",
  },
  {
    q: "Koje načine plaćanja prihvatate?",
    a: "Plaćanje gotovinom je dostupno u svakom trenutku. Za druge načine plaćanja proverite na recepciji.",
  },
  {
    q: "Da li postoji parking u blizini?",
    a: "Da, dostupna su ulična parking mesta u neposrednoj blizini studija.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle
          eyebrow="Pitanja"
          title="Sve što treba"
          italic="da znaš."
          align="center"
        />

        <div className="mt-14 divide-y divide-border/60 rounded-2xl border border-border/60 bg-card/40">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-8"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg text-cream sm:text-xl">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
                      isOpen ? "border-primary text-primary bg-primary/10" : "border-border/60 text-cream/70"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="c"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-7 text-base leading-relaxed text-muted-foreground sm:px-8">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

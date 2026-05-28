import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, Scissors, X } from "lucide-react";
import { site } from "@/lib/site-config";

const links = [
  { href: "#usluge", label: "Usluge" },
  { href: "#zasto-mi", label: "Zašto baš mi" },
  { href: "#galerija", label: "Galerija" },
  { href: "#radno-vreme", label: "Radno vreme" },
  { href: "#faq", label: "Pitanja" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            className={`flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6 transition-all duration-500 ${
              scrolled ? "glass-strong ring-bronze" : "glass"
            }`}
          >
            <a href="#vrh" className="group flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 ring-1 ring-primary/30 transition-all group-hover:bg-primary/25">
                <Scissors className="h-4 w-4 text-primary" />
              </span>
              <span className="hidden sm:flex flex-col leading-tight">
                <span className="font-display text-base text-cream tracking-wide">
                  Studio <span className="italic-serif text-primary">Bane</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Beograd
                </span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-7 text-sm text-cream/80">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="relative transition-colors hover:text-primary after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {site.phone && (
                <a
                  href={`tel:${site.phone}`}
                  className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-xs uppercase tracking-[0.18em] text-cream/80 transition-all hover:border-primary hover:text-primary"
                >
                  <Phone className="h-3.5 w-3.5" /> Pozovi
                </a>
              )}
              <a
                href="#kontakt"
                className="hidden sm:inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground shadow-[0_10px_30px_-10px_oklch(0.66_0.105_60_/_0.7)] transition-all hover:brightness-110"
              >
                Zakaži termin
              </a>
              <button
                aria-label="Meni"
                onClick={() => setOpen(true)}
                className="lg:hidden grid h-10 w-10 place-items-center rounded-full glass text-cream"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-charcoal/80 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-[86%] max-w-sm glass-strong border-l border-border/50 p-7 flex flex-col"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg text-cream">Meni</span>
                <button
                  aria-label="Zatvori"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-secondary/60"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-10 flex flex-col gap-1">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                    className="group flex items-baseline justify-between border-b border-border/40 py-4 font-display text-2xl text-cream transition-colors hover:text-primary"
                  >
                    <span>{l.label}</span>
                    <span className="text-xs text-muted-foreground">
                      0{i + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                <a
                  href="#kontakt"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-primary px-5 py-3.5 text-center text-sm uppercase tracking-[0.2em] text-primary-foreground"
                >
                  Zakaži termin
                </a>
                {site.phone && (
                  <a
                    href={`tel:${site.phone}`}
                    className="rounded-full border border-primary/40 px-5 py-3.5 text-center text-sm uppercase tracking-[0.2em] text-primary"
                  >
                    Pozovi odmah
                  </a>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { Instagram, Facebook, MapPin, Phone, Scissors } from "lucide-react";
import { site } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-charcoal/80">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 ring-1 ring-primary/30">
              <Scissors className="h-4 w-4 text-primary" />
            </span>
            <div className="font-display text-lg text-cream">
              Studio <span className="italic-serif text-primary">Bane</span>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Beogradski muško–ženski frizerski studio. Mesto gde se klasična zanatska preciznost
            sreće sa modernim osećajem za stil.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-primary">Navigacija</div>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            {[
              ["#usluge", "Usluge"],
              ["#zasto-mi", "Zašto baš mi"],
              ["#galerija", "Galerija"],
              ["#radno-vreme", "Radno vreme"],
              ["#faq", "Pitanja"],
              ["#kontakt", "Kontakt"],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="transition-colors hover:text-primary">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-primary">Kontakt</div>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" /> {site.address}
            </li>
            {site.phone && (
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href={`tel:${site.phone}`} className="hover:text-primary">{site.phone}</a>
              </li>
            )}
            <li>
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block border-b border-primary/40 pb-0.5 transition-colors hover:text-primary"
              >
                Otvori uputstva u mapama
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {site.social.instagram && (
              <a
                aria-label="Instagram"
                href={site.social.instagram}
                target="_blank" rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-border/60 text-cream transition-all hover:border-primary hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
              </a>
            )}
            {site.social.facebook && (
              <a
                aria-label="Facebook"
                href={site.social.facebook}
                target="_blank" rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-border/60 text-cream transition-all hover:border-primary hover:text-primary"
              >
                <Facebook className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} {site.fullName}. Sva prava zadržana.</span>
          <span className="tracking-[0.2em] uppercase">Beograd · Srbija</span>
        </div>
      </div>
    </footer>
  );
}

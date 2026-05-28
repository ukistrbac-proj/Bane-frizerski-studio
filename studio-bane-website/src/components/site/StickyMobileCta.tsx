import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/lib/site-config";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="m-3 flex gap-2 rounded-full glass-strong p-2 shadow-[0_20px_50px_-15px_oklch(0_0_0_/_0.6)]">
        <a
          href="#kontakt"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-xs uppercase tracking-[0.2em] text-primary-foreground"
        >
          <CalendarCheck className="h-4 w-4" /> Zakaži
        </a>
        {site.phone ? (
          <a
            href={`tel:${site.phone}`}
            className="flex items-center justify-center gap-2 rounded-full border border-primary/40 px-4 py-3 text-xs uppercase tracking-[0.2em] text-primary"
          >
            <Phone className="h-4 w-4" /> Pozovi
          </a>
        ) : (
          <a
            href={site.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-primary/40 px-4 py-3 text-xs uppercase tracking-[0.2em] text-primary"
          >
            Mapa
          </a>
        )}
      </div>
    </div>
  );
}

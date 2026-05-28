import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Phone, CalendarCheck } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { site } from "@/lib/site-config";
import { fadeUp, stagger } from "./motion-presets";

const dayMap = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function isOpenNow() {
  const d = new Date();
  const today = site.hours.find((h) => h.key === dayMap[d.getDay()]);
  if (!today || !today.open || !today.close) return false;
  const [oh, om] = today.open.split(":").map(Number);
  const [ch, cm] = today.close.split(":").map(Number);
  const now = d.getHours() * 60 + d.getMinutes();
  return now >= oh * 60 + om && now <= ch * 60 + cm;
}

export function BookingHours() {
  const [todayKey, setTodayKey] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = new Date();
    setTodayKey(dayMap[d.getDay()]);
    setOpen(isOpenNow());
  }, []);

  return (
    <section id="radno-vreme" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Poseti nas"
          title="Termini, lokacija i"
          italic="radno vreme."
          description="Najlakše je zakazati telefonom ili porukom. Ulična parkinška mesta su dostupna u blizini."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Left: contact */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card/60 p-8 sm:p-10"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className={`relative grid h-2.5 w-2.5 place-items-center`}>
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full ${
                    open ? "bg-emerald-400/70" : "bg-rose-400/60"
                  }`}
                />
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                    open ? "bg-emerald-400" : "bg-rose-400"
                  }`}
                />
              </span>
              <span className="text-xs uppercase tracking-[0.28em] text-cream/80">
                {open ? "Trenutno otvoreno" : "Trenutno zatvoreno"}
              </span>
            </motion.div>

            <motion.h3 variants={fadeUp} className="mt-6 font-display text-3xl text-cream sm:text-4xl">
              {site.name}
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-3 flex items-start gap-3 text-cream/80">
              <MapPin className="mt-1 h-4 w-4 text-primary" />
              <span>{site.address}</span>
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <a
                href="#kontakt"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-primary-foreground transition-all hover:brightness-110"
              >
                <CalendarCheck className="h-4 w-4" /> Zakaži termin
              </a>
              {site.phone && (
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-primary transition-all hover:bg-primary/10"
                >
                  <Phone className="h-4 w-4" /> Pozovi odmah
                </a>
              )}
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-cream/80 transition-all hover:border-cream"
              >
                <Navigation className="h-4 w-4" /> Uputstva
              </a>
            </motion.div>

            <motion.a
              variants={fadeUp}
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 block overflow-hidden rounded-xl border border-border/60"
            >
              <iframe
                title="Mapa lokacije"
                src={`https://www.google.com/maps?q=${site.coords.lat},${site.coords.lng}&z=16&output=embed`}
                className="h-64 w-full grayscale-[60%] contrast-110 brightness-75"
                loading="lazy"
              />
            </motion.a>
          </motion.div>

          {/* Right: schedule */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card/60 p-8 sm:p-10"
          >
            <motion.h3 variants={fadeUp} className="font-display text-2xl text-cream">
              Radno vreme
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-2 text-sm text-muted-foreground">
              Današnji dan je posebno označen. Termini se brzo popunjavaju vikendom.
            </motion.p>
            <motion.ul variants={stagger} className="mt-7 divide-y divide-border/50">
              {site.hours.map((h) => {
                const today = h.key === todayKey;
                const closed = !h.open || !h.close;
                return (
                  <motion.li
                    variants={fadeUp}
                    key={h.key}
                    className={`flex items-center justify-between py-4 transition-colors ${
                      today ? "rounded-lg bg-primary/8 px-4 -mx-4" : ""
                    }`}
                  >
                    <span
                      className={`flex items-center gap-3 text-sm sm:text-base ${
                        today ? "text-primary" : "text-cream/85"
                      }`}
                    >
                      {today && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                      <span className="font-display tracking-wide">{h.label}</span>
                    </span>
                    <span
                      className={`font-mono text-sm tabular-nums ${
                        closed ? "text-rose-300/80" : "text-cream/80"
                      }`}
                    >
                      {closed ? "Zatvoreno" : `${h.open} – ${h.close}`}
                    </span>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

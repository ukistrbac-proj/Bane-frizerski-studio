import { motion, useMotionValue, useTransform } from "framer-motion";
import { Scissors, Brush, Droplets, Sparkles, Baby, Wind, ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { fadeUp, stagger } from "./motion-presets";

const services = [
  { icon: Scissors, name: "Muško šišanje", desc: "Klasično i moderno — rez prilagođen tvojim crtama lica.", duration: "30–45 min", span: "lg:col-span-2" },
  { icon: Brush, name: "Žensko šišanje", desc: "Stil koji prati liniju kose i tvoju ličnost.", duration: "45–60 min", span: "lg:col-span-1" },
  { icon: Sparkles, name: "Fade & lineup", desc: "Čista linija, savršen prelaz, britka završnica.", duration: "30 min", span: "lg:col-span-1" },
  { icon: Wind, name: "Brijanje britvom", desc: "Topli peškir, klasična britva, miris tradicije.", duration: "30 min", span: "lg:col-span-2" },
  { icon: Brush, name: "Oblikovanje brade", desc: "Definicija, simetrija i nega — brada koja zaokružuje izgled.", duration: "20–30 min", span: "lg:col-span-2" },
  { icon: Droplets, name: "Pranje i feniranje", desc: "Profesionalni proizvodi i finiš koji traje.", duration: "20 min", span: "lg:col-span-1" },
  { icon: Baby, name: "Dečje šišanje", desc: "Strpljiv pristup i prijatna atmosfera za najmlađe.", duration: "20 min", span: "lg:col-span-1" },
];

function Card({ s, i }: { s: (typeof services)[number]; i: number }) {
  const Icon = s.icon;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useTransform(y, [-50, 50], [6, -6]);
  const ry = useTransform(x, [-50, 50], [-6, 6]);

  return (
    <motion.a
      href="#kontakt"
      variants={fadeUp}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        x.set(e.clientX - r.left - r.width / 2);
        y.set(e.clientY - r.top - r.height / 2);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-7 sm:p-8 transition-all duration-500 hover:border-primary/50 hover:shadow-[var(--shadow-glow)] ${s.span}`}
    >
      {/* cursor light */}
      <motion.div
        aria-hidden
        style={{
          background: "radial-gradient(220px circle at var(--mx) var(--my), oklch(0.66 0.105 60 / 0.18), transparent 60%)",
        }}
        onMouseMove={(e) => {
          const el = e.currentTarget as HTMLElement;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/30 transition-all group-hover:bg-primary/20">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            0{i + 1}
          </span>
        </div>
        <h3 className="mt-7 font-display text-2xl text-cream sm:text-3xl">{s.name}</h3>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">{s.desc}</p>
        <div className="mt-8 flex items-center justify-between border-t border-border/60 pt-5">
          <span className="text-xs uppercase tracking-[0.2em] text-cream/70">{s.duration}</span>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
            Zakaži <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export function Services() {
  return (
    <section id="usluge" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 -z-10 bg-[var(--gradient-warm)] opacity-60" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Usluge"
          title="Sve što tvoj"
          italic="izgled traži."
          description="Od preciznog reza do brijanja britvom — svaka usluga je rađena pažljivo, bez žurbe, sa fokusom na detalj."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s, i) => <Card key={s.name} s={s} i={i} />)}
        </motion.div>
      </div>
    </section>
  );
}

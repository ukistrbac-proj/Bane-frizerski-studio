import { motion } from "framer-motion";
import { Award, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { fadeUp, stagger } from "./motion-presets";

const points = [
  {
    icon: Award,
    title: "Iskustvo koje se oseti",
    desc: "Godine rada za stolicom — svaki rez je rezultat hiljada ponavljanja i istančanog oka.",
  },
  {
    icon: HeartHandshake,
    title: "Klijent na prvom mestu",
    desc: "Slušamo, savetujemo i prilagođavamo. Tvoj komfor i izgled su prioritet svakog termina.",
  },
  {
    icon: Sparkles,
    title: "Premium proizvodi",
    desc: "Profesionalna kozmetika, britve i alati — rezultat koji se vidi i traje.",
  },
  {
    icon: MapPin,
    title: "Lokalno, srcem",
    desc: "Beogradski studio sa stalnim klijentima koji se vraćaju jer znaju šta dobijaju.",
  },
];

export function WhyUs() {
  return (
    <section id="zasto-mi" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionTitle
              eyebrow="Zašto baš mi"
              title="Studio koji"
              italic="ne pravi kompromise."
              description="Kod nas ne plaćaš samo šišanje. Plaćaš pažnju, atmosferu i osećaj da si u rukama nekoga ko zna posao."
            />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            {points.map((p) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-7 transition-all duration-500 hover:border-primary/40"
                >
                  <div className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-primary/10 to-transparent transition-all duration-500 group-hover:h-full" />
                  <div className="relative">
                    <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 ring-1 ring-primary/30">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mt-6 font-display text-xl text-cream">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

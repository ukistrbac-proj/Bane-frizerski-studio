import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";
import { fadeUp, stagger } from "./motion-presets";

const imgs = [
  { src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80", h: "row-span-2", label: "Klasično šišanje" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80", h: "", label: "Fade detalj" },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80", h: "", label: "Atmosfera studija" },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80", h: "row-span-2", label: "Brijanje britvom" },
  { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=900&q=80", h: "", label: "Oblikovanje brade" },
  { src: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=900&q=80", h: "", label: "Detalj alata" },
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=80", h: "row-span-2", label: "Završnica" },
  { src: "https://images.unsplash.com/photo-1593702295094-aea0b520d385?auto=format&fit=crop&w=900&q=80", h: "", label: "Interijer" },
];

export function Gallery() {
  return (
    <section id="galerija" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Galerija"
          title="Detalji koji"
          italic="prave razliku."
          description="Pogled iza šolje — atmosfera, alat i radovi koji govore više od reči."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4"
        >
          {imgs.map((im, i) => (
            <motion.figure
              key={i}
              variants={fadeUp}
              className={`group relative overflow-hidden rounded-xl ${im.h}`}
            >
              <img
                src={im.src}
                alt={im.label}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-5 bottom-5 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[11px] uppercase tracking-[0.28em] text-primary">
                  Detalj
                </span>
                <div className="mt-1 font-display text-lg text-cream">{im.label}</div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

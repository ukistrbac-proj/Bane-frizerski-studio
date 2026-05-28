import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion-presets";

export function SectionTitle({
  eyebrow,
  title,
  italic,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <motion.div variants={fadeUp} className={`flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-10 bg-primary" />
        <span className="text-xs uppercase tracking-[0.32em] text-primary">{eyebrow}</span>
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className="mt-5 font-display text-4xl leading-[1.05] text-cream sm:text-5xl md:text-6xl"
      >
        {title}{" "}
        {italic && <span className="italic-serif text-gradient-bronze">{italic}</span>}
      </motion.h2>
      {description && (
        <motion.p variants={fadeUp} className="mt-5 text-base text-muted-foreground sm:text-lg">
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

"use client";
import { motion } from "framer-motion";
import { conditions } from "@/data/content";
import Reveal, { fadeUp, stagger } from "./Reveal";

export default function Conditions() {
  return (
    <section id="conditions" className="block pad">
      <Reveal><h2 className="display">Thoughtful care. Healthier skin.</h2></Reveal>
      <motion.div
        className="cond-grid" variants={stagger(0.12)} initial="hidden" whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {conditions.map((c) => (
          <motion.article className="cond" key={c.title} variants={fadeUp} whileHover="hover">
            <motion.img
              src={c.src} alt={c.title}
              variants={{ hover: { scale: 1.06 } }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="chip">{c.title}</span>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

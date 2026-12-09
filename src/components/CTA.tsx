"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cta, WHATSAPP } from "@/data/content";
import PillButton from "./PillButton";
import Reveal from "./Reveal";

export default function CTA({ title = cta.title, text = cta.text, button = "Book a Consultation", href = WHATSAPP }: { title?: string; text?: string; button?: string; href?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div className="cta-wrap" id="contact">
      <motion.section
        ref={ref} className="cta"
        initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div className="cta-bg" style={{ y }}><img src={cta.image} alt="" /></motion.div>
        <div className="cta-in">
          <Reveal><h2 className="display">{title}</h2></Reveal>
          <Reveal delay={0.1}><p>{text}</p></Reveal>
          <Reveal delay={0.2}><PillButton href="/contact" tone="light">{button}</PillButton></Reveal>
        </div>
      </motion.section>
    </div>
  );
}

"use client";
import { motion } from "framer-motion";
import { hero, WHATSAPP } from "@/data/content";
import PillButton from "./PillButton";
import Reveal, { WordReveal } from "./Reveal";
// import {WordReveal} from "./Reveal";

export default function Hero() {
  const words = hero.title.split(" ");
  return (
    <>
      <div className="hero-wrap">
        <section className="hero">
          <motion.div
            className="hero-bg" initial={{ scale: 1.12 }} animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={hero.image} alt="" />
          </motion.div>

          <motion.span
            className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.3, duration: 0.8 }}
          >
            {hero.location}
          </motion.span>

          <div>
            <h1 className="display">
              {words.map((w, i) => (
                <span className="word" key={i}>
                  <motion.span
                    style={{ display: "inline-block" }}
                    initial={{ y: "115%", filter: "blur(12px)" }}
                    animate={{ y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.9, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 0.92, y: 0 }} transition={{ delay: 0.95, duration: 0.8 }}>
              {hero.text}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }}>
              <PillButton href="/contact" tone="light">Book a Consultation</PillButton>
            </motion.div>
          </div>
        </section>
      </div>

      <section className="statement" id="about">
        <WordReveal text={hero.statement}/>     </section>
    </>
  );
}

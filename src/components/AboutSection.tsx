"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { about } from "@/data/content";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

function ParallaxImage({ src, shape }: { src: string; shape: "wide" | "tall" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  return (
    <motion.div
      ref={ref} className={`media ${shape}`}
      initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1, ease }}
    >
      <motion.img src={src} alt="" style={{ y }} />
    </motion.div>
  );
}

export default function AboutSection() {
  const words = about.title.split(" ");
  return (
    <>
      <section className="contact about">
        <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
          {about.eyebrow}
        </motion.span>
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
        <motion.p
          className="contact-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease }}
        >
          {about.text}
        </motion.p>
        <div className="media-slot" style={{ marginTop: 80 }}>
          <ParallaxImage src={about.image1} shape="wide" />
        </div>
      </section>

      <section className="measure">
        <div className="measure-div" >
          <div>
            <Reveal><span className="eyebrow">{about.label}</span></Reveal>
            <Reveal delay={0.08}><h2 className="display ">{about.heading} <em>{about.headingItalic}</em></h2></Reveal>
          </div>
          <Reveal delay={0.15}><p>{about.body}</p></Reveal>
        </div>
      </section>

      {/* <section className="about-end">
        <ParallaxImage src={about.image2} shape="tall" />
      </section> */}
    </>
  );
}

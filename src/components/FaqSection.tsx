"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { faq } from "@/data/content";
import { cta } from "@/data/content";
import PillButton from "./PillButton";
import Reveal, { fadeUp, stagger } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

function FaqCta() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
    return (
        <div className="cta-wrap">
            <motion.section
                ref={ref} className="cta"
                initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, ease }}
            >
                <motion.div className="cta-bg" style={{ y }}><img src={cta.image} alt="" /></motion.div>
                <div className="cta-in">
                    <Reveal><h2 className="display">{faq.cta.title}</h2></Reveal>
                    <Reveal delay={0.1}><p>{faq.cta.text}</p></Reveal>
                    <Reveal delay={0.2}>
                        <div className="faq-btns">
                            <PillButton href="/contact" tone="light">{faq.cta.primary}</PillButton>
                            <PillButton href="tel:919929702419" tone="dark">{faq.cta.secondary}</PillButton>
                        </div>
                    </Reveal>
                </div>
            </motion.section>
        </div>
    );
}

export default function FaqSection() {
    const [open, setOpen] = useState<number | null>(0);
    const words = faq.title.split(" ");

    return (
        <>
            <section className="faq-hero">
                <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
                    {faq.eyebrow}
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
                    {faq.text}
                </motion.p>

                <div className="faq-grid">
                    <Reveal className="faq-side">
                        <span className="faq-count">{faq.items.length} questions</span>
                        <p>{faq.sideNote}</p>
                        <PillButton href="/contact">{faq.sideButton}</PillButton>
                    </Reveal>

                    <motion.div
                        className="faq-list" variants={stagger(0.06)} initial="hidden" whileInView="show"
                        viewport={{ once: true, margin: "-60px" }}
                    >
                        {faq.items.map((item, i) => {
                            const isOpen = open === i;
                            return (
                                <motion.div className="faq-item" key={item.q} variants={fadeUp}>
                                    <button
                                        className="faq-q" aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                                        onClick={() => setOpen(isOpen ? null : i)}
                                    >
                                        <span>{item.q}</span>
                                        <span className="faq-icon" aria-hidden>
                                            <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.5, ease }} />
                                            <motion.span animate={{ rotate: isOpen ? 180 : 90, opacity: isOpen ? 0 : 1 }} transition={{ duration: 0.5, ease }} />
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={`faq-a-${i}`} role="region" className="faq-a"
                                                initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.5, ease }}
                                            >
                                                <p>{item.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            <FaqCta />
        </>
    );
}

"use client";
import { motion, type HTMLMotionProps } from "framer-motion";

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export const stagger = (gap = 0.1) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
});

export default function Reveal({ delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (

    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
      {...props}
    />
  );
}



/** Paragraph where each word slides up and un-blurs, one after another, when scrolled into view. */
export function WordReveal({ text, gap = 0.035, delay = 0 }: { text: string; gap?: number; delay?: number }) {
  return (
    <motion.p
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {text.split(/\s+/).filter(Boolean).map((w, i) => (
        <span className="word" key={i}>
          <motion.span
            style={{ display: "inline-block" }}
            variants={{
              hidden: { y: "115%" },
              show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}


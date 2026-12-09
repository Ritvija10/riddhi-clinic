"use client";
import { motion } from "framer-motion";
import { footer } from "@/data/content";
import { fadeUp, stagger } from "./Reveal";

const hrefs: Record<string, string> = { About: "/about", Contact: "/contact", "Book a call": "/contact", FAQ: "/contact" };
const href = (l: string) => hrefs[l] ?? "#";

export default function Footer() {
  const lines = footer.tagline.split(". ").map((s, i, a) => (i < a.length - 1 ? s + "." : s));
  return (
    <footer>
      <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="f-grid">
          <motion.div variants={fadeUp}>
            <div className="f-logo">RIDDHI CLINIC</div>
            <p className="f-tag">{lines.map((l) => (<span key={l}>{l}<br /></span>))}</p>
          </motion.div>
          <motion.div variants={fadeUp}>
            <h4>Explore</h4>
            {footer.explore.map((l) => (<motion.a key={l} href={href(l)} >{l}</motion.a>))}
          </motion.div>
          <motion.div variants={fadeUp}>
            <h4>Get in touch</h4>
            {footer.contact.map((l) => (<motion.a key={l} href={href(l)} >{l}</motion.a>))}
          </motion.div>
        </div>
        <motion.div variants={fadeUp}>
          <div className="f-line" />
          <div className="f-bottom">
            <span>© 2026 RIDDHI CLINIC. All rights reserved.</span>
            <span>Privacy policy &nbsp; Terms</span>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}

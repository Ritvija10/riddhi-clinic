"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { nav, WHATSAPP } from "@/data/content";
import PillButton from "./PillButton";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      className="nav" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-bar">
        <Link href="/" className="logo">RIDDHI CLINIC</Link>
        <nav className="nav-links">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="nav-link">{n.label}</Link>
          ))}
        </nav>
        <div className="nav-right"><PillButton href="/contact">Get In Touch</PillButton></div>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }} />
          <motion.span animate={{ opacity: open ? 0 : 1 }} />
          <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

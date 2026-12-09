"use client";
import { motion } from "framer-motion";

export default function Marquee({ children, duration = 40 }: { children: React.ReactNode; duration?: number }) {
  return (
    <div className="marquee">
      <motion.div
        className="track" animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {children}{children}
      </motion.div>
    </div>
  );
}

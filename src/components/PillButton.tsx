"use client";
import { motion } from "framer-motion";

const GREEN = "#cfe1b9";
const INK = "#11110f";
const tones = {
  dark: { bg: INK, color: "#fff", dot: GREEN, hover: GREEN },
  light: { bg: "#f4f1ea", color: INK, dot: INK, hover: INK },
};

/** Pill with a dot on the left. On hover the dot slowly grows and fades to green until it floods the button. */
export default function PillButton({
  href, children, tone = "dark", type = "button", disabled, external,
}: { href?: string; external?: boolean; children: React.ReactNode; tone?: keyof typeof tones; type?: "button" | "submit"; disabled?: boolean }) {
  const t = tones[tone];
  const ease = [0.22, 1, 0.36, 1] as const;
  const Tag: any = href ? motion.a : motion.button;
  return (
    <Tag
      {...(href ? { href, ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}) } : { type, disabled })}
      className="pill" style={{ background: t.bg, border: 0, opacity: disabled ? 0.6 : 1 }}
      initial="rest" animate="rest" whileHover={disabled ? undefined : "hover"} whileTap={{ scale: 0.97 }}
    >
      <motion.span
  className="pill-dot"
  variants={{
    rest: { scale: 1, backgroundColor: t.dot },
    hover: { scale: 52, backgroundColor: t.hover },
  }}
  transition={{ duration: 0.75, ease }}
/>
      <motion.span
  className="pill-label"
  variants={{
    rest: { color: t.color },
    hover: { color: tone === "dark" ? INK : "#fff" },
  }}
  transition={{ duration: 0.5, ease }}
>
  {children}
</motion.span>
    </Tag>
  );
}

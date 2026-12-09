import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  /** "dark" = black pill, green fill on hover (nav). "light" = cream pill, black fill on hover (hero / CTA). */
  variant?: "dark" | "light";
  className?: string;
};

/**
 * Framer-style button: a small dot sits left of the label. On hover the dot
 * expands into a circle that floods the whole pill and the label colour flips.
 * On mouse-leave it shrinks back to the dot. All CSS (see .btn in globals.css).
 */
export default function Button({ href, children, variant = "dark", className = "" }: Props) {
  return (
    <a className={`btn btn-${variant} ${className}`} href={href}>
      <span className="btn-fill" aria-hidden />
      <span className="btn-dot" aria-hidden />
      <span className="btn-label">{children}</span>
    </a>
  );
}

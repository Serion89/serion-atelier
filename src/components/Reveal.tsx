import { motion, useReducedMotion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade up once when scrolled into view. */
export default function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduce ? 0 : 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Heading whose lines slide up from behind a mask. The heading itself watches
 * the viewport: the hidden lines are clipped, so they never intersect.
 */
export function LineReveal({ lines, className = "", accentLast = false }: { lines: string[]; className?: string; accentLast?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.h2 className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.07em]">
          <motion.span
            className={`block ${accentLast && i === lines.length - 1 ? "italic text-ember" : ""}`}
            variants={{ hidden: { y: reduce ? 0 : "105%" }, show: { y: 0 } }}
            transition={{ duration: reduce ? 0 : 1.1, delay: i * 0.12, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

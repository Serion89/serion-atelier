import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { pipeline } from "../data";

/**
 * Pinned section: the page scrolls 400vh while the stage stays put and the
 * compiler pipeline slides past horizontally.
 */
export default function Pipeline() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(pipeline.length - 1, Math.floor(p * pipeline.length))));

  if (reduce) {
    // No pinning: a plain list.
    return (
      <section id="pipeline" className="mx-auto max-w-6xl px-6 py-28">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ember">Source to binary</p>
        <ol className="mt-8 grid gap-6 md:grid-cols-2">
          {pipeline.map((s, i) => (
            <li key={s.name} className="border border-parchment/15 p-6">
              <span className="font-mono text-xs text-ember">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-2xl font-light">{s.name}</h3>
              <p className="mt-2 text-dust">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section id="pipeline" ref={ref} style={{ height: `${pipeline.length * 70}vh` }} className="relative bg-soot">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-24 sm:pt-28">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-ember">Source to binary</p>
          <div className="mt-3 flex items-end justify-between gap-6">
            <h2 className="max-w-2xl text-3xl font-light sm:text-4xl md:text-6xl">Seven passes, one language, all of it Salivo.</h2>
            <p className="hidden font-mono text-6xl font-light text-parchment/20 md:block" aria-hidden="true">
              {String(active + 1).padStart(2, "0")}
              <span className="text-2xl">/{String(pipeline.length).padStart(2, "0")}</span>
            </p>
          </div>
          <div className="mt-8 h-px w-full bg-parchment/15">
            <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-ember" />
          </div>
        </div>

        <div className="relative mt-6 flex-1 sm:mt-10">
          <motion.ol style={{ width: `${pipeline.length * 100}%` }} animate={{ x: `-${(active / pipeline.length) * 100}%` }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-y-0 left-0 flex">
            {pipeline.map((s, i) => (
              <li key={s.name} className="flex w-full items-start px-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
                <div className={`grid w-full gap-2 sm:gap-8 transition-opacity duration-500 md:grid-cols-[auto_1fr] ${i === active ? "opacity-100" : "opacity-30"}`}>
                  <span className="font-display text-[5.5rem] leading-none font-light text-ember/90 sm:text-[9rem] md:text-[14rem]">{i + 1}</span>
                  <div className="max-w-xl pt-4">
                    <h3 className="text-3xl font-light sm:text-4xl md:text-5xl">{s.name}</h3>
                    <p className="mt-3 font-mono text-xs text-dust">{s.path}</p>
                    <p className="mt-4 text-base leading-relaxed text-parchment/85 sm:mt-6 sm:text-lg">{s.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </motion.ol>
        </div>

        <ol className="mx-auto mb-10 hidden w-full max-w-6xl flex-wrap sm:flex gap-x-6 gap-y-2 px-6 font-mono text-[11px] uppercase tracking-[0.2em]" aria-label="Pipeline stages">
          {pipeline.map((s, i) => (
            <li key={s.name} className={i <= active ? "text-parchment" : "text-dust/50"} aria-current={i === active ? "step" : undefined}>
              {s.name}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

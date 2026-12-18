import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { benchmarks } from "../data";
import Reveal, { EASE, LineReveal } from "./Reveal";

function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const stats = [
  { value: <><Counter to={9} /><span className="text-3xl text-dust"> / 14</span></>, label: "benchmarks where Salivo places first or ties first, against C, Rust, Zig and Go" },
  { value: <Counter to={22} suffix=" KB" />, label: "a typical Salivo binary, against 138 KB for C and 1630 KB for Go" },
  { value: <span>C2 = C3</span>, label: "the compiler rebuilds itself bit for bit on every change" },
  { value: <span>0</span>, label: "garbage collector pauses: memory is owned and freed in place" },
];

export function Stats() {
  return (
    <section aria-label="Salivo in numbers" className="border-y border-parchment/10">
      <div className="mx-auto grid max-w-6xl gap-px bg-parchment/10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="bg-ink p-8">
            <p className="text-5xl font-light text-parchment md:text-6xl">{s.value}</p>
            <p className="mt-3 text-sm leading-relaxed text-dust">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Benchmarks() {
  const reduce = useReducedMotion();
  return (
    <section id="numbers" className="mx-auto max-w-6xl px-6 py-28">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-ember">Benchmarks</p>
      <LineReveal lines={["Same algorithm,", "every language,", "measured honestly."]} accentLast className="mt-3 text-4xl font-light md:text-6xl" />
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-dust">
          Compute time, lower is better. 11 runs per program pinned to one CPU, minimum reported. Windows x86-64, 2026-12-06, from BENCHMARKS.md in the Salivo repo.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-14 md:grid-cols-2">
        {benchmarks.map((b) => {
          const max = Math.max(...b.rows.map((r) => r[1]));
          return (
            <Reveal key={b.name}>
              <h3 className="text-2xl font-light">{b.name}</h3>
              <p className="mt-1 text-sm text-dust">{b.detail}</p>
              <ul className="mt-6 space-y-3">
                {b.rows.map(([name, ms], i) => {
                  const ours = name.startsWith("Salivo");
                  return (
                    <li key={name} className="grid grid-cols-[8.5rem_1fr_4.5rem] items-center gap-3 font-mono text-xs">
                      <span className={ours ? "text-parchment" : "text-dust"}>{name}</span>
                      <span className="h-2 bg-parchment/5">
                        <motion.span
                          className={`block h-full origin-left ${ours ? (name.includes("Kiln") ? "bg-kiln" : "bg-ember") : "bg-dust/40"}`}
                          style={{ width: `${(ms / max) * 100}%` }}
                          initial={{ scaleX: reduce ? 1 : 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.8 }}
                          transition={{ duration: 1.1, delay: 0.15 + i * 0.08, ease: EASE }}
                        />
                      </span>
                      <span className="text-right text-parchment/80">{ms.toFixed(2)} ms</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

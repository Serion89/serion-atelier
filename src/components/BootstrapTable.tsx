import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal, { LineReveal } from "./Reveal";

const stages = [
  {
    name: "Seed",
    label: "C1",
    text: "The installed Stage 3 compiler builds the compiler's own sources. C1 is new code, built by an old compiler.",
    code: "sf bootstrap --clean\n  seed   ~/.salivo/bin/salivoc.exe\n  build  compiler/stage3/*.sal  ->  C1",
  },
  {
    name: "Self",
    label: "C2",
    text: "C1 compiles the same sources again. C2 is the first compiler built entirely by itself.",
    code: "C1  compiler/stage3/*.sal  ->  C2",
  },
  {
    name: "Proof",
    label: "C3",
    text: "C2 compiles them once more. C2 and C3 must be identical, byte for byte. If they differ, the change does not land.",
    code: "C2  compiler/stage3/*.sal  ->  C3\ncompare C2 C3   identical\nfreeze  salivoc_gen2.exe",
  },
];

export default function BootstrapTable() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();

  const select = (i: number) => {
    const n = (i + stages.length) % stages.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: active + 1, ArrowUp: active - 1, ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: stages.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key]);
    }
  };

  return (
    <section id="table" className="bg-parchment text-ink">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-28 md:grid-cols-[0.85fr_1.15fr] [&>*]:min-w-0">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-700">The drawing table</p>
          <LineReveal lines={["A compiler earns", "trust by rebuilding", "itself."]} className="mt-3 text-4xl font-light md:text-5xl" />
          <div role="tablist" aria-orientation="vertical" aria-label="Bootstrap stages" onKeyDown={onKey} className="mt-10 border-t border-ink/15">
            {stages.map((st, i) => (
              <div key={st.name} className="border-b border-ink/15">
                <button
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="stage-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-baseline gap-4 py-5 text-left transition-colors ${i === active ? "text-ink" : "text-ink/45 hover:text-ink"}`}
                >
                  <span className="font-mono text-xs text-red-700">{["I", "II", "III"][i]}</span>
                  <span className="text-2xl">{st.name}</span>
                </button>
                <AnimatePresence initial={false}>
                  {i === active && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.35 }}
                      className="overflow-hidden pb-5 pl-9 leading-relaxed text-ink/75"
                    >
                      {st.text}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-xs text-ink/50">Arrow keys move between stages.</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div id="stage-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="relative flex h-[520px] flex-col justify-between overflow-hidden bg-ink p-8 text-parchment max-md:h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: reduce ? 1 : 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="flex h-full flex-col justify-between"
              >
                <svg viewBox="0 0 360 140" className="w-full" aria-hidden="true">
                  {stages.map((st, i) => {
                    const x = 20 + i * 120;
                    const lit = i <= active;
                    return (
                      <g key={st.label}>
                        {i > 0 && <path d={`M${x - 30} 70 H${x - 6}`} stroke={lit ? "#ff2a3a" : "#efe6d6"} strokeOpacity={lit ? 1 : 0.2} />}
                        <rect x={x} y="40" width="80" height="60" fill="none" stroke={i === active ? "#ff2a3a" : "#efe6d6"} strokeOpacity={lit ? 1 : 0.25} strokeWidth={i === active ? 2 : 1} />
                        <text x={x + 40} y="76" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="16" fill="#efe6d6" fillOpacity={lit ? 1 : 0.4}>
                          {st.label}
                        </text>
                      </g>
                    );
                  })}
                  {active === 2 && (
                    <text x="260" y="128" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fill="#6fa293">
                      C2 == C3
                    </text>
                  )}
                </svg>
                <span className="self-end font-display text-[10rem] leading-none font-light text-ember/80">{stages[active].label}</span>
                <pre className="overflow-x-auto bg-soot p-4 font-mono text-[13px] leading-relaxed text-parchment/85">
                  <code>{stages[active].code}</code>
                </pre>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

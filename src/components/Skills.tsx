import { motion, useReducedMotion } from "motion/react";
import { skills, works } from "../data";
import Reveal, { EASE, LineReveal } from "./Reveal";

export interface SkillPick {
  name: string;
  ids: string[];
}

const titleOf = (id: string) => works.find((w) => w.id === id)?.title ?? id;

/** Skills grouped by area. Each skill names the work that shows it; clicking filters Works. */
export default function Skills({ onPick }: { onPick: (pick: SkillPick) => void }) {
  const reduce = useReducedMotion();
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 md:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ember">Skills</p>
      </Reveal>
      <LineReveal lines={["What the work", "is made of."]} accentLast className="mt-3 text-4xl font-light md:text-6xl" />
      <Reveal delay={0.1}>
        <p className="mt-4 max-w-xl text-dust">Every skill points to a project that uses it. Tap one to see those works.</p>
      </Reveal>

      <div className="mt-12 grid gap-px bg-parchment/10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, gi) => (
          <Reveal key={group.area} delay={(gi % 3) * 0.08} className="bg-ink p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-light">{group.area}</h3>
              <span className="font-mono text-xs text-ember/80">{String(gi + 1).padStart(2, "0")}</span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((s, i) => {
                const label = s.ids.length ? `${s.name}: show ${s.ids.map(titleOf).join(", ")}` : s.name;
                const chip = "inline-block border px-3 py-2.5 font-mono text-xs leading-none transition-colors";
                return (
                  <motion.li
                    key={s.name}
                    initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.04, ease: EASE }}
                  >
                    {s.ids.length ? (
                      <button type="button" onClick={() => onPick(s)} aria-label={label} title={`Used in ${s.ids.map(titleOf).join(", ")}`} className={`${chip} border-parchment/20 text-parchment/90 hover:border-ember hover:text-ember active:bg-ember active:text-ink`}>
                        {s.name}
                      </button>
                    ) : (
                      <span className={`${chip} border-parchment/10 text-dust`}>{s.name}</span>
                    )}
                  </motion.li>
                );
              })}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-dust">{group.shown}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

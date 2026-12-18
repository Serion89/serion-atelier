import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { contact, disciplines, liveSites, matches, works, type Discipline, type Work } from "./data";
import Plate, { Streams } from "./components/Plate";
import WorkDialog from "./components/WorkDialog";
import BootstrapTable from "./components/BootstrapTable";
import LightStudy from "./components/LightStudy";
import Pipeline from "./components/Pipeline";
import Reveal, { EASE, LineReveal } from "./components/Reveal";
import { Benchmarks, Stats } from "./components/Numbers";
import Skills, { type SkillPick } from "./components/Skills";
import { setAmbient } from "./lib/ambient";

const nav = [
  ["Works", "works"],
  ["Skills", "skills"],
  ["Pipeline", "pipeline"],
  ["Numbers", "numbers"],
  ["Table", "table"],
  ["Light", "light"],
  ["Contact", "contact"],
] as const;

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -55% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

function Header({ onAbout }: { onAbout: () => void }) {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const toggleSound = () => {
    setSound(!sound);
    void setAmbient(!sound);
  };
  const soundBtn = (
    <button type="button" onClick={toggleSound} aria-pressed={sound} className={`flex items-center gap-2 font-mono text-xs text-dust hover:text-ember ${sound ? "is-playing" : ""}`}>
      <span className="sound-bars flex h-3 items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3].map((b) => (
          <i key={b} style={{ "--bar": b } as React.CSSProperties} />
        ))}
      </span>
      Sound {sound ? "on" : "off"}
    </button>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-parchment/10 bg-ink/75 backdrop-blur-md" : "bg-transparent"}`}>
      <div className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-[height] duration-300 ${scrolled ? "h-16" : "h-24"}`}>
        <div className="flex items-center gap-3">
          <a href="https://github.com/Serion89" target="_blank" rel="noreferrer" aria-label="Serion89 on GitHub" className="group shrink-0 rounded-full">
            <img src="avatar.jpg" alt="" className={`rounded-full object-cover ring-1 ring-parchment/20 transition-all duration-300 group-hover:ring-ember ${scrolled ? "h-8 w-8" : "h-10 w-10"}`} />
          </a>
          <a href="#top" className="text-lg tracking-wide">Sahil Bhatt</a>
        </div>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`draw-line text-sm transition-colors ${active === id ? "text-parchment" : "text-dust hover:text-parchment"}`}>
              {label}
            </a>
          ))}
          <button type="button" onClick={onAbout} className="draw-line text-sm text-dust hover:text-parchment">About</button>
          {soundBtn}
        </nav>
        <button type="button" className="relative z-50 h-10 w-10 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span className={`absolute left-2 right-2 h-px bg-parchment transition-all duration-300 ${open ? "top-5 rotate-45" : "top-4"}`} />
          <span className={`absolute left-2 right-2 h-px bg-parchment transition-all duration-300 ${open ? "top-5 -rotate-45" : "top-6"}`} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-6 bg-ink px-8 lg:hidden"
          >
            {nav.map(([label, id], i) => (
              <motion.a key={id} href={`#${id}`} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="text-4xl font-light">
                {label}
              </motion.a>
            ))}
            <motion.button type="button" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: nav.length * 0.07 }} onClick={() => { setOpen(false); onAbout(); }} className="text-left text-4xl font-light">
              About
            </motion.button>
            <div className="mt-6">{soundBtn}</div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const planeY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 130]);
  const logoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -8]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  return (
    <section ref={ref} id="top" className="relative isolate flex h-svh max-h-[1180px] min-h-[680px] items-center overflow-hidden">
      <motion.div style={{ y: planeY }} initial={{ scale: reduce ? 1 : 1.06 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.2, 0.6, 0.3, 1] }} className="pointer-events-none absolute inset-[-3%_0_0] -z-10 opacity-45" aria-hidden="true">
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <Streams />
        </svg>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_50%,transparent_0%,#0d0c0f_70%)]" aria-hidden="true" />

      <motion.div style={{ y: logoY, rotate: logoRotate, opacity: fade }} className="pointer-events-none absolute right-[4%] top-1/2 hidden w-[20vw] max-w-[280px] -translate-y-1/2 md:block" aria-hidden="true">
        <motion.img
          src="salivo-logo.svg"
          alt=""
          initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: 12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
          className="w-full drop-shadow-[0_30px_80px_rgba(255,30,45,0.35)]"
        />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative mx-auto w-full max-w-6xl px-6">
        <img src="salivo-logo.svg" alt="" className="mb-6 h-14 w-14 md:hidden" />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.15 }} className="font-mono text-xs uppercase tracking-[0.3em] text-ember">
          Serion89 · maker of Salivo
        </motion.p>
        <h1 className="mt-6 text-[clamp(4rem,13vw,11rem)] font-light leading-[0.9] tracking-tight">
          <span className="block overflow-hidden pb-[0.07em]">
            <motion.span className="block" initial={{ y: reduce ? 0 : "105%" }} animate={{ y: 0 }} transition={{ duration: 1.25, delay: 0.15, ease: EASE }}>
              SERION<span className="text-ember">.</span>
            </motion.span>
          </span>
        </h1>
        <motion.div initial={{ opacity: 0, y: reduce ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.65 }} className="mt-8 flex max-w-xl flex-col gap-8 sm:flex-row sm:items-center">
          <p className="text-xl leading-snug text-parchment/85">
            I build the language, then the compiler <em className="text-ember">that compiles itself.</em>
          </p>
          <a href="#works" aria-label="See the works" className="group grid h-16 w-16 shrink-0 place-items-center rounded-full border border-parchment/30 transition-all duration-300 hover:border-ember hover:bg-ember hover:text-ink">
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-dust" aria-hidden="true">
        Scroll <span className="scroll-line block h-px w-16 bg-parchment/20" />
      </motion.div>
    </section>
  );
}

function Works({ onOpen, skill, onClearSkill }: { onOpen: (w: Work) => void; skill: SkillPick | null; onClearSkill: () => void }) {
  const [filter, setFilter] = useState<Discipline | "All">("All");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => works.filter((w) => (skill ? skill.ids.includes(w.id) : filter === "All" || w.discipline === filter) && matches(w, query)), [filter, query, skill]);

  return (
    <section id="works" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ember">Works and studies</p>
      </Reveal>
      <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <LineReveal lines={["Seven pieces", "from one workshop."]} accentLast className="max-w-xl text-4xl font-light md:text-6xl" />
        <Reveal delay={0.1} className="w-full md:w-72">
          <label>
            <span className="sr-only">Search works</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search works" className="w-full border-b border-parchment/25 bg-transparent py-2 font-mono text-sm placeholder:text-dust/60 focus:border-ember focus:outline-none" />
          </label>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div role="group" aria-label="Filter by discipline" className="mt-8 flex flex-wrap gap-2">
          {(["All", ...disciplines] as const).map((d) => (
            <button key={d} type="button" aria-pressed={!skill && filter === d} onClick={() => { setFilter(d); onClearSkill(); }} className={`border px-3 py-1.5 font-mono text-xs transition-colors ${!skill && filter === d ? "border-ember bg-ember text-ink" : "border-parchment/20 text-dust hover:border-parchment/50 hover:text-parchment"}`}>
              {d}
            </button>
          ))}
        </div>
      </Reveal>
      {skill && (
        <p className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs text-dust">
          Works that use <span className="text-ember">{skill.name}</span>
          <button type="button" onClick={onClearSkill} className="border border-parchment/25 px-3 py-1.5 text-parchment hover:border-ember hover:text-ember">Show all ✕</button>
        </p>
      )}

      <p className="sr-only" aria-live="polite">{shown.length} works shown</p>
      {shown.length === 0 ? (
        <p className="mt-16 text-dust">Nothing on the shelves matches “{query}”.</p>
      ) : (
        <ul className="mt-12 grid gap-x-9 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((w, i) => (
            <li key={w.id} className={!skill && filter === "All" && !query.trim() && (w.id === "salivo" || w.id === "codeui") ? "lg:col-span-2" : ""}>
              <Reveal delay={(i % 3) * 0.1}>
                <button type="button" onClick={() => onOpen(w)} className="group block w-full text-left" aria-label={`Open ${w.title}`}>
                  <div className="relative overflow-hidden border border-parchment/10">
                    <div className="transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.2,0.65,0.3,1)] group-hover:scale-[1.045] group-hover:saturate-[0.8]">
                      <Plate id={w.id} image={w.image} className="h-64 w-full" />
                    </div>
                    <span className="absolute bottom-4 right-4 translate-y-3 bg-ink/85 px-3 py-1.5 font-mono text-[11px] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      Open ↗
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-ember">{w.discipline}</p>
                  <h3 className="mt-1 text-2xl font-light transition-colors group-hover:text-ember">{w.title}</h3>
                  <p className="mt-1 text-sm italic text-dust">{w.subtitle}</p>
                  <p className="mt-2 font-mono text-[11px] text-dust/70">{w.stack}</p>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function About({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog ref={dialog} aria-labelledby="about-title" onClick={(e) => e.target === dialog.current && dialog.current?.close()} className="m-auto w-[min(560px,92vw)] border border-parchment/15 bg-ink p-8 text-parchment">
      <img src="salivo-logo.svg" alt="Salivo logo" className="h-12 w-12" />
      <h2 id="about-title" className="mt-5 text-3xl font-light">About</h2>
      <p className="mt-4 leading-relaxed text-parchment/85">
        I'm Sahil Bhatt (Serion89). I design and build Salivo: the language, its self-hosted compiler, the Kiln backend and the tools around it. I also build apps and Claude Code skills.
      </p>
      <p className="mt-4 text-sm leading-relaxed text-dust">
        Salivo, Kiln, CodeUI and Head Chef show their real logos. The other plates are generated drawings, not screenshots. The ambient sound is synthesized in your browser and plays only when you turn it on.
      </p>
      <p className="mt-4 font-mono text-xs text-parchment/80">{contact.availability}.</p>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-sm">
            <span className="text-dust">Mail - </span>
            <a href={`mailto:${contact.email}`} className="text-ember underline-offset-4 hover:underline">{contact.email}</a>
          </span>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub (Serion89)"
            title="github.com/Serion89"
            className="text-parchment/80 transition-colors hover:text-ember"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.91c.58.11.79-.25.79-.55v-2.14c-3.2.7-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
        </div>
        <button type="button" onClick={() => dialog.current?.close()} className="border border-parchment/25 px-4 py-2 font-mono text-sm hover:border-ember hover:text-ember">Close</button>
      </div>
    </dialog>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-parchment/10 bg-soot">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
              {contact.availability}
            </p>
          </Reveal>
          <LineReveal lines={["Available for work,", "ready to ship."]} accentLast className="mt-4 text-4xl font-light md:text-5xl" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg leading-relaxed text-parchment/85">
              I take on freelance projects and am open to full-time engineering roles — compilers, systems tooling, desktop apps, and full-stack web work.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 border-b border-ember pb-1 font-mono text-sm text-parchment hover:text-ember">
                {contact.email} ↗
              </a>
              <a href={contact.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-parchment/30 pb-1 font-mono text-sm text-dust hover:border-ember hover:text-ember">
                GitHub ↗
              </a>
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-dust">Live on the web</p>
          </Reveal>
          <ul className="mt-5 space-y-3">
            {liveSites.map((s, i) => (
              <li key={s.host}>
                <Reveal delay={0.05 * i}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block border border-parchment/10 bg-ink/70 p-5 transition-colors hover:border-ember/60"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xl font-light transition-colors group-hover:text-ember">{s.title}</span>
                      <span className="font-mono text-xs text-ember">{s.host} ↗</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-dust">{s.detail}</p>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer({ onAbout }: { onAbout: () => void }) {
  return (
    <footer className="border-t border-parchment/10 bg-ink">
      <div className="mx-auto max-w-6xl px-6 pb-8 pt-24">
        <Reveal>
          <p className="max-w-3xl text-4xl font-light leading-tight md:text-6xl">
            Build the tool you wish existed. <em className="text-ember">Then make it build itself.</em>
          </p>
        </Reveal>
        <div className="mt-16 flex flex-col gap-6 border-t border-parchment/10 pt-8 font-mono text-xs text-dust md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img src="salivo-logo.svg" alt="" className="h-6 w-6" />
            <img src="kiln-logo.png" alt="" className="h-7 w-auto" />
            <span>© {new Date().getFullYear()} Sahil Bhatt</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href={`mailto:${contact.email}`} className="draw-line hover:text-parchment">Email</a>
            <a href="https://salivo.pages.dev" target="_blank" rel="noreferrer" className="draw-line hover:text-parchment">Salivo</a>
            <a href="https://demosalivoeco.pages.dev" target="_blank" rel="noreferrer" className="draw-line hover:text-parchment">3D Ecosystem</a>
            <a href="https://github.com/Serion89" target="_blank" rel="noreferrer" className="draw-line hover:text-parchment">GitHub</a>
            <button type="button" onClick={onAbout} className="draw-line hover:text-parchment">About</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [open, setOpen] = useState<Work | null>(null);
  const [skill, setSkill] = useState<SkillPick | null>(null);
  const pickSkill = (s: SkillPick) => {
    setSkill(s);
    document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
  };
  const about = useRef<HTMLDialogElement>(null);
  const showAbout = () => about.current?.showModal();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#works" className="fixed left-4 top-[-80px] z-50 bg-ember px-3 py-2 text-ink transition-all focus:top-4">Skip to works</a>
      <Header onAbout={showAbout} />
      <main>
        <Hero />
        <Stats />
        <Works onOpen={setOpen} skill={skill} onClearSkill={() => setSkill(null)} />
        <Skills onPick={pickSkill} />
        <Pipeline />
        <Benchmarks />
        <BootstrapTable />
        <LightStudy />
        <Contact />
      </main>
      <Footer onAbout={showAbout} />
      <WorkDialog work={open} onClose={() => setOpen(null)} />
      <About dialog={about} />
    </MotionConfig>
  );
}

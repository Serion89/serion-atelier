import { useRef } from "react";
import Reveal, { LineReveal } from "./Reveal";

const code = `><salivo.std.core::{outln};

pub struct Point { x: int, y: int }

impl Drop for Point {
    func drop(self) {
        outln("Cleaning up Point resources");
    }
}

func main() -> int {
    let p = Point { x: 3, y: 4 };
    outln($"Point({p.x}, {p.y})");
    return 0;
}`;

// Notes sit beside the lines they describe; the lamp reveals them.
const notes = [
  { top: "34%", text: "Drop runs at a known point, not when a collector decides." },
  { top: "66%", text: "p is owned by this scope." },
  { top: "86%", text: "Scope ends: p.drop() runs here. Nothing to free by hand." },
];

export default function LightStudy() {
  const surface = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);

  // Write CSS variables directly so moving the lamp never re-renders React.
  const place = (x: number, y: number) => {
    const s = surface.current;
    if (!s) return;
    s.style.setProperty("--lx", `${x}%`);
    s.style.setProperty("--ly", `${y}%`);
    if (slider.current) slider.current.value = String(Math.round(x));
  };
  const follow = (e: React.PointerEvent) => {
    const r = surface.current!.getBoundingClientRect();
    place(Math.max(5, Math.min(95, ((e.clientX - r.left) / r.width) * 100)), ((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <section id="light" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ember">Light study</p>
      </Reveal>
      <LineReveal lines={["Ownership,", "seen in raking light."]} accentLast className="mt-3 text-4xl font-light md:text-6xl" />
      <Reveal delay={0.1}>
        <p className="mt-4 max-w-xl text-dust">Move the lamp over the page to read the notes in the margin. On a phone, tap the page or use the slider.</p>
      </Reveal>

      <Reveal delay={0.15}>
        <div
          ref={surface}
          onPointerMove={(e) => e.pointerType !== "touch" && follow(e)}
          onPointerDown={follow}
          className="relative mt-10 grid touch-pan-y select-none gap-6 overflow-hidden border border-parchment/15 bg-soot p-6 md:grid-cols-[1.4fr_1fr] md:p-10"
        >
          <pre className="min-w-0 overflow-x-auto font-mono text-[13px] leading-[1.75] text-parchment md:text-sm">
            <code>{code}</code>
          </pre>
          <div className="relative space-y-4 md:min-h-48 md:space-y-0">
            {notes.map((n) => (
              <p key={n.text} style={{ top: n.top }} className="border-l-2 md:absolute md:-translate-y-1/2 border-ember pl-3 italic text-ember">
                {n.text}
              </p>
            ))}
          </div>
          <div className="lamp-shade pointer-events-none absolute inset-0 bg-ink/95" aria-hidden="true" />
        </div>
      </Reveal>

      <label className="mt-6 flex max-w-md items-center gap-4 font-mono text-xs text-dust">
        Lamp
        <input
          ref={slider}
          type="range"
          min={5}
          max={95}
          defaultValue={30}
          onChange={(e) => place(Number(e.target.value), 20 + Number(e.target.value) * 0.6)}
          className="w-full accent-ember"
          aria-label="Lamp position"
        />
      </label>
      <ul className="sr-only">
        {notes.map((n) => (
          <li key={n.text}>{n.text}</li>
        ))}
      </ul>
    </section>
  );
}

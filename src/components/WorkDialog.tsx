import { useEffect, useRef, useState } from "react";
import type { Work } from "../data";
import Plate from "./Plate";

const MIN = 1;
const MAX = 4;

export default function WorkDialog({ work, onClose }: { work: Work | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (work && !d.open) {
      setScale(1);
      setPos({ x: 0, y: 0 });
      d.showModal();
    } else if (!work && d.open) d.close();
  }, [work]);

  // Keep the plate from being dragged fully out of view.
  const clamp = (x: number, y: number, s = scale) => {
    const lim = (s - 1) * 220;
    return { x: Math.max(-lim, Math.min(lim, x)), y: Math.max(-lim, Math.min(lim, y)) };
  };
  const zoom = (next: number) => {
    const s = Math.max(MIN, Math.min(MAX, next));
    setScale(s);
    setPos((p) => clamp(p.x, p.y, s));
  };
  const pan = (dx: number, dy: number) => setPos((p) => clamp(p.x + dx, p.y + dy));

  const onKey = (e: React.KeyboardEvent) => {
    const step = 40;
    const actions: Record<string, () => void> = {
      ArrowLeft: () => pan(step, 0),
      ArrowRight: () => pan(-step, 0),
      ArrowUp: () => pan(0, step),
      ArrowDown: () => pan(0, -step),
      "+": () => zoom(scale + 0.5),
      "=": () => zoom(scale + 0.5),
      "-": () => zoom(scale - 0.5),
      "0": () => zoom(1),
    };
    const act = actions[e.key];
    if (act) {
      e.preventDefault();
      act();
    }
  };

  const btn = "h-9 min-w-9 px-3 border border-parchment/25 font-mono text-sm hover:border-ember hover:text-ember transition-colors";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="work-title"
      className="m-auto w-[min(1100px,94vw)] max-h-[92vh] overflow-y-auto md:overflow-hidden bg-ink text-parchment border border-parchment/15 p-0"
    >
      {work && (
        <div className="grid md:grid-cols-[1.3fr_1fr]">
          <div className="relative bg-soot md:min-h-[560px]">
            <div
              tabIndex={0}
              role="application"
              aria-label="Plate viewer. Arrow keys pan, plus and minus zoom, 0 resets."
              onKeyDown={onKey}
              onWheel={(e) => zoom(scale - Math.sign(e.deltaY) * 0.25)}
              onPointerDown={(e) => {
                if (scale === 1) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
              }}
              onPointerMove={(e) => drag.current && setPos(clamp(e.clientX - drag.current.x, e.clientY - drag.current.y))}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              className={`aspect-[4/3] md:aspect-auto md:h-full overflow-hidden touch-none ${scale > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
            >
              <div style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})` }} className="h-full w-full transition-transform duration-150 ease-out">
                <Plate id={work.id} image={work.image} className="h-full w-full" />
              </div>
            </div>
            <div className="absolute bottom-3 left-3 flex gap-2 bg-ink/80 p-1.5">
              <button type="button" className={btn} onClick={() => zoom(scale - 0.5)} aria-label="Zoom out" disabled={scale <= MIN}>−</button>
              <span className="grid min-w-14 place-items-center font-mono text-xs text-dust" aria-live="polite">{Math.round(scale * 100)}%</span>
              <button type="button" className={btn} onClick={() => zoom(scale + 0.5)} aria-label="Zoom in" disabled={scale >= MAX}>+</button>
              <button type="button" className={btn} onClick={() => zoom(1)}>Reset</button>
            </div>
            <p className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-dust/80">{work.image ? "Logo" : "Generated plate"}</p>
          </div>

          <div className="p-5 sm:p-7 md:max-h-[92vh] md:overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-ember">{work.discipline}</p>
              <button type="button" onClick={() => ref.current?.close()} className={btn} aria-label="Close">✕</button>
            </div>
            <h2 id="work-title" className="mt-3 text-4xl font-light">{work.title}</h2>
            <p className="mt-1 italic text-dust">{work.subtitle}</p>
            <p className="mt-3 font-mono text-xs text-dust">{work.stack}</p>
            <p className="mt-6 leading-relaxed">{work.summary}</p>
            <ul className="mt-6 space-y-2 border-l border-ember/50 pl-4 text-[15px] text-parchment/85">
              {work.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            {work.snippet && (
              <pre className="mt-6 overflow-x-auto bg-soot p-4 font-mono text-[12.5px] leading-relaxed text-parchment/90">
                <code>{work.snippet}</code>
              </pre>
            )}
            {(work.site || work.link) && (
              <div className="mt-8 flex flex-wrap items-center gap-6">
                {work.site && (
                  <a href={work.site.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-ember pb-1 font-mono text-sm text-ember hover:text-parchment">
                    {work.site.label} ↗
                  </a>
                )}
                {work.link && (
                  <a href={work.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-ember pb-1 font-mono text-sm hover:text-ember">
                    View on GitHub ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

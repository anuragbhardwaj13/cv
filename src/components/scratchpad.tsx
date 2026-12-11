"use client";

import { useEffect, useRef, useState } from "react";

const API =
  process.env.NEXT_PUBLIC_SCRATCHPAD_URL ??
  "https://scratchpad.a4anurag13.workers.dev";

// Drawings are stored as pen strokes on this grid, never as images.
const W = 1000;
const H = 560;
const MAX_NUMBERS = 7900; // the worker accepts 8000
const MAX_STROKES = 290;
const PENS = ["Ink", "Vermilion", "Teal"];

type Stroke = { c: number; p: number[] };
type Note = {
  id: number;
  name: string;
  message: string;
  drawing: Stroke[];
  created: number;
};

/** Smooths a stroke by curving through the midpoints of its samples. */
function path(p: number[]) {
  if (p.length < 4) return `M${p[0]} ${p[1]}h.1`;
  let d = `M${p[0]} ${p[1]}`;
  for (let i = 2; i < p.length - 2; i += 2) {
    d += `Q${p[i]} ${p[i + 1]} ${(p[i] + p[i + 2]) / 2} ${(p[i + 1] + p[i + 3]) / 2}`;
  }
  return `${d}L${p[p.length - 2]} ${p[p.length - 1]}`;
}

function Strokes({ strokes }: { strokes: Stroke[] }) {
  return (
    <g fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      {strokes.map((s, i) => (
        <path key={i} d={path(s.p)} stroke={`var(--pen-${s.c})`} />
      ))}
    </g>
  );
}

export function Scratchpad() {
  const section = useRef<HTMLElement>(null);
  const drawing = useRef<number | null>(null);
  const [lit, setLit] = useState(false);
  const [seen, setSeen] = useState(false);
  const [touchArmed, setTouchArmed] = useState(false);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [pen, setPen] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);

  // Spotlight: the band lights up while it crosses the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setLit(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    fetch(`${API}/notes`)
      .then((r) => (r.ok ? r.json() : []))
      .then((n) => alive && setNotes(n))
      .catch(() => {}); // the pad still works without the wall
    return () => {
      alive = false;
    };
  }, []);

  function point(e: React.PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const at = (v: number, max: number) =>
      Math.max(0, Math.min(max, Math.round(v * max)));
    return [
      at((e.clientX - r.left) / r.width, W),
      at((e.clientY - r.top) / r.height, H),
    ];
  }

  function onDown(e: React.PointerEvent<SVGSVGElement>) {
    if (drawing.current !== null || e.button !== 0) return;
    if (e.pointerType === "touch" && !touchArmed) return;
    const used = strokes.reduce((n, s) => n + s.p.length, 0);
    if (strokes.length >= MAX_STROKES || used > MAX_NUMBERS - 2) {
      setError("That's all the ink this page has. Undo a little to keep going.");
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = e.pointerId;
    setState("idle");
    const p = point(e);
    setStrokes((s) => [...s, { c: pen, p }]);
  }

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    if (drawing.current !== e.pointerId) return;
    const [x, y] = point(e);
    setStrokes((all) => {
      const last = all[all.length - 1];
      if (!last) return all;
      const n = last.p.length;
      if (Math.hypot(x - last.p[n - 2], y - last.p[n - 1]) < 4) return all;
      if (all.reduce((t, s) => t + s.p.length, 0) > MAX_NUMBERS) return all;
      return [...all.slice(0, -1), { ...last, p: [...last.p, x, y] }];
    });
  }

  function onUp(e: React.PointerEvent<SVGSVGElement>) {
    if (drawing.current === e.pointerId) drawing.current = null;
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    if (!strokes.length && !message.trim()) {
      setError("Draw something or write a line first.");
      return;
    }
    setError("");
    setState("sending");
    try {
      const r = await fetch(`${API}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, drawing: strokes }),
      });
      if (r.status === 429) throw new Error("That's a lot of notes. Try again in an hour.");
      if (!r.ok) throw new Error();
      setStrokes([]);
      setMessage("");
      setTouchArmed(false);
      setState("sent");
    } catch (err) {
      setState("idle");
      setError(
        (err instanceof Error && err.name === "Error" && err.message) ||
          "Couldn't send that. Your note is still here, so try again.",
      );
    }
  }

  const field =
    "w-full border-0 border-b border-ink/30 bg-transparent px-0 py-2 font-serif text-lg placeholder:text-ink-faint focus:border-accent-ink focus:outline-none focus:ring-0";
  const tool =
    "px-2 py-2 transition-colors hover:text-accent-ink disabled:pointer-events-none disabled:opacity-40";

  return (
    <section
      ref={section}
      id="scratchpad"
      data-lit={lit}
      data-seen={seen}
      className="pad-band mt-24 scroll-mt-14 py-20 md:mt-32 md:py-28 print:hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.75rem,8vw,7rem)] font-bold leading-[0.9] tracking-[-0.05em] [font-stretch:88%]">
            <span className="meta mr-3 align-top text-[11px] tracking-normal">(05)</span>
            Leave a{" "}
            <span className="relative ml-[0.12em] inline-block font-serif font-normal italic tracking-[-0.04em]">
              mark
              <svg
                viewBox="0 0 300 160"
                preserveAspectRatio="none"
                aria-hidden
                className="pad-ring absolute -left-[10%] -top-[10%] h-[132%] w-[122%] overflow-visible"
              >
                <path
                  pathLength={1}
                  vectorEffect="non-scaling-stroke"
                  d="M232 24C150 2 22 18 12 80c-8 56 92 70 160 64 78-6 124-40 116-80C280 26 190 10 110 22"
                />
              </svg>
            </span>
          </h2>
          <p className="max-w-[30ch] text-lg italic leading-snug text-ink-soft">
            You scrolled all this way. Draw me something, or just say hi.
          </p>
        </div>

        <form onSubmit={send} className="pad-sheet mt-12 md:mt-16">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="relative">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label="Drawing area. Drawing needs a mouse, pen or finger; the message box works on its own."
                className="pad-surface block w-full cursor-crosshair select-none"
                style={{ touchAction: touchArmed ? "none" : "auto" }}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onLostPointerCapture={onUp}
              >
                {strokes.length === 0 && state !== "sent" ? (
                  <g className="pad-ghost" aria-hidden>
                    <path pathLength={1} d="M392 160C388 230 382 300 376 372M380 320C402 262 438 266 436 304L432 372" />
                    <path pathLength={1} d="M486 284L480 372" />
                    <path pathLength={1} d="M490 240l1 2" />
                    <path pathLength={1} d="M570 218v30M636 218v30" />
                    <path pathLength={1} d="M546 296C566 366 644 366 664 292" />
                  </g>
                ) : null}
                <Strokes strokes={strokes} />
              </svg>

              {!touchArmed ? (
                <button
                  type="button"
                  onClick={() => {
                    setTouchArmed(true);
                    setState("idle");
                  }}
                  className="pad-arm absolute bottom-4 left-1/2 -translate-x-1/2 items-center bg-ink px-5 py-3 font-mono text-[12px] uppercase tracking-[0.08em] text-paper"
                >
                  Tap to draw
                </button>
              ) : null}
              </div>

              <div className="flex items-center justify-between border-t border-ink/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                <div className="flex gap-1" role="group" aria-label="Pen colour">
                  {PENS.map((label, i) => (
                    <button
                      key={label}
                      type="button"
                      aria-label={label}
                      aria-pressed={pen === i}
                      onClick={() => setPen(i)}
                      className="group grid size-9 place-items-center"
                    >
                      <span
                        style={{ background: `var(--pen-${i})` }}
                        className="size-4 rounded-full ring-ink ring-offset-2 ring-offset-paper transition-transform group-hover:scale-110 group-aria-pressed:ring-1"
                      />
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  {touchArmed ? (
                    <button type="button" className={tool} onClick={() => setTouchArmed(false)}>
                      Done
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className={tool}
                    disabled={!strokes.length}
                    onClick={() => {
                      setStrokes((s) => s.slice(0, -1));
                      setError("");
                    }}
                  >
                    Undo
                  </button>
                  <button
                    type="button"
                    className={tool}
                    disabled={!strokes.length}
                    onClick={() => {
                      setStrokes([]);
                      setError("");
                    }}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 border-t border-ink/15 p-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-8">
              <label>
                <span className="meta">Your name, if you like</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={40}
                  autoComplete="name"
                  className={field}
                />
              </label>
              <label>
                <span className="meta">A message</span>
                <textarea
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (state === "sent") setState("idle");
                  }}
                  maxLength={240}
                  rows={3}
                  className={`${field} resize-none`}
                />
              </label>
              <div className="mt-auto">
                <p role="status" className="mb-4 min-h-[1.4em] italic leading-snug text-ink-soft">
                  {error ||
                    (state === "sent"
                      ? "Got it, thank you. It goes on the wall once I've seen it."
                      : "")}
                </p>
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="w-full bg-ink px-5 py-4 font-mono text-[12px] uppercase tracking-[0.08em] text-paper transition-colors hover:bg-accent-ink disabled:opacity-60"
                >
                  {state === "sending" ? "Sending" : "Leave it here"}
                </button>
              </div>
            </div>
          </div>
        </form>

        {notes.length ? (
          <ul className="mt-16 grid grid-cols-2 items-start gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {notes.map((n) => (
              <li key={n.id} className="pad-note p-4">
                {n.drawing.length ? (
                  <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Drawing by ${n.name || "a visitor"}`} className="mb-3 block w-full">
                    <Strokes strokes={n.drawing} />
                  </svg>
                ) : null}
                {n.message ? (
                  <p className="break-words text-[17px] leading-snug">{n.message}</p>
                ) : null}
                <p className="meta mt-3 break-words">{n.name || "Anonymous"}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

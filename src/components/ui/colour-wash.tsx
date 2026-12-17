"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./colour-wash.module.css";

export type WashSlide = {
  src: string;
  alt: string;
  /** The giant word behind the photo. Short words fit best. */
  word: string;
  title: string;
  caption?: string;
  address?: string;
  /** The background colour. */
  colour: string;
  /** The giant word's colour, also used for the text and controls. Keep it at 4.5:1 against colour or more. */
  ink?: string;
};

type Props = {
  slides: WashSlide[];
  /** Seconds each slide stays before the next; the line along the bottom fills as it counts. 0 turns autoplay off. */
  interval?: number;
  /** How long the change takes, in seconds. */
  duration?: number;
  /** Optional external slide index (e.g. driven by page scroll). */
  controlledIndex?: number;
  /** Optional callback whenever the active slide changes (manual arrows/keys/swipe). */
  onIndexChange?: (index: number) => void;
  /** Optional callback when the user clicks the active photo card or explore button. */
  onSelectSlide?: (slide: WashSlide, index: number) => void;
  className?: string;
};

const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const COMPLEX_SCRIPT_RE = /[\u0600-\u06FF\u0900-\u097F]/;
const ARABIC_RE = /[\u0600-\u06FF]/;

function splitWordSegments(text: string): string[] {
  // Keep Arabic words intact so cursive contextual letter joining never breaks.
  if (ARABIC_RE.test(text)) {
    return text.split(/( )/);
  }
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return [...text];
}

/**
 * A full-screen slider where three things change together: the background colour washes across from the side
 * you're heading, the giant word behind the photo rolls out through a mask as the next rolls in, and the photo
 * itself swings out one side as the next swings in from the other. The photo leans toward the pointer.
 */
export function ColourWash({
  slides,
  interval = 5,
  duration = 1.1,
  controlledIndex,
  onIndexChange,
  onSelectSlide,
  className = "",
}: Props) {
  const host = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<{ index: number; dir: number } | null>(null);
  const state = useRef({ index: 0, busy: false, paused: false, timer: null as Animation | null });
  const pendingToRef = useRef<number | null>(null);
  const goRef = useRef<(to: number) => void>(() => {});
  const onIndexChangeRef = useRef(onIndexChange);
  useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  }, [onIndexChange]);

  const n = slides.length;

  useEffect(() => {
    slides.forEach((sl) => {
      const img = new Image();
      img.src = sl.src;
      img.decode().catch(() => {});
    });
  }, [slides]);

  const countdown = useCallback(() => {
    const s = state.current;
    const el = line.current;
    s.timer?.cancel();
    s.timer = null;
    if (!el || !interval || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = el.animate(
      { transform: ["scaleX(0)", "scaleX(1)"], transformOrigin: ["left", "left"] },
      { duration: interval * 1000, easing: "linear", fill: "forwards" }
    );
    if (s.paused) t.pause();
    t.onfinish = () => goRef.current(s.index + 1);
    s.timer = t;
  }, [interval]);

  const go = useCallback(
    (to: number, notifyParent = true) => {
      const s = state.current;
      if (n < 2) return;
      const next = ((to % n) + n) % n;
      if (s.busy) {
        if (next !== s.index) pendingToRef.current = to;
        return;
      }
      if (next === s.index) return;
      const dir = to > s.index ? 1 : -1;
      s.busy = true;
      pendingToRef.current = null;
      const t = s.timer;
      const k = t && interval ? Math.min(1, Number(t.currentTime ?? 0) / (interval * 1000)) : 0;
      t?.cancel();
      s.timer = null;
      if (k > 0 && interval > 0) {
        line.current?.animate(
          { transform: [`scaleX(${k})`, "scaleX(0)"], transformOrigin: ["right", "right"] },
          { duration: 600, easing: EASE }
        );
      }
      const img = new Image();
      img.src = slides[next].src;
      img
        .decode()
        .catch(() => {})
        .then(() => {
          setPrev({ index: s.index, dir });
          s.index = next;
          setIndex(next);
          if (notifyParent) onIndexChangeRef.current?.(next);
          setTimeout(() => {
            s.busy = false;
            countdown();
            const queued = pendingToRef.current;
            if (queued !== null && ((queued % n) + n) % n !== s.index) {
              pendingToRef.current = null;
              goRef.current(queued);
            }
          }, duration * 1000 + 80);
        });
    },
    [n, slides, duration, interval, countdown]
  );

  useEffect(() => {
    goRef.current = go;
  }, [go]);

  // Sync external controlled index (e.g. scroll-driven progression)
  useEffect(() => {
    if (typeof controlledIndex !== "number") return;
    const clamped = ((controlledIndex % n) + n) % n;
    if (clamped !== state.current.index) {
      // Pass raw target index direction so forward steps wash right -> left (+1)
      const stepTarget = clamped > state.current.index ? clamped : clamped;
      go(stepTarget, false);
    }
  }, [controlledIndex, n, go]);

  useEffect(() => {
    countdown();
    const el = host.current;
    if (!el) return;
    const s = state.current;
    const io = new IntersectionObserver(([e]) => {
      s.paused = !e.isIntersecting;
      if (e.isIntersecting) s.timer?.play();
      else s.timer?.pause();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      s.timer?.cancel();
    };
  }, [countdown]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const s = state.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aim = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let raf = 0;
    let visible = false;
    let running = false;
    let then = performance.now();
    const wake = () => {
      if (running || !visible || reduced) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(el);
    const tick = () => {
      const now = performance.now();
      const k = 1 - Math.pow(0.93, Math.min(0.1, (now - then) / 1000) * 60);
      then = now;
      if (!visible || !card.current) {
        running = false;
        return;
      }
      lean.x += (aim.x - lean.x) * k;
      lean.y += (aim.y - lean.y) * k;
      if (Math.abs(aim.x - lean.x) + Math.abs(aim.y - lean.y) < 0.002) {
        lean.x = aim.x;
        lean.y = aim.y;
        running = false;
      } else {
        raf = requestAnimationFrame(tick);
      }
      card.current.style.transform = `rotateX(${(-lean.y * 8).toFixed(3)}deg) rotateY(${(
        lean.x * 10
      ).toFixed(3)}deg)`;
    };

    const onKey = (e: KeyboardEvent) => {
      if (!el.contains(document.activeElement) && document.activeElement !== document.body) return;
      if (e.key === "ArrowRight") go(s.index + 1);
      if (e.key === "ArrowLeft") go(s.index - 1);
    };
    let start: { x: number; y: number } | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = el.getBoundingClientRect();
      aim.x = ((e.clientX - b.left) / b.width) * 2 - 1;
      aim.y = ((e.clientY - b.top) / b.height) * 2 - 1;
      wake();
    };
    const leave = () => {
      aim.x = 0;
      aim.y = 0;
      wake();
    };
    const down = (e: PointerEvent) => {
      start = (e.target as Element).closest("button") ? null : { x: e.clientX, y: e.clientY };
    };
    const up = (e: PointerEvent) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) {
        go(s.index + (dx < 0 ? 1 : -1));
      }
      start = null;
    };
    window.addEventListener("keydown", onKey);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
    };
  }, [go]);

  const slide = slides[index];
  const dir = prev?.dir ?? 1;
  const ms = duration * 1000;
  const moving = (name: string, delay = 0) =>
    prev ? `${name} ${ms}ms ${EASE} ${delay}ms both` : undefined;

  const word = (i: number, leaving: boolean) => {
    const rawWord = slides[i].word;
    const isComplex = COMPLEX_SCRIPT_RE.test(rawWord);
    const segments = splitWordSegments(rawWord);
    return (
      <div
        key={leaving ? `out-${i}-${index}` : `in-${i}`}
        aria-hidden="true"
        className={`${styles.giantWordLine} ${leaving ? "wash-leave" : ""}`}
        style={{
          color: slides[i].ink ?? "#fff",
          letterSpacing: isComplex ? "0em" : undefined,
        }}
      >
        {segments.map((seg, k) => (
          <span
            key={k}
            className={`wash-move ${styles.giantChar}`}
            style={{
              ["--dir" as string]: dir,
              animation: moving(leaving ? "wash-down" : "wash-up", k * 45 + (leaving ? 0 : 120)),
            }}
          >
            {seg === " " ? "\u00A0" : seg}
          </span>
        ))}
      </div>
    );
  };

  const photo = (i: number, leaving: boolean) => (
    <div
      key={leaving ? `out-${i}-${index}` : `in-${i}`}
      className={`wash-move ${styles.photoCard} ${leaving ? "wash-leave" : ""}`}
      style={{
        ["--dir" as string]: dir,
        animation: moving(leaving ? "wash-card-out" : "wash-card-in", leaving ? 0 : 60),
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- swapped by hand */}
      <img
        src={slides[i].src}
        alt={leaving ? "" : slides[i].alt}
        draggable={false}
        className={styles.photoImg}
      />
    </div>
  );

  const staticProgress = n > 0 ? (index + 1) / n : 1;

  return (
    <section
      ref={host}
      aria-roledescription="carousel"
      aria-label="Platform languages showcase"
      className={`${styles.host} ${className}`}
      style={{ color: slide.ink ?? "#fff" }}
    >
      <div
        aria-hidden="true"
        className={styles.fillLayer}
        style={{ background: slides[prev ? prev.index : index].colour }}
      />
      <div
        key={`wash-${index}`}
        aria-hidden="true"
        className={`wash-move ${styles.fillLayer}`}
        style={{
          background: slide.colour,
          animation: moving(dir > 0 ? "wash-from-right" : "wash-from-left"),
        }}
      />

      <div className={styles.giantWordWrap}>
        {prev && prev.index !== index && word(prev.index, true)}
        {word(index, false)}
      </div>

      <div
        className={styles.cardSlot}
        onClick={() => onSelectSlide?.(slide, index)}
        style={{ cursor: onSelectSlide ? "pointer" : undefined }}
        title={onSelectSlide ? `Explore ${slide.word} projects` : undefined}
      >
        <div ref={card} className={styles.cardInner}>
          {prev && prev.index !== index && photo(prev.index, true)}
          {photo(index, false)}
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.bottomRow}>
          <div className={styles.copyCol}>
            <Swap index={index} prev={prev} delay={0}>
              {(i) => (
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    border: "1px solid color-mix(in srgb, currentColor 35%, transparent)",
                    marginBottom: "8px",
                    opacity: 0.92,
                  }}
                >
                  {slides[i].word}
                </span>
              )}
            </Swap>
            <Swap index={index} prev={prev} className={styles.titleText}>
              {(i) => slides[i].title}
            </Swap>
            <Swap index={index} prev={prev} delay={90} className={styles.captionText}>
              {(i) => slides[i].caption ?? ""}
            </Swap>
            {slide.address ? (
              <Swap index={index} prev={prev} delay={130}>
                {(i) =>
                  slides[i].address ? (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        marginTop: "8px",
                        fontSize: "0.84rem",
                        fontWeight: 600,
                        opacity: 0.88,
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <circle cx="12" cy="10.5" r="2" fill="currentColor" />
                      </svg>
                      {slides[i].address}
                    </span>
                  ) : null
                }
              </Swap>
            ) : null}
          </div>
          <div className={styles.controls}>
            {onSelectSlide ? (
              <button
                type="button"
                onClick={() => onSelectSlide(slide, index)}
                style={{
                  border: "1px solid color-mix(in srgb, currentColor 42%, transparent)",
                  background: "color-mix(in srgb, currentColor 12%, transparent)",
                  color: "inherit",
                  padding: "10px 16px",
                  borderRadius: "999px",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  whiteSpace: "nowrap",
                }}
              >
                Explore {slide.word} Projects →
              </button>
            ) : null}
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(index + d)}
                aria-label={d < 0 ? "Previous slide" : "Next slide"}
                className={styles.arrowBtn}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d={d < 0 ? "M11 4 6 9l5 5" : "m7 4 5 5-5 5"}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <div className={styles.progressRow}>
          <Swap index={index} prev={prev}>
            {(i) => String(i + 1).padStart(2, "0")}
          </Swap>
          <div aria-hidden="true" className={styles.progressTrack}>
            <div
              ref={line}
              className={styles.progressFill}
              style={
                interval === 0
                  ? { transform: `scaleX(${staticProgress})` }
                  : { transform: "scaleX(0)" }
              }
            />
          </div>
          <span>{String(n).padStart(2, "0")}</span>
        </div>
      </div>
      <p className={styles.srOnly} aria-live="polite">
        Slide {index + 1} of {n}: {slide.title}
      </p>
      <style>{`
        @keyframes wash-from-right { from { clip-path: ellipse(0% 75% at 100% 50%); } to { clip-path: ellipse(150% 150% at 100% 50%); } }
        @keyframes wash-from-left { from { clip-path: ellipse(0% 75% at 0% 50%); } to { clip-path: ellipse(150% 150% at 0% 50%); } }
        @keyframes wash-up { from { transform: translateY(calc(var(--dir) * 170%)); } to { transform: none; } }
        @keyframes wash-down { from { transform: none; } to { transform: translateY(calc(var(--dir) * -170%)); } }
        @keyframes wash-card-in { from { transform: translate3d(calc(var(--dir) * (50vw + 120%)), 8vh, 0) rotate(calc(var(--dir) * 16deg)); } to { transform: none; } }
        @keyframes wash-card-out { from { transform: none; } to { transform: translate3d(calc(var(--dir) * (-50vw - 120%)), 8vh, 0) rotate(calc(var(--dir) * -16deg)); } }
        @media (prefers-reduced-motion: reduce) { .wash-move { animation: none !important; } .wash-leave { display: none; } }
      `}</style>
    </section>
  );
}

function Swap({
  index,
  prev,
  delay = 0,
  className = "",
  children,
}: {
  index: number;
  prev: { index: number; dir: number } | null;
  delay?: number;
  className?: string;
  children: (i: number) => ReactNode;
}) {
  const dir = prev?.dir ?? 1;
  const part = (i: number, leaving: boolean) => (
    <span className={styles.swapClip}>
      <span
        className={`wash-move ${styles.swapInner}`}
        style={{
          ["--dir" as string]: dir,
          animation: prev
            ? `${leaving ? "wash-down" : "wash-up"} 1s ${EASE} ${delay + (leaving ? 0 : 120)}ms both`
            : undefined,
        }}
      >
        {children(i)}
      </span>
    </span>
  );
  return (
    <div className={`${styles.swapGrid} ${className}`}>
      {prev && prev.index !== index && (
        <div key={`out-${prev.index}-${index}`} aria-hidden="true" className={`wash-leave ${styles.swapCell}`}>
          {part(prev.index, true)}
        </div>
      )}
      <div key={`in-${index}`} className={styles.swapCell}>
        {part(index, false)}
      </div>
    </div>
  );
}

export default ColourWash;

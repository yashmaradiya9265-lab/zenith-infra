"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./word-drum.module.css";

export type DrumItem = {
  src: string;
  alt: string;
  title: string;
  caption?: string;
};

type Props = {
  items: DrumItem[];
  /** How far apart the titles sit round the drum, in degrees. */
  spacing?: number;
  label?: string;
  onOpenMenu?: () => void;
  className?: string;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mod = (v: number, m: number) => ((v % m) + m) % m;

/**
 * One screen where a drum of titles turns as you scroll, forever. The titles
 * sit round a cylinder lying on its side: the one at the front is sharp and
 * bright between two hairlines, the rest tip away, dim and blur. Behind it the
 * photos follow the drum: the current one shrinks into the middle of the
 * screen, uncovering the next one underneath.
 */
export function WordDrum({
  items,
  spacing = 20,
  label = "WIPA Resource Library",
  onOpenMenu,
  className = "",
}: Props) {
  const host = useRef<HTMLElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const layerEls = useRef<(HTMLImageElement | null)[]>([]);

  const list = useRef(items);
  useEffect(() => {
    list.current = items;
  });
  const settings = useRef({ spacing });
  useEffect(() => {
    settings.current = { spacing };
  });

  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const nav = useRef<{ step: (d: number) => void; to: (i: number) => void }>({
    step: () => {},
    to: () => {},
  });
  const n = items.length;

  useEffect(() => {
    const el = host.current;
    const box = drum.current;
    if (!el || !box || n < 1) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = 0;
    let target = 0;
    let shown = 0;
    let moving = 0;
    let raf = 0;
    let fs = 16;
    let then = performance.now();
    let onScreen = false;
    let running = false;
    let held = false;

    const wake = () => {
      if (running || !onScreen) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const D = 800;
    const SHRINK = "cubic-bezier(0.5, 0, 0.3, 1)";
    const SHADOW = "0 24px 50px -24px rgba(0,0,0,0.6)";
    const MAX_LEAVE = 6;
    const MAX_GROW = 4;

    type Layer = {
      img: HTMLImageElement;
      role: "free" | "base" | "leave" | "grow" | "full";
      item: number;
      anim: Animation | null;
      t: number;
    };

    const layers: Layer[] = layerEls.current
      .filter(Boolean)
      .map((img) => ({ img: img!, role: "free", item: -1, anim: null, t: 0 }));
    let seq = 0;
    let crossed = 0;
    if (layers[0]) Object.assign(layers[0], { role: "base", item: 0, t: 0 });

    list.current.forEach((it) => {
      const im = new Image();
      im.src = it.src;
      im.decode().catch(() => {});
    });

    const release = (L: Layer) => {
      L.anim?.cancel();
      L.anim = null;
      L.role = "free";
      L.img.style.visibility = "hidden";
      L.img.style.boxShadow = "";
      L.img.style.transform = "";
    };

    const take = (itemIdx: number) => {
      let L = layers.find((l) => l.role === "free");
      if (!L) {
        L =
          layers.filter((l) => l.role === "leave").sort((x, y) => x.t - y.t)[0] ?? layers[0];
      }
      L.anim?.cancel();
      L.anim = null;
      L.item = itemIdx;
      const src = list.current[itemIdx]?.src ?? "";
      if (L.img.dataset.src !== src) {
        L.img.src = src;
        L.img.dataset.src = src;
      }
      L.img.style.visibility = "";
      L.img.style.transform = "";
      L.t = ++seq;
      return L;
    };

    const scaleOf = (L: Layer) => {
      const m = getComputedStyle(L.img).transform;
      return m && m !== "none" ? new DOMMatrixReadOnly(m).a : 1;
    };

    const shrink = (L: Layer) => {
      const from = scaleOf(L);
      L.anim?.cancel();
      L.role = "leave";
      L.t = ++seq;
      L.img.style.zIndex = String(600 - (seq % 500));
      L.img.style.boxShadow = SHADOW;
      const a = L.img.animate(
        { transform: [`scale(${from.toFixed(4)})`, "scale(0)"] },
        { duration: D * Math.max(0.35, from), easing: SHRINK, fill: "both" }
      );
      L.anim = a;
      a.onfinish = () => {
        if (L.anim === a) release(L);
      };
      const leaving = layers.filter((l) => l.role === "leave").sort((x, y) => x.t - y.t);
      for (let k = 0; k < leaving.length - MAX_LEAVE; k++) release(leaving[k]);
    };

    const settleBase = () => {
      if (layers.some((l) => l.role === "grow")) return;
      const done = layers
        .filter((l) => l.role === "full" || l.role === "base")
        .sort((x, y) => y.t - x.t);
      const top = done[0];
      if (!top) return;
      done.slice(1).forEach(release);
      top.role = "base";
      top.img.style.zIndex = "1";
      top.img.style.boxShadow = "";
    };

    const photo = (toAt: number, d: number) => {
      const to = mod(toAt, n);
      if (reduced) {
        layers.filter((l) => l.role !== "free").forEach(release);
        const B = take(to);
        B.role = "base";
        B.img.style.zIndex = "1";
        return;
      }
      if (d > 0) {
        layers
          .filter((l) => l.role === "grow" || l.role === "full" || l.role === "base")
          .sort((x, y) => (y.role === "base" ? -1 : x.role === "base" ? 1 : y.t - x.t))
          .forEach(shrink);
        const B = take(to);
        B.role = "base";
        B.img.style.zIndex = "1";
        B.img.style.boxShadow = "";
        const settleAnim = B.img.animate(
          { transform: ["scale(1.1)", "scale(1)"] },
          { duration: D, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
        );
        B.anim = settleAnim;
        settleAnim.onfinish = () => {
          if (B.anim !== settleAnim) return;
          settleAnim.cancel();
          B.anim = null;
        };
      } else {
        const G = take(to);
        G.role = "grow";
        G.img.style.zIndex = String(900 + (seq % 90));
        G.img.style.boxShadow = SHADOW;
        const a = G.img.animate(
          { transform: ["scale(0)", "scale(1)"] },
          { duration: D, easing: SHRINK, fill: "both" }
        );
        G.anim = a;
        const arrive = () => {
          if (G.anim !== a) return;
          a.cancel();
          G.anim = null;
          G.role = "full";
          G.img.style.boxShadow = "";
          settleBase();
        };
        a.onfinish = arrive;
        const growing = layers.filter((l) => l.role === "grow").sort((x, y) => x.t - y.t);
        if (growing.length > MAX_GROW) {
          const oldest = growing[0];
          oldest.anim?.cancel();
          oldest.anim = null;
          oldest.role = "full";
          oldest.img.style.transform = "";
          oldest.img.style.boxShadow = "";
          layers
            .filter((l) => (l.role === "base" || l.role === "full") && l.t < oldest.t)
            .forEach(release);
        }
      }
    };

    const draw = () => {
      const step = settings.current.spacing;
      const radius = (fs * 1.18) / ((step * Math.PI) / 180);
      [...box.children].forEach((node, i) => {
        const t = node as HTMLElement;
        let k = mod(i - pos, n);
        if (k > n / 2) k -= n;
        const a = k * step;
        const off = Math.abs(a);
        if (a < -step * 0.45 || off > 95) {
          t.style.visibility = "hidden";
          return;
        }
        const topFade = a < 0 ? clamp(1 + a / (step * 0.45), 0, 1) : 1;
        t.style.visibility = "";
        t.style.transform = `translateY(-50%) translateZ(${(-radius).toFixed(1)}px) rotateX(${(-a).toFixed(2)}deg) translateZ(${radius.toFixed(1)}px)`;
        t.style.opacity = (
          Math.cos((Math.min(off, 90) * Math.PI) / 180) ** 1.6 *
          (off < step / 2 ? 1 : 0.6) *
          topFade
        ).toFixed(3);
        t.style.filter = off < 1 ? "" : `blur(${Math.min(6, off * 0.1).toFixed(2)}px)`;
      });
      const at = Math.round(pos);
      while (crossed < at) photo(++crossed, 1);
      while (crossed > at) photo(--crossed, -1);
      const now = mod(crossed, n);
      if (now !== shown) {
        setDir(mod(now - shown, n) <= n / 2 ? 1 : -1);
        shown = now;
        setActive(now);
      }
    };

    const measure = () => {
      fs = parseFloat(getComputedStyle(box).fontSize) || 16;
      draw();
    };

    let idle = 0;
    const settle = () => {
      const base = Math.floor(target);
      const f = target - base;
      target =
        moving > 0
          ? f > 0.12
            ? base + 1
            : base
          : moving < 0
            ? f < 0.88
              ? base
              : base + 1
            : Math.round(target);
      wake();
    };
    const settleSoon = (ms = 180) => {
      clearTimeout(idle);
      idle = window.setTimeout(settle, ms);
    };
    const nudge = (by: number) => {
      if (n < 2 || !by) return;
      moving = Math.sign(by);
      target += by;
      if (reduced) target = Math.round(target + (by > 0 ? 0.49 : -0.49));
      wake();
    };
    nav.current = {
      step: (d) => {
        moving = d;
        target = Math.round(target) + d;
        wake();
      },
      to: (i) => {
        let d = mod(i - mod(Math.round(target), n), n);
        if (d > n / 2) d -= n;
        moving = Math.sign(d);
        target = Math.round(target) + d;
        wake();
      },
    };

    function tick() {
      const now = performance.now();
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      pos += (target - pos) * (reduced ? 1 : 1 - Math.exp(-dt * (held ? 24 : 10)));
      const done = Math.abs(target - pos) < 0.0005 && Number.isInteger(target);
      if (done) pos = target;
      draw();
      if (done || !onScreen) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    let hand: {
      x: number;
      y: number;
      from: number;
      id: number;
      last: number;
      t: number;
      v: number;
    } | null = null;
    const PX = 230;
    const along = (e: PointerEvent) => {
      const dx = e.clientX - hand!.x;
      const dy = e.clientY - hand!.y;
      return Math.abs(dx) > Math.abs(dy) ? -dx : -dy;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as Element).closest("button")) return;
      clearTimeout(idle);
      hand = {
        x: e.clientX,
        y: e.clientY,
        from: target,
        id: e.pointerId,
        last: 0,
        t: performance.now(),
        v: 0,
      };
    };
    const onMove = (e: PointerEvent) => {
      if (!hand || e.pointerId !== hand.id) return;
      const d = along(e);
      if (!held && Math.abs(d) < 6) return;
      if (!held) {
        held = true;
        try {
          el.setPointerCapture(e.pointerId);
        } catch {}
      }
      const now = performance.now();
      hand.v = (d - hand.last) / Math.max(1, now - hand.t);
      hand.last = d;
      hand.t = now;
      moving = Math.sign(hand.v) || moving;
      target = hand.from + d / PX;
      if (reduced) target = Math.round(target);
      wake();
    };
    const onUp = (e: PointerEvent) => {
      const h = hand;
      hand = null;
      if (!h || e.pointerId !== h.id) return;
      const wasHeld = held;
      held = false;
      if (!wasHeld) return;
      target += clamp((h.v * 200) / PX, -3, 3);
      settle();
    };

    const onWheel = (e: WheelEvent) => {
      const delta =
        (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) *
        (e.deltaMode === 1 ? 16 : 1);
      const b = el.getBoundingClientRect();
      const fills = Math.abs(b.top) < 4 && b.bottom >= window.innerHeight - 4;
      if (!fills || !delta || n < 2) return;
      e.preventDefault();
      e.stopPropagation();
      nudge(delta / 450);
      settleSoon(reduced ? 60 : 180);
    };
    const onKey = (e: KeyboardEvent) => {
      const d =
        e.key === "ArrowDown" || e.key === "ArrowRight"
          ? 1
          : e.key === "ArrowUp" || e.key === "ArrowLeft"
            ? -1
            : 0;
      if (!d) return;
      e.preventDefault();
      nav.current.step(d);
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      wake();
    });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("keydown", onKey);
    };
  }, [n]);

  const item = items[active] ?? items[0];

  return (
    <section
      ref={host}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Titles. Use the arrow keys to turn the drum."
      className={`${styles.section} ${className}`}
    >
      <div className={styles.layers}>
        {Array.from({ length: 14 }, (_, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- layered by hand
          <img
            key={i}
            ref={(el) => {
              layerEls.current[i] = el;
            }}
            src={i === 0 ? items[0]?.src : undefined}
            data-src={i === 0 ? items[0]?.src : undefined}
            alt=""
            aria-hidden="true"
            draggable={false}
            className={styles.layerImg}
            style={{ visibility: i === 0 ? undefined : "hidden", zIndex: 1 }}
          />
        ))}
        {item ? <span role="img" aria-label={item.alt} className={styles.srOnly} /> : null}
      </div>

      <div aria-hidden="true" className={styles.scrim} />
      <div aria-hidden="true" className={styles.hairlines} />

      <div className={styles.perspective}>
        <div ref={drum} className={styles.drum}>
          {items.map((it, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => nav.current.to(i)}
              aria-hidden="true"
              className={styles.drumBtn}
            >
              {it.title}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.topBar}>
        <span className={styles.topBrand}>{label}</span>
        <div className={styles.topRight}>
          <p className={styles.hint}>
            <span className={styles.hintMouse}>Swipe or scroll</span>
            <span className={styles.hintTouch}>Swipe</span>
          </p>
          {onOpenMenu ? (
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open navigation menu"
              className={styles.menuBtn}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 6.5h16M4 12h16M4 17.5h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          ) : null}
        </div>
      </div>

      <div className={styles.captionWrap}>
        <p aria-live="polite" className={styles.caption}>
          {item ? (
            <>
              <span className={styles.srOnly}>
                {active + 1} of {n}: {item.title}.{" "}
              </span>
              <span
                key={active}
                className={styles.drumIn}
                style={{ ["--dir" as string]: dir }}
              >
                {item.caption}
              </span>
            </>
          ) : null}
        </p>
      </div>

      <div aria-hidden="true" className={styles.focusRing} />
    </section>
  );
}

export default WordDrum;

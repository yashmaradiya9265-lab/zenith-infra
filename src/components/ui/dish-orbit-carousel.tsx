"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Dish Orbit Carousel: a smart-kitchen-display menu. The plated dish sits on
 * the left; changing dish swings it out over the top on a wide orbit while the
 * next plate swings in from the other side. The two-weight title wipes out and
 * back in (thin line from the right, heavy line from the left), the chef card
 * and its coloured rating badge cross-fade, and a pastel arc behind the scene
 * turns and takes the dish's colour. The page scroll drives it: the section
 * pins and each stretch of scroll brings the next dish, endlessly both ways.
 * Arrows, thumbnails, the side pager, arrow keys and swipes jump too.
 */

export type Dish = {
  /** The thin first title line, e.g. "Char grill". */
  title: string;
  /** The heavy second title line, e.g. "Ribeye". */
  subtitle: string;
  /** Plate photo, ideally a top-down cut-out (transparent PNG/WebP), square. */
  image: string;
  alt?: string;
  /** Small line above the title. Defaults to "#n Most loved dish". */
  eyebrow?: string;
  /** Two-line label under the thumbnail. Defaults to title + subtitle. */
  label?: string;
  rating: number;
  chef: string;
  /** Kitchen or restaurant, under the chef's name. */
  kitchen?: string;
  description: string;
  likes: number;
  ingredients?: string[];
  /** Badge and band colour: hex or rgb(), so the band can morph between dishes. */
  accent: string;
};

export type DishOrbitCarouselProps = {
  dishes: Dish[];
  /** Root height. A definite length: percentages collapse on a host page. */
  height?: string;
  /** Optional photo behind the display, e.g. a kitchen wall. Washed by the theme background. */
  backdrop?: string;
  /** Scroll on forever: past the last dish comes the first again, and up from the first, the last. */
  loop?: boolean;
  /** Optional custom font URL (woff2). Defaults to Outfit via next/font/google. */
  fontSrc?: string | null;
  onPlay?: (dish: Dish, index: number) => void;
  onOrder?: (dish: Dish, index: number) => void;
  onMenu?: () => void;
  onChange?: (index: number) => void;
  tabLabels?: [string, string];
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  cardFooterMode?: "reactions" | "feature";
  badgeMode?: "rating" | "index";
  showTopBar?: boolean;
  ariaLabel?: string;
  className?: string;
};

export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0;
  return ((Math.round(i) % n) + n) % n;
}

export function stepDirection(from: number, to: number, n: number): 1 | -1 {
  if (n <= 0) return 1;
  const fwd = (((to - from) % n) + n) % n;
  return fwd <= n - fwd ? 1 : -1;
}

export function scrollSteps(n: number, loop: boolean): number {
  return Math.max(0, loop ? n : n - 1);
}

export function segmentFor(i: number, current: number, n: number, loop: boolean): number {
  return loop && i === 0 && current > n / 2 ? n : i;
}

export function stripStart(index: number, n: number, visible: number): number {
  if (n <= visible) return 0;
  return Math.max(0, Math.min(index - 1, n - visible));
}

export function fitSize(chars: number, max: number, width: number, em: number): number {
  return Math.min(max, width / (Math.max(1, chars) * em));
}

export function arcPath(
  a0: number,
  a1: number,
  cx: number,
  cy: number,
  r: number,
  w: number,
  steps = 48
): string {
  const outer: string[] = [];
  const inner: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180;
    const h = (w / 2) * Math.pow(Math.sin(Math.PI * t), 0.45);
    const c = Math.cos(a);
    const s = Math.sin(a);
    outer.push((cx + c * (r + h)).toFixed(1) + " " + (cy + s * (r + h)).toFixed(1));
    inner.push((cx + c * (r - h)).toFixed(1) + " " + (cy + s * (r - h)).toFixed(1));
  }
  return "M" + outer.join("L") + "L" + inner.reverse().join("L") + "Z";
}

export const ARC_REST = [
  [52, 102],
  [50, 108],
  [54, 106],
  [48, 104],
];
export function arcRest(index: number): number[] {
  return ARC_REST[((index % ARC_REST.length) + ARC_REST.length) % ARC_REST.length];
}

export const ARC_SWEEP = [38, 146];

const ORBIT_X = 292;
const ORBIT_Y = -490;
const ORBIT_R = 720;
const SCROLL_PER_DISH = 0.48;
const SWING = 50;
const ITEM = 128;
const VISIBLE = 5;

const FONT = "dsh-face";

const CSS =
  ".dsh-trk{position:relative;width:100%;" +
  "--color-background:var(--bg-primary,#ffffff);--color-foreground:var(--text-heading,#0f172a);" +
  "--color-muted-foreground:var(--text-muted,#64748b);--color-primary:#5a32fa}" +
  ".dsh-root{position:sticky;top:0;overflow:hidden;width:100%;background:var(--color-background);color:var(--color-foreground);" +
  "container-type:inline-size;-webkit-tap-highlight-color:transparent}" +
  ".dsh-root *{box-sizing:border-box}" +
  ".dsh-bd{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none}" +
  ".dsh-wash{position:absolute;inset:0;background:color-mix(in oklab,var(--color-background) 38%,transparent);pointer-events:none}" +
  ".dsh-dim{position:absolute;inset:0;background:var(--color-background);mix-blend-mode:multiply;opacity:.72;pointer-events:none}" +
  ".dsh-root:focus-visible{outline:2px solid var(--color-primary);outline-offset:-4px}" +
  ".dsh-canvas{position:absolute;left:50%;top:50%;width:1240px;height:620px;transform:translate(-50%,-50%) scale(var(--dsh-s,1));transform-origin:50% 50%}" +
  ".dsh-arc{position:absolute;left:0;top:0;width:1240px;height:620px;overflow:visible;pointer-events:none}" +
  ".dsh-btn{appearance:none;border:0;background:none;color:inherit;font:inherit;padding:0;margin:0;cursor:pointer}" +
  ".dsh-btn:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px;border-radius:10px}" +
  ".dsh-ico{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}" +
  ".dsh-top{position:absolute;left:1104px;top:40px;display:flex;gap:14px}" +
  ".dsh-top .dsh-btn{width:36px;height:36px;display:grid;place-items:center;border-radius:10px}" +
  ".dsh-pager{position:absolute;left:36px;top:150px;display:flex;flex-direction:column;align-items:center;gap:6px}" +
  ".dsh-dot{width:14px;height:10px;display:grid;place-items:center}" +
  ".dsh-dot i{display:block;width:3px;height:3px;border-radius:3px;background:var(--color-foreground);opacity:.45;transition:height .55s cubic-bezier(.22,1,.36,1),opacity .4s}" +
  ".dsh-dot[aria-current] i{height:22px;opacity:.9}" +
  ".dsh-dot[aria-current]{height:26px}" +
  ".dsh-dot{transition:height .55s cubic-bezier(.22,1,.36,1)}" +
  ".dsh-plates{position:absolute;left:96px;top:88px;width:280px;height:280px;touch-action:pan-y}" +
  ".dsh-orbit{position:absolute;inset:0;transform-origin:70% -206.4%;visibility:hidden;will-change:transform}" +
  ".dsh-orbit>img{display:block;width:280px;height:280px;max-width:none;object-fit:cover;border-radius:50%;user-select:none;-webkit-user-drag:none;" +
  "filter:drop-shadow(0 18px 26px rgba(0,0,0,.2)) drop-shadow(0 4px 8px rgba(0,0,0,.12))}" +
  ".dsh-head{position:absolute;left:416px;top:110px;width:430px;height:168px;z-index:2}" +
  ".dsh-hd{position:absolute;inset:0;visibility:hidden}" +
  ".dsh-eye{font-size:13.5px;font-weight:600;letter-spacing:.01em;margin:0 0 6px 2px}" +
  ".dsh-t1,.dsh-t2{display:block;white-space:nowrap;line-height:1.02;text-transform:uppercase;margin:0}" +
  ".dsh-t1{font-weight:200;letter-spacing:-.015em;margin-top:8px}" +
  ".dsh-t2{font-weight:800;letter-spacing:-.025em;margin-top:8px;color:color-mix(in oklab,var(--color-foreground) 86%,transparent)}" +
  ".dsh-acts{position:absolute;left:424px;top:308px;display:flex;gap:48px;font-size:13.5px;font-weight:500}" +
  ".dsh-acts .dsh-btn{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:999px;transition:background .25s ease,transform .2s ease}" +
  ".dsh-acts .dsh-btn:hover{background:color-mix(in oklab,var(--color-foreground) 6%,transparent);transform:translateY(-1px)}" +
  ".dsh-acts .dsh-ico{width:14px;height:14px}" +
  ".dsh-acts .dsh-fill{fill:currentColor;stroke:none}" +
  ".dsh-card{position:absolute;left:880px;top:114px;width:310px;padding:24px 26px 26px;border-radius:24px;border:1px solid color-mix(in oklab,var(--color-foreground) 8%,transparent);" +
  "background:color-mix(in oklab,var(--color-background) 82%,transparent);-webkit-backdrop-filter:blur(18px) saturate(140%);backdrop-filter:blur(18px) saturate(140%);" +
  "box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 24px 52px -24px rgba(15,23,42,.24)}" +
  ".dsh-tabs{display:flex;justify-content:space-between;padding:0 12px 0 18px;font-size:13px;margin-bottom:22px}" +
  ".dsh-tab{color:var(--color-muted-foreground);font-weight:500;padding:4px 0}" +
  ".dsh-tab[aria-selected=true]{color:var(--color-foreground);font-weight:600}" +
  ".dsh-bodies{display:grid}" +
  ".dsh-body{grid-area:1/1;visibility:hidden}" +
  ".dsh-rate{position:relative;height:66px;margin:0 0 16px 6px}" +
  ".dsh-badge{position:absolute;left:0;top:0;width:50px;height:66px;border-radius:12px}" +
  ".dsh-badge svg{position:absolute;left:18px;bottom:10px;width:13px;height:13px;fill:var(--color-foreground);opacity:.8}" +
  ".dsh-num{position:absolute;left:11px;top:5px;display:flex;align-items:baseline;gap:3px;font-size:38px;font-weight:700;letter-spacing:-.04em;line-height:1}" +
  ".dsh-of{font-size:15px;font-weight:600;letter-spacing:-.01em;color:var(--color-muted-foreground)}" +
  ".dsh-chef{font-size:21px;font-weight:600;letter-spacing:-.01em;margin:0}" +
  ".dsh-kit{font-size:11.5px;color:var(--color-muted-foreground);margin:4px 0 14px}" +
  ".dsh-desc{font-size:13.5px;line-height:1.45;margin:0;min-height:72px}" +
  ".dsh-ing{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none;min-height:72px;align-content:flex-start}" +
  ".dsh-ing li{font-size:11.5px;padding:5px 11px;border-radius:99px;background:color-mix(in oklab,var(--color-foreground) 7%,transparent)}" +
  ".dsh-react{display:flex;gap:12px;margin-top:22px}" +
  ".dsh-like{display:flex;align-items:center;gap:8px;height:38px;padding:0 16px 0 12px;border-radius:99px;font-size:12px;font-weight:500;" +
  "background:color-mix(in oklab,var(--color-foreground) 6%,transparent);transition:background .25s}" +
  ".dsh-meh{width:38px;height:38px;display:grid;place-items:center;border-radius:99px;background:color-mix(in oklab,var(--color-foreground) 6%,transparent)}" +
  ".dsh-react .dsh-ico{width:16px;height:16px}" +
  ".dsh-react [aria-pressed=true] .dsh-ico{fill:currentColor}" +
  ".dsh-strip{position:absolute;left:112px;top:418px;width:724px;height:148px;display:flex;align-items:center}" +
  ".dsh-arrow{width:40px;height:40px;display:grid;place-items:center;flex:none}" +
  ".dsh-arrow svg{width:13px;height:17px;fill:currentColor}" +
  ".dsh-win{position:relative;width:" +
  ITEM * VISIBLE +
  "px;height:148px;overflow:hidden;flex:none;margin:0 4px;" +
  "-webkit-mask-image:linear-gradient(90deg,#000 90%,transparent);mask-image:linear-gradient(90deg,#000 90%,transparent)}" +
  ".dsh-track{position:absolute;left:0;top:0;display:flex;transition:transform .78s cubic-bezier(.22,1,.36,1)}" +
  ".dsh-th{width:" +
  ITEM +
  "px;height:148px;display:flex;justify-content:center;padding-top:4px}" +
  ".dsh-th .dsh-btn{width:114px;height:140px;border-radius:16px;display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:10px;transition:background .55s cubic-bezier(.22,1,.36,1),box-shadow .55s cubic-bezier(.22,1,.36,1)}" +
  ".dsh-th .dsh-btn[aria-current]{background:color-mix(in oklab,var(--color-background) 68%,transparent);box-shadow:0 12px 26px -16px rgba(0,0,0,.3)}" +
  ".dsh-th img{width:58px;height:58px;max-width:none;object-fit:cover;border-radius:50%;filter:drop-shadow(0 4px 6px rgba(0,0,0,.18));transition:transform .55s cubic-bezier(.22,1,.36,1)}" +
  ".dsh-th .dsh-btn[aria-current] img{transform:scale(1.06)}" +
  ".dsh-th span{font-size:10.5px;line-height:1.22;text-align:center;font-weight:500;color:color-mix(in oklab,var(--color-foreground) 78%,transparent);max-width:102px}" +
  ".dsh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  "@container (max-width:639px){" +
  ".dsh-canvas{position:relative;left:auto;top:auto;width:100%;height:auto;transform:none;display:flex;flex-direction:column;align-items:center;padding:68px 16px 24px}" +
  ".dsh-aura,.dsh-ring,.dsh-accent-line{display:none}" +
  ".dsh-arc{width:200%;height:auto;left:-60%;top:-30px}" +
  ".dsh-top{position:relative;left:auto;top:auto;align-self:flex-end}" +
  ".dsh-pager{left:14px;top:150px}" +
  ".dsh-plates{position:relative;left:auto;top:auto;width:min(52vw,32svh);height:min(52vw,32svh);margin-top:0}" +
  ".dsh-orbit>img{width:100%;height:100%}" +
  ".dsh-head{position:relative;left:auto;top:auto;width:100%;height:132px;margin-top:10px}" +
  ".dsh-hd{text-align:center;transform:scale(.78);transform-origin:50% 0}" +
  ".dsh-acts{position:relative;left:auto;top:auto;margin-top:4px}" +
  ".dsh-card{position:relative;left:auto;top:auto;width:100%;max-width:420px;margin-top:12px}" +
  ".dsh-strip{display:none}" +
  "}" +
  "@media (prefers-reduced-motion:reduce){.dsh-track,.dsh-dot,.dsh-dot i,.dsh-th .dsh-btn,.dsh-th img,.dsh-like{transition:none}}";

const HIDE_1 = "inset(0% 0% 0% 100%)";
const HIDE_2 = "inset(0% 100% 0% 0%)";
const SHOW = "inset(0% 0% 0% 0%)";

const Icon = {
  search: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  ),
  menu: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6.5h16M4 12h16M4 17.5h16" />
    </svg>
  ),
  play: (
    <svg className="dsh-ico dsh-fill" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3.5v17l14-8.5z" />
    </svg>
  ),
  order: (
    <svg className="dsh-ico dsh-fill" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5 3 15h18zM3 18h18v2.5H3z" />
    </svg>
  ),
  up: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10v10H3.5V10zM7 10l4-7c1.6 0 2.6 1.2 2.2 2.8L12.6 9H19a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7" />
    </svg>
  ),
  down: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 14V4h3.5v10zM17 14l-4 7c-1.6 0-2.6-1.2-2.2-2.8l.6-3.2H5a2 2 0 0 1-2-2.3l1.3-7A2 2 0 0 1 6.3 4H17" />
    </svg>
  ),
  bookmark: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5v16l-6-3.8-6 3.8z" />
    </svg>
  ),
  next: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  ),
};

export function DishOrbitCarousel({
  dishes,
  height = "100svh",
  backdrop,
  loop = true,
  fontSrc = null,
  onPlay,
  onOrder,
  onMenu,
  onChange,
  tabLabels = ["Overview", "Ingredients"],
  primaryActionLabel = "Play video",
  secondaryActionLabel = "Order food",
  cardFooterMode = "reactions",
  badgeMode = "rating",
  showTopBar = true,
  ariaLabel = "Dishes",
  className,
}: DishOrbitCarouselProps) {
  const n = dishes.length;
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState("overview");
  const [liked, setLiked] = useState({} as Record<number, boolean>);
  const [disliked, setDisliked] = useState({} as Record<number, boolean>);

  const trackRef = useRef(null as HTMLDivElement | null);
  const rootRef = useRef(null as HTMLDivElement | null);
  const stRef = useRef(null as ScrollTrigger | null);
  const segRef = useRef(0);
  const indexRef = useRef(0);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const orbits = useRef([] as (HTMLDivElement | null)[]);
  const heads = useRef([] as (HTMLDivElement | null)[]);
  const bodies = useRef([] as (HTMLDivElement | null)[]);
  const arcRef = useRef(null as SVGPathElement | null);
  const arc = useRef({ a0: 0, a1: 0 });
  const shown = useRef(-1);
  const dirRef = useRef(1 as 1 | -1);
  const tlRef = useRef(null as gsap.core.Timeline | null);
  const reducedRef = useRef(false);
  const swipe = useRef(null as { x: number; y: number } | null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      el.style.setProperty("--dsh-s", String(Math.min((w - 24) / 1240, (h - 24) / 620, 1.8)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => (reducedRef.current = mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useLayoutEffect(() => {
    const from = shown.current;
    const to = index;
    const parts = (i: number) => {
      const head = heads.current[i];
      return {
        orbit: orbits.current[i],
        head,
        eye: head && head.querySelector(".dsh-eye"),
        t1: head && head.querySelector(".dsh-t1"),
        t2: head && head.querySelector(".dsh-t2"),
        body: bodies.current[i],
      };
    };
    const drawArc = () =>
      arcRef.current?.setAttribute(
        "d",
        arcPath(arc.current.a0, arc.current.a1, ORBIT_X, ORBIT_Y, ORBIT_R, 136)
      );
    const rest = arcRest(to);
    const tint = dishes[to] ? dishes[to].accent : "transparent";
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }
    const b = parts(to);
    if (from === -1 || from === to || reducedRef.current) {
      for (let i = 0; i < n; i++)
        if (i !== to) {
          const p = parts(i);
          gsap.set([p.orbit, p.head, p.body], { autoAlpha: 0 });
        }
      gsap.set([b.orbit, b.head, b.body, b.eye], { autoAlpha: 1, rotation: 0, scale: 1, y: 0 });
      gsap.set(b.t1, { clipPath: SHOW });
      gsap.set(b.t2, { clipPath: SHOW });
      arc.current.a0 = rest[0];
      arc.current.a1 = rest[1];
      drawArc();
      if (arcRef.current) gsap.set(arcRef.current, { fill: tint });
      shown.current = to;
      return;
    }
    for (let i = 0; i < n; i++) {
      if (i !== from && i !== to) {
        const p = parts(i);
        gsap.set([p.orbit, p.head, p.body], { autoAlpha: 0 });
      }
    }
    const a = parts(from);
    const d = dirRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null;
      },
    });
    tlRef.current = tl;
    tl.to(a.orbit, { rotation: SWING * d, scale: 0.94, duration: 0.82, ease: "power2.inOut" }, 0)
      .to(a.orbit, { autoAlpha: 0, duration: 0.36, ease: "power2.in" }, 0.36)
      .set(a.orbit, { rotation: 0, scale: 1 }, 0.82)
      .fromTo(
        b.orbit,
        { autoAlpha: 0, scale: 0.94, rotation: -SWING * d },
        { rotation: 0, scale: 1, duration: 1.15, ease: "expo.out" },
        0.18
      )
      .to(b.orbit, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0.18);
    tl.to(a.t1, { clipPath: HIDE_1, duration: 0.48, ease: "power3.inOut" }, 0)
      .to(a.t2, { clipPath: HIDE_2, duration: 0.48, ease: "power3.inOut" }, 0.05)
      .to(a.eye, { autoAlpha: 0, duration: 0.28, ease: "power2.out" }, 0)
      .set(a.head, { autoAlpha: 0 }, 0.46)
      .set(b.head, { autoAlpha: 1 }, 0.4)
      .fromTo(
        b.eye,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
        0.42
      )
      .fromTo(b.t1, { autoAlpha: 0, x: 18, clipPath: SHOW }, { autoAlpha: 1, x: 0, clipPath: SHOW, duration: 0.48, ease: "expo.out", overwrite: "auto" }, 0.28)
      .fromTo(b.t2, { autoAlpha: 0, x: -18, clipPath: SHOW }, { autoAlpha: 1, x: 0, clipPath: SHOW, duration: 0.52, ease: "expo.out", overwrite: "auto" }, 0.32);
    tl.to(a.body, { autoAlpha: 0, y: -8, duration: 0.36, ease: "power2.inOut" }, 0.02).set(
      b.body,
      { autoAlpha: 1, y: 0 },
      0.28
    );
    if (b.body)
      tl.fromTo(
        b.body.children,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.07, ease: "power3.out" },
        0.28
      );
    tl.to(
      arc.current,
      { a0: ARC_SWEEP[0], a1: ARC_SWEEP[1], duration: 0.68, ease: "power2.inOut", onUpdate: drawArc },
      0
    ).to(
      arc.current,
      { a0: rest[0], a1: rest[1], duration: 1.05, ease: "expo.out", onUpdate: drawArc },
      0.52
    );
    if (arcRef.current)
      tl.to(arcRef.current, { fill: tint, duration: 1.25, ease: "sine.inOut" }, 0.08);
    shown.current = to;
  }, [index, n, dishes]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const select = (next: number, dir: 1 | -1) => {
    if (next === indexRef.current) return;
    dirRef.current = dir;
    indexRef.current = next;
    setIndex(next);
    onChangeRef.current?.(next);
  };

  const steps = scrollSteps(n, loop);
  useEffect(() => {
    const track = trackRef.current;
    if (!track || steps < 1) return;
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      snap: {
        snapTo: 1 / steps,
        duration: { min: 0.25, max: 0.55 },
        delay: 0.05,
        ease: "power3.out",
      },
      onUpdate: (self) => {
        if (loop && self.progress >= 1 && self.direction > 0) {
          segRef.current = 0;
          self.scroll(self.start + 1);
          select(0, 1);
          return;
        }
        const seg = Math.round(self.progress * steps);
        if (seg === segRef.current) return;
        const dir = seg > segRef.current ? 1 : -1;
        segRef.current = seg;
        select(wrapIndex(seg, n), dir);
      },
    });
    let raf = 0;
    const onWheel = (e: WheelEvent) => {
      const y = trigger.scroll();
      if (!loop || e.deltaY >= 0 || y < trigger.start - 1 || y > trigger.start + 1) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        segRef.current = n - 1;
        trigger.scroll(trigger.start + ((trigger.end - trigger.start) * (n - 1)) / steps);
        select(n - 1, -1);
      });
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    stRef.current = trigger;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      trigger.kill();
      stRef.current = null;
    };
  }, [steps, loop, n]);

  const go = (to: number, dir?: 1 | -1) => {
    if (n < 2) return;
    const next = wrapIndex(to, n);
    if (next === index) return;
    const st = stRef.current;
    const y = st ? st.scroll() : 0;
    if (st && y >= st.start - 1 && y <= st.end + 1) {
      const seg = segmentFor(next, segRef.current, n, loop);
      segRef.current = seg;
      st.scroll(st.start + ((st.end - st.start) * seg) / steps);
    }
    select(next, dir ?? stepDirection(index, next, n));
  };
  const step = (d: 1 | -1) => go(index + d, d);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.4)
      step(dx < 0 ? 1 : -1);
  };

  const start = stripStart(index, n, VISIBLE);
  const dish = dishes[index];

  return (
    <div
      ref={trackRef}
      className={"dsh-trk" + (className ? " " + className : "")}
      style={{ height: "calc(" + height + " * " + (1 + steps * SCROLL_PER_DISH) + ")" }}
    >
      <div
        ref={rootRef}
        className="dsh-root"
        style={{
          height,
          fontFamily: fontSrc
            ? FONT + ",ui-sans-serif,system-ui,sans-serif"
            : "'Outfit',ui-sans-serif,system-ui,sans-serif",
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <style>
          {(fontSrc
            ? "@font-face{font-family:" +
              FONT +
              ";src:url(" +
              fontSrc +
              ") format('woff2');font-weight:100 900;font-display:swap}"
            : "") + CSS}
        </style>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {backdrop ? <img className="dsh-bd" src={backdrop} alt="" width={1200} height={900} /> : null}
        {backdrop ? <div className="dsh-dim" /> : null}
        {backdrop ? <div className="dsh-wash" /> : null}

        <div className="dsh-canvas">
          {/* Full-canvas architectural grid & ambient luxury backdrop */}
          <div
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: "-10vh -10vw",
              background: `
                radial-gradient(60% 55% at 22% 32%, color-mix(in oklab, ${dish?.accent ?? "#d97706"} 16%, transparent) 0%, transparent 70%),
                radial-gradient(50% 50% at 82% 72%, color-mix(in oklab, ${dish?.accent ?? "#d97706"} 11%, transparent) 0%, transparent 72%)
              `,
              transition: "background 800ms cubic-bezier(0.22, 1, 0.36, 1)",
              pointerEvents: "none",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              backgroundImage:
                "linear-gradient(to right, rgba(15, 23, 42, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.035) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)",
              pointerEvents: "none",
            }}
          />
          {/* Architectural ambient aura & subtle blueprint rings around property */}
          <div
            className="dsh-aura"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "46px",
              top: "38px",
              width: "380px",
              height: "380px",
              borderRadius: "50%",
              background: `radial-gradient(circle, color-mix(in oklab, ${dish?.accent ?? "#d97706"} 22%, transparent) 0%, transparent 70%)`,
              transition: "background 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              pointerEvents: "none",
            }}
          />
          <div
            className="dsh-ring"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "76px",
              top: "68px",
              width: "320px",
              height: "320px",
              borderRadius: "50%",
              border: `1px solid color-mix(in oklab, ${dish?.accent ?? "#d97706"} 28%, transparent)`,
              transition: "border-color 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              pointerEvents: "none",
            }}
          />
          <div
            className="dsh-accent-line"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "416px",
              top: "286px",
              width: "160px",
              height: "2px",
              borderRadius: "999px",
              background: `linear-gradient(90deg, ${dish?.accent ?? "#d97706"}, transparent)`,
              opacity: 0.7,
              transition: "background 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              pointerEvents: "none",
            }}
          />
          <svg className="dsh-arc" viewBox="0 0 1240 620" aria-hidden="true" style={{ display: "none" }}>
            <path ref={arcRef} />
          </svg>

          {showTopBar ? (
            <div className="dsh-top">
              <button type="button" className="dsh-btn" aria-label="Menu" onClick={() => onMenu?.()}>
                {Icon.menu}
              </button>
            </div>
          ) : null}

          <div className="dsh-pager" role="tablist" aria-label="Choose a dish">
            {dishes.map((d, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                className="dsh-btn dsh-dot"
                aria-selected={i === index}
                aria-current={i === index ? "true" : undefined}
                aria-label={d.title + " " + d.subtitle}
                onClick={() => go(i)}
              >
                <i />
              </button>
            ))}
          </div>

          <div
            className="dsh-plates"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipe.current = null)}
          >
            {dishes.map((d, i) => (
              <div
                key={i}
                ref={(el) => {
                  orbits.current[i] = el;
                }}
                className="dsh-orbit"
                aria-hidden={i !== index}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.image}
                  alt={d.alt ?? d.title + " " + d.subtitle}
                  width={280}
                  height={280}
                  draggable={false}
                />
              </div>
            ))}
          </div>

          <div className="dsh-head" aria-live="polite">
            {dishes.map((d, i) => (
              <div
                key={i}
                ref={(el) => {
                  heads.current[i] = el;
                }}
                className="dsh-hd"
                aria-hidden={i !== index}
              >
                <p className="dsh-eye">{d.eyebrow ?? "#" + (i + 1) + " Most loved dish"}</p>
                <h2 style={{ margin: 0, font: "inherit" }}>
                  <span
                    className="dsh-t1"
                    style={{ fontSize: fitSize(d.title.length, 54, 410, 0.72) + "px" }}
                  >
                    {d.title}
                  </span>
                  <span
                    className="dsh-t2"
                    style={{ fontSize: fitSize(d.subtitle.length, 62, 405, 0.78) + "px" }}
                  >
                    {d.subtitle}
                  </span>
                </h2>
              </div>
            ))}
          </div>

          <div className="dsh-acts">
            <button type="button" className="dsh-btn" onClick={() => dish && onPlay?.(dish, index)}>
              {Icon.play}
              {primaryActionLabel}
            </button>
            <button type="button" className="dsh-btn" onClick={() => dish && onOrder?.(dish, index)}>
              {Icon.order}
              {secondaryActionLabel}
            </button>
          </div>

          <div className="dsh-card">
            <div className="dsh-tabs" role="tablist" aria-label="Details">
              {["overview", "ingredients"].map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  className="dsh-btn dsh-tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                >
                  {t === "overview" ? tabLabels[0] : tabLabels[1]}
                </button>
              ))}
            </div>
            <div className="dsh-bodies">
              {dishes.map((d, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    bodies.current[i] = el;
                  }}
                  className="dsh-body"
                  aria-hidden={i !== index}
                >
                  <div className="dsh-rate">
                    <div className="dsh-badge" style={{ background: d.accent }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {badgeMode === "index" ? (
                          <path d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4z" />
                        ) : (
                          <path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                        )}
                      </svg>
                    </div>
                    <span
                      className="dsh-num"
                      aria-label={
                        badgeMode === "index"
                          ? "Feature " + (i + 1) + " of " + n
                          : "Rated " + d.rating.toFixed(1) + " out of 5"
                      }
                    >
                      {badgeMode === "index" ? (
                        <>
                          {String(i + 1).padStart(2, "0")}
                          <small className="dsh-of">/{String(n).padStart(2, "0")}</small>
                        </>
                      ) : (
                        d.rating.toFixed(1)
                      )}
                    </span>
                  </div>
                  <p className="dsh-chef">{d.chef}</p>
                  <p className="dsh-kit">{d.kitchen ?? "\u00A0"}</p>
                  {tab === "overview" || !d.ingredients?.length ? (
                    <p className="dsh-desc">{d.description}</p>
                  ) : (
                    <ul className="dsh-ing">
                      {d.ingredients.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                  <div className="dsh-react">
                    {cardFooterMode === "feature" ? (
                      <>
                        <button
                          type="button"
                          className="dsh-btn dsh-like"
                          aria-pressed={!!liked[i]}
                          tabIndex={i === index ? 0 : -1}
                          style={
                            liked[i]
                              ? {
                                  background: `color-mix(in oklab, ${d.accent} 34%, transparent)`,
                                }
                              : undefined
                          }
                          onClick={() => {
                            setLiked((s) => ({ ...s, [i]: !s[i] }));
                          }}
                        >
                          {Icon.bookmark}
                          {liked[i] ? "Shortlisted" : "Save property"}
                        </button>
                        <button
                          type="button"
                          className="dsh-btn dsh-meh"
                          aria-label="Next property"
                          tabIndex={i === index ? 0 : -1}
                          onClick={() => step(1)}
                        >
                          {Icon.next}
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="dsh-btn dsh-like"
                          aria-pressed={!!liked[i]}
                          tabIndex={i === index ? 0 : -1}
                          onClick={() => {
                            setLiked((s) => ({ ...s, [i]: !s[i] }));
                            setDisliked((s) => ({ ...s, [i]: false }));
                          }}
                        >
                          {Icon.up}
                          {d.likes + (liked[i] ? 1 : 0)} likes
                        </button>
                        <button
                          type="button"
                          className="dsh-btn dsh-meh"
                          aria-pressed={!!disliked[i]}
                          aria-label="Not for me"
                          tabIndex={i === index ? 0 : -1}
                          onClick={() => {
                            setDisliked((s) => ({ ...s, [i]: !s[i] }));
                            setLiked((s) => ({ ...s, [i]: false }));
                          }}
                        >
                          {Icon.down}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dsh-strip">
            <button
              type="button"
              className="dsh-btn dsh-arrow"
              aria-label="Previous dish"
              onClick={() => step(-1)}
            >
              <svg viewBox="0 0 12 16" aria-hidden="true">
                <path d="M11 0v16L0 8z" />
              </svg>
            </button>
            <div className="dsh-win">
              <div className="dsh-track" style={{ transform: "translateX(" + -start * ITEM + "px)" }}>
                {dishes.map((d, i) => (
                  <div key={i} className="dsh-th">
                    <button
                      type="button"
                      className="dsh-btn"
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => go(i)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={d.image} alt="" width={58} height={58} draggable={false} />
                      <span>{d.label ?? d.title + " " + d.subtitle}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="dsh-btn dsh-arrow"
              aria-label="Next dish"
              onClick={() => step(1)}
            >
              <svg viewBox="0 0 12 16" aria-hidden="true">
                <path d="M1 0v16l11-8z" />
              </svg>
            </button>
          </div>
        </div>
        <p className="dsh-sr" aria-live="polite">
          {dish ? "Dish " + (index + 1) + " of " + n + ": " + dish.title + " " + dish.subtitle : ""}
        </p>
      </div>
    </div>
  );
}

export default DishOrbitCarousel;

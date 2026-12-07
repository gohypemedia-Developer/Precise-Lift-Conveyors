"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND } from "@/lib/brand";

/**
 * Full-screen intro loader.
 *
 * 1. Faint "conveyor track" lines draw in on the cream background.
 * 2. The logo reveals: "PRECISE" wipes in, then "LIFT & CONVEYORS".
 * 3. The logo collapses into a thin slit; a hole is cut through the loader
 *    (CSS clip-path, evenodd) that stretches into a flared bar and then opens
 *    top-to-bottom, revealing the live page underneath.
 */

const BG = "#FAF6F0";
const LINE = "#DCD2C0";
// Never hold the site behind the loader longer than this (ms from mount),
// even if window "load" hasn't fired yet (hero frames stream in progressively).
const MAX_WAIT_MS = 2000;

type Hole = { w: number; h: number; r: number; t: number; cy: number };

const f = (n: number) => n.toFixed(1);

/** Full-viewport rect with a "slit" cut out: a hairline across the screen that
 *  swells into a flat bar of half-width w / half-height h via S-curve necks of length r. */
function holePath(W: number, H: number, { w, h, r, t, cy }: Hole) {
  const cx = W / 2;
  const top = cy - t / 2;
  const bot = cy + t / 2;
  const L = cx - w;
  const R = cx + w;
  const k = r * 0.55;
  return (
    `M0 0H${f(W)}V${f(H)}H0Z` +
    `M0 ${f(top)}H${f(L - r)}` +
    `C${f(L - r + k)} ${f(top)} ${f(L - k)} ${f(cy - h)} ${f(L)} ${f(cy - h)}` +
    `H${f(R)}` +
    `C${f(R + k)} ${f(cy - h)} ${f(R + r - k)} ${f(top)} ${f(R + r)} ${f(top)}` +
    `H${f(W)}V${f(bot)}H${f(R + r)}` +
    `C${f(R + r - k)} ${f(bot)} ${f(R + k)} ${f(cy + h)} ${f(R)} ${f(cy + h)}` +
    `H${f(L)}` +
    `C${f(L - k)} ${f(cy + h)} ${f(L - r + k)} ${f(bot)} ${f(L - r)} ${f(bot)}` +
    `H0Z`
  );
}

// Decorative track lines (viewBox 1440x900, rounded "routing" corners).
const TRACKS = [
  "M-20 300L40 352Q68 372 68 338V128Q68 84 112 84H372Q416 84 416 40V-20",
  "M560 -20V86Q560 130 604 130H1176Q1220 130 1220 174V258Q1220 302 1264 302H1460",
  "M-20 742H112Q156 742 132 778L42 920",
  "M640 920V830Q640 786 684 786H1268Q1306 786 1328 816L1400 920",
  "M1460 560H1380Q1336 560 1336 604V700",
];

export default function SiteLoader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLImageElement>(null);
  const botRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const logo = logoRef.current;
    const topImg = topRef.current;
    const botImg = botRef.current;
    if (!root || !logo || !topImg || !botImg) return;

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);

    let cancelled = false;
    const restoreScroll = () => {
      html.style.overflow = prevOverflow;
    };

    const pageReady = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const capped = Promise.race([
      pageReady,
      new Promise<void>((r) => setTimeout(r, MAX_WAIT_MS)),
    ]);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll<SVGPathElement>("[data-track]");

      if (reduceMotion) {
        gsap.set([logo, lines], { opacity: 1, scale: 1, strokeDashoffset: 0 });
        gsap.set([topImg, botImg], { clipPath: "inset(0% 0% 0% 0%)" });
        capped.then(() => {
          if (cancelled) return;
          gsap.to(root, {
            opacity: 0,
            duration: 0.4,
            onComplete: () => {
              restoreScroll();
              setDone(true);
            },
          });
        });
        return;
      }

      // ── Intro: track lines draw + logo wipes in ────────────────────────────
      const intro = gsap.timeline();
      intro
        .to(lines, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.08 }, 0)
        .to(logo, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, 0.05)
        .to(topImg, { clipPath: "inset(0% 0% 51% 0%)", duration: 0.45, ease: "power2.inOut" }, 0.45)
        .to(botImg, { clipPath: "inset(49% 0% 0% 0%)", duration: 0.55, ease: "power2.inOut" }, 0.7)
        .to({}, { duration: 0.3 }); // brief hold on the full logo

      // ── Reveal: logo → slit → flared bar → full open ───────────────────────
      const reveal = () => {
        const W = window.innerWidth;
        const H = window.innerHeight;
        const r = Math.max(36, Math.min(90, W * 0.07));
        const hole: Hole = {
          w: logo.getBoundingClientRect().width * 0.42,
          h: 0,
          r: r * 1.4,
          t: 0,
          cy: H / 2,
        };
        const apply = () => {
          root.style.clipPath = `path(evenodd, '${holePath(W, H, hole)}')`;
        };

        root.style.pointerEvents = "none";

        gsap
          .timeline({
            onComplete: () => {
              restoreScroll();
              setDone(true);
            },
          })
          // logo squashes into a sliver
          .to(logo, { scaleY: 0.03, scaleX: 1.08, duration: 0.3, ease: "power3.in" }, 0)
          .set(logo, { opacity: 0 }, 0.3)
          // slit opens where the logo was, hairline shoots to the edges
          .to(hole, { h: 3, t: 1.5, duration: 0.12, ease: "none", onUpdate: apply }, 0.22)
          // slit stretches into a flared bar
          .to(
            hole,
            { w: W / 2 - r * 0.5, h: H * 0.06, r, duration: 0.55, ease: "power3.inOut", onUpdate: apply },
            0.32
          )
          // bar opens top-to-bottom past the viewport
          .to(
            hole,
            { h: H * 0.8, r: r * 1.8, cy: H * 0.53, duration: 0.6, ease: "power2.in", onUpdate: apply },
            0.82
          );
      };

      Promise.all([intro.then(), capped]).then(() => {
        if (!cancelled) reveal();
      });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
      root.style.clipPath = "";
      root.style.pointerEvents = "";
      restoreScroll();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading"
      data-lenis-prevent
      className="fixed inset-0 z-9999 flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: BG,
        // Failsafe: if JS never runs, get out of the way after a few seconds.
        animation: "site-loader-failsafe 0.4s ease 7s forwards",
      }}
    >
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {TRACKS.map((d) => (
          <path
            key={d}
            data-track
            d={d}
            pathLength={1}
            stroke={LINE}
            strokeWidth={1.25}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            strokeDasharray={1}
            strokeDashoffset={1}
          />
        ))}
      </svg>

      <div
        ref={logoRef}
        className="relative"
        style={{
          width: "clamp(220px, 46vw, 440px)",
          aspectRatio: `${BRAND.logo.width} / ${BRAND.logo.height}`,
          opacity: 0,
          transform: "scale(0.92)",
        }}
      >
        {/* Same image twice: top line ("PRECISE") and bottom line clip in separately */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={topRef}
          src={BRAND.logo.src}
          alt={BRAND.name}
          className="absolute inset-0 h-full w-full select-none"
          draggable={false}
          style={{ clipPath: "inset(0% 87% 51% 0%)" }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={botRef}
          src={BRAND.logo.src}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full select-none"
          draggable={false}
          style={{ clipPath: "inset(49% 100% 0% 0%)" }}
        />
      </div>
    </div>
  );
}

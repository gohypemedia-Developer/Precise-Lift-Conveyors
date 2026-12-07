"use client";

import React, { useRef, useEffect, useState } from "react";
import { IconicButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import UnderlineToBackground from "@/components/fancy/text/underline-to-background";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOTAL_CHOREOGRAPHY_FRAMES = 734;
// Number of process steps in `content` below; each step owns an equal slice of the frames.
const STEP_COUNT = 4;
// 1280px copies of /scroll-frames/frames (≈3x smaller); the card never renders wider than ~900 CSS px.
const CHOREOGRAPHY_FRAME_PATH = (index: number) =>
  `/scroll-frames/frames-1280/frame_${String(index).padStart(4, "0")}.webp`;

// Module-level frame cache so remounts (e.g. desktop <-> mobile layout) reuse loaded frames.
const frameImages: (HTMLImageElement | undefined)[] = new Array(TOTAL_CHOREOGRAPHY_FRAMES);
const frameReady: boolean[] = new Array(TOTAL_CHOREOGRAPHY_FRAMES).fill(false);
let preloadStarted = false;

/**
 * Loads frames coarse-to-fine (every 64th, then every 32nd, … then all) with limited
 * concurrency, so any scroll position quickly has a nearby frame to show.
 */
function preloadChoreographyFrames() {
  if (preloadStarted) return;
  preloadStarted = true;

  const order: number[] = [];
  const queued = new Set<number>();
  for (let stride = 64; stride >= 1; stride = Math.floor(stride / 2)) {
    for (let i = 0; i < TOTAL_CHOREOGRAPHY_FRAMES; i += stride) {
      if (!queued.has(i)) {
        queued.add(i);
        order.push(i);
      }
    }
  }

  let cursor = 0;
  const loadNext = () => {
    if (cursor >= order.length) return;
    const idx = order[cursor++];
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      frameReady[idx] = true;
      loadNext();
    };
    img.onerror = () => loadNext();
    img.src = CHOREOGRAPHY_FRAME_PATH(idx + 1);
    frameImages[idx] = img;
  };
  for (let k = 0; k < 6; k++) loadNext();
}

/** Closest frame to `idx` that has finished loading, or -1 if none yet. */
function nearestReadyFrame(idx: number) {
  if (frameReady[idx]) return idx;
  for (let d = 1; d < TOTAL_CHOREOGRAPHY_FRAMES; d++) {
    if (idx - d >= 0 && frameReady[idx - d]) return idx - d;
    if (idx + d < TOTAL_CHOREOGRAPHY_FRAMES && frameReady[idx + d]) return idx + d;
  }
  return -1;
}

const extractedPath = 'M -0.5,-0.5 L 1346.5,-0.5 L 1346.5,2244.5 L 768.11,2244.01 L 700.81,2244 L 229.71,2244 L 162.41,2244 L -0.5,2244.5 L 0,1252.77 A 37.64,37.64 0 0 1 3.26,1237.46 L 26.74,1184.78 A 37.6,37.6 0 0 0 30,1169.47 L 30,355.17 A 37.6,37.6 0 0 0 26.74,339.86 L 3.26,287.18 A 37.76,37.76 0 0 1 -0.01,271.87 L -0.5,-0.5';

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

const maskStates = [
  { depth: 35, topOuter: 271, topInner: 355, bottomInner: 1169, bottomOuter: 1252, arcX: 3.5, arcY: 15 },
  { depth: 35, topOuter: 600, topInner: 684, bottomInner: 1498, bottomOuter: 1581, arcX: 3.5, arcY: 15 },
  { depth: 35, topOuter: 950, topInner: 1034, bottomInner: 1848, bottomOuter: 1931, arcX: 3.5, arcY: 15 },
  { depth: 35, topOuter: 1250, topInner: 1334, bottomInner: 2148, bottomOuter: 2231, arcX: 3.5, arcY: 15 }
];

function getMaskPath(progress: number) {
  if (progress <= 0) return extractedPath;
  const scaled = clamp(progress, 0, 1) * (maskStates.length - 1);
  const index = Math.min(maskStates.length - 2, Math.floor(scaled));
  const t = ease(scaled - index);
  const a = maskStates[index];
  const b = maskStates[index + 1];

  const s = {
    depth: lerp(a.depth, b.depth, t),
    topOuter: lerp(a.topOuter, b.topOuter, t),
    topInner: lerp(a.topInner, b.topInner, t),
    bottomInner: lerp(a.bottomInner, b.bottomInner, t),
    bottomOuter: lerp(a.bottomOuter, b.bottomOuter, t),
    arcX: lerp(a.arcX, b.arcX, t),
    arcY: lerp(a.arcY, b.arcY, t),
  };

  const W = 1346;
  const H = 2244;
  const topArcEndY = s.topOuter + s.arcY;
  const topLineEndY = s.topInner - s.arcY;
  const bottomLineStartY = s.bottomInner + s.arcY;
  const bottomArcStartY = s.bottomOuter - s.arcY;
  const innerArcX = s.depth - s.arcX;
  const radius = Math.max(1, s.arcY * 2.458);

  return [
    'M -0.5,-0.5',
    `L ${W + 0.5},-0.5`,
    `L ${W + 0.5},${H + 0.5}`,
    `L 768.11,${H + 0.01}`,
    `L 700.81,${H}`,
    `L 229.71,${H}`,
    `L 162.41,${H}`,
    `L -0.5,${H + 0.5}`,
    `L 0,${s.bottomOuter.toFixed(2)}`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 1 ${s.arcX.toFixed(2)},${bottomArcStartY.toFixed(2)}`,
    `L ${innerArcX.toFixed(2)},${bottomLineStartY.toFixed(2)}`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 0 ${s.depth.toFixed(2)},${s.bottomInner.toFixed(2)}`,
    `L ${s.depth.toFixed(2)},${s.topInner.toFixed(2)}`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 0 ${innerArcX.toFixed(2)},${topLineEndY.toFixed(2)}`,
    `L ${s.arcX.toFixed(2)},${topArcEndY.toFixed(2)}`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 1 -0.01,${s.topOuter.toFixed(2)}`,
    'L -0.5,-0.5'
  ].join(' ');
}

function getBottomMaskPath(progress: number) {
  if (progress <= 0) progress = 0;
  const scaled = clamp(progress, 0, 1) * (maskStates.length - 1);
  const index = Math.min(maskStates.length - 2, Math.floor(scaled));
  const t = ease(scaled - index);
  const a = maskStates[index];
  const b = maskStates[index + 1];

  const s = {
    depth: lerp(a.depth, b.depth, t),
    topOuter: lerp(a.topOuter, b.topOuter, t),
    topInner: lerp(a.topInner, b.topInner, t),
    bottomInner: lerp(a.bottomInner, b.bottomInner, t),
    bottomOuter: lerp(a.bottomOuter, b.bottomOuter, t),
    arcX: lerp(a.arcX, b.arcX, t),
    arcY: lerp(a.arcY, b.arcY, t),
  };

  const W = 1346;
  const H = 2244;
  
  const scale = W / H;
  
  const leftOuter = s.topOuter * scale;
  const leftInner = s.topInner * scale;
  const rightInner = s.bottomInner * scale;
  const rightOuter = s.bottomOuter * scale;
  
  // Scale up the depth and curve parameters by 3.5x to make the wave prominent on mobile's stacked ratio
  const multiplier = 3.5;
  const arcX = s.arcX * scale * multiplier;
  const arcY = s.arcY * 2.458 * multiplier;
  
  const cutY = H - (s.depth * multiplier);
  const radius = Math.max(1, arcY);

  return [
    'M -0.5,-0.5',
    `L ${W + 0.5},-0.5`,
    `L ${W + 0.5},2244.5`,
    `L ${rightOuter.toFixed(2)},2244`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 1 ${(rightOuter - arcX).toFixed(2)}, ${(H - arcY).toFixed(2)}`,
    `L ${(rightInner + arcX).toFixed(2)}, ${(cutY + arcY).toFixed(2)}`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 0 ${rightInner.toFixed(2)},${cutY.toFixed(2)}`,
    `L ${leftInner.toFixed(2)},${cutY.toFixed(2)}`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 0 ${(leftInner - arcX).toFixed(2)},${(cutY + arcY).toFixed(2)}`,
    `L ${(leftOuter + arcX).toFixed(2)}, ${(H - arcY).toFixed(2)}`,
    `A ${radius.toFixed(2)},${radius.toFixed(2)} 0 0 1 ${leftOuter.toFixed(2)},2244`,
    `L -0.5,2244.5`,
    `L -0.5,-0.5`
  ].join(' ');
}

function SingleChoreographyCanvas({ progress }: { progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const isMobileRef = useRef(false);
  const progressRef = useRef(progress);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      isMobileRef.current = mobile;
      setIsMobile(mobile);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const pathD = isMobile ? getBottomMaskPath(progress) : getMaskPath(progress);

  // Frame loop: follows scroll while scrolling, gently auto-plays within the current step at rest.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const lastFrame = TOTAL_CHOREOGRAPHY_FRAMES - 1;
    const segmentLength = TOTAL_CHOREOGRAPHY_FRAMES / STEP_COUNT;
    const AUTO_SPEED = 0.35; // frames per animation tick while idle
    const EDGE_EASE = 18; // frames over which auto-play slows before reversing
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId: number | null = null;
    let drawnFrame = -1;
    let current = progressRef.current * lastFrame; // fractional frame on screen
    let anchor = current; // frame we're easing towards
    let lastScrollTarget = current;
    let direction = 1;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        drawnFrame = -1; // resizing clears the canvas, force a redraw
      }
    };

    const draw = (frame: number) => {
      const idx = nearestReadyFrame(Math.round(frame));
      if (idx === -1 || idx === drawnFrame) return; // nothing new to paint
      const img = frameImages[idx]!;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight); // object-cover
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      drawnFrame = idx;
    };

    const tick = () => {
      const scrollTarget = progressRef.current * lastFrame;
      const scrollDelta = scrollTarget - lastScrollTarget;
      lastScrollTarget = scrollTarget;

      if (Math.abs(scrollDelta) > 0.01) {
        // Scrolling: follow the scroll position and remember its direction for auto-play.
        anchor = scrollTarget;
        direction = scrollDelta > 0 ? 1 : -1;
      } else if (!reduceMotion && Math.abs(anchor - current) < 1) {
        // At rest and caught up: drift through the current step, easing and reversing at its ends.
        const step = Math.min(STEP_COUNT - 1, Math.floor(scrollTarget / segmentLength));
        const start = step * segmentLength;
        const end = Math.min(lastFrame, (step + 1) * segmentLength - 1);
        const distToEdge = direction > 0 ? end - anchor : anchor - start;
        const speed = AUTO_SPEED * Math.min(1, Math.max(0.15, distToEdge / EDGE_EASE));
        anchor += direction * speed;
        if (anchor >= end) {
          anchor = end;
          direction = -1;
        } else if (anchor <= start) {
          anchor = start;
          direction = 1;
        }
      }

      const lerp = isMobileRef.current ? 0.08 : 0.15;
      const diff = anchor - current;
      current = Math.abs(diff) < 0.01 ? anchor : current + diff * lerp;

      draw(current);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    // Only download frames and run the loop while the section is near the viewport.
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          preloadChoreographyFrames();
          start();
        } else {
          stop();
        }
      },
      { rootMargin: "800px 0px" }
    );
    visibilityObserver.observe(canvas);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div className="w-full h-full relative filter drop-shadow-2xl">
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="terminalMorphClip" clipPathUnits="objectBoundingBox">
            <path d={pathD} transform="scale(0.00074239, 0.00044543)" />
          </clipPath>
        </defs>
      </svg>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Puddle flange manufacturing process"
        className="w-full h-full block"
        style={{ clipPath: "url(#terminalMorphClip)" }}
      />
    </div>
  );
}

const content = [
  {
    title: "Raw Material & Laser Cutting",
    description:
      "Premium MS and stainless steel plates and pipes are selected for every order, then laser cut to your pipe sizes and drawings for accurate dimensions and a perfect fit.",
  },
  {
    title: "Fabrication & Precision Welding",
    description:
      "Advanced CNC and fabrication machinery with a skilled engineering team delivers high-grade thickness, precision welding, and a smooth, consistent finish.",
  },
  {
    title: "Hot Dip Galvanizing & Inspection",
    description:
      "Premium hot dip galvanization for long-lasting corrosion protection, followed by strict quality inspection at every stage before any flange leaves the factory.",
  },
  {
    title: "Packaging & PAN India Delivery",
    description:
      "Securely packed and dispatched from Greater Noida across India — standard one-week delivery, urgent orders in 5 days.",
  },
];

export default function MasterBrand() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full bg-[#FAF6F0] text-[#1C1B1F] py-20 md:py-32 select-none border-t border-[#E5E1D3]"
    >
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-12 text-left mb-12 sm:mb-16 lg:mb-24"
        >
          <div className="flex flex-col items-start">
            <Badge
              variant="outline"
              className="w-fit h-auto mb-4 border-[#1C1B1F]/15 text-[#1C1B1F]/70 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full bg-transparent"
            >
              Our Manufacturing Process
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight max-w-[750px] text-[#1C1B1F] leading-tight">
              From Raw Material to <UnderlineToBackground>Reliable</UnderlineToBackground> Puddle Flange
            </h2>
            <p className="text-[#1C1B1F]/80 text-sm sm:text-base md:text-lg italic mt-3 max-w-[600px]">
              Raw material · Laser cutting · Fabrication · Welding · HDG · Inspection · Packaging · Delivery
            </p>
          </div>

          <p className="text-[#1C1B1F]/70 max-w-[500px] text-sm sm:text-base leading-relaxed text-left lg:text-left lg:pt-2 font-light">
            We combine over 25 years of fabrication expertise with modern manufacturing processes. Every puddle flange is made from premium-grade material, carefully inspected, and delivered on time — whether you need standard sizes or custom-engineered solutions.
          </p>
        </motion.div>

        {/* Sticky Scroll Component */}
        <div className="w-full">
          <StickyScroll
            content={content}
            renderCard={(scrollProgress) => <SingleChoreographyCanvas progress={scrollProgress} />}
          />
        </div>

        {/* Call to Action Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
          className="mt-10 sm:mt-12 lg:mt-16 flex justify-center w-full relative z-30"
        >
          <IconicButton
            href="#contact"
            className="w-fit sm:w-auto bg-[#FFA41B] text-[#1C1B1F] hover:bg-[#F08C00]"
            iconWrapperClassName="bg-[#1C1B1F] text-[#FFA41B] group-hover:bg-[#1C1B1F]"
          >
            GET A QUOTE IN 30 MINUTES
          </IconicButton>
        </motion.div>
      </div>
    </section>
  );
}

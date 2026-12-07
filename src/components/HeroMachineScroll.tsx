"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOTAL_FRAMES = 240;
// Re-compressed copies of /public/hero frames (same 1280x720, ~19 MB instead of 43 MB).
const FRAME_PATH = (index: number) =>
  `/hero-frames/frame_${String(index).padStart(5, "0")}.webp`;

// Share of each phrase's scroll window spent typing it out; the rest it stays fully readable.
const REVEAL_SHARE = 0.6;
const FADE_BUFFER = 0.04;

const PHRASES = [
  {
    id: 1,
    text: "Hot dip galvanized & stainless steel puddle flange manufacturer in India",
    startPct: 0.02,
    endPct: 0.31,
  },
  {
    id: 2,
    text: "HDG, SS304 & SS316 puddle flanges and vent pipes for water tanks, STPs, WTPs & fire tanks",
    startPct: 0.35,
    endPct: 0.64,
  },
  {
    id: 3,
    text: "25+ years of precision fabrication. All-India shipping, urgent delivery in 5 days",
    startPct: 0.68,
    endPct: 1, // last phrase never fades out — it stays until the hero scrolls away
  },
];

export default function HeroMachineScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameObj = useRef({ frame: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    const ready: boolean[] = new Array(TOTAL_FRAMES).fill(false);
    let drawnIndex = -1;
    let disposed = false;

    // Closest frame to `index` that has finished loading (or -1 if none yet).
    const nearestReady = (index: number) => {
      if (ready[index]) return index;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (index - d >= 0 && ready[index - d]) return index - d;
        if (index + d < TOTAL_FRAMES && ready[index + d]) return index + d;
      }
      return -1;
    };

    // Full screen object-cover Canvas drawing function
    const drawFrame = (requested: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        force = true; // resizing wipes the canvas
      }

      const index = nearestReady(requested);
      if (index === -1 || (index === drawnIndex && !force)) return;
      const img = imagesRef.current[index];
      drawnIndex = index;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const imgAspect = img.width / img.height;
      const canvasAspect = rect.width / rect.height;

      let renderWidth = rect.width;
      let renderHeight = rect.height;
      let offsetX = 0;
      let offsetY = 0;

      // Full Cover math: Fill full canvas screen edge-to-edge
      if (canvasAspect > imgAspect) {
        renderWidth = rect.width;
        renderHeight = rect.width / imgAspect;
        offsetY = (rect.height - renderHeight) / 2;
      } else {
        renderHeight = rect.height;
        renderWidth = rect.height * imgAspect;
        offsetX = (rect.width - renderWidth) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
      ctx.restore();
    };

    // Load frames coarse-to-fine (first frame, every 32nd, every 16th, … every frame) with
    // limited concurrency so any scroll position quickly has a nearby frame to show.
    imagesRef.current = loadedImages;
    const order: number[] = [];
    const queued = new Set<number>();
    for (let stride = 32; stride >= 1; stride = Math.floor(stride / 2)) {
      for (let i = 0; i < TOTAL_FRAMES; i += stride) {
        if (!queued.has(i)) {
          queued.add(i);
          order.push(i);
        }
      }
    }
    let cursor = 0;
    const loadNext = () => {
      if (disposed || cursor >= order.length) return;
      const idx = order[cursor++];
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        ready[idx] = true;
        drawFrame(currentFrameObj.current.frame); // upgrade to a closer frame if one arrived
        loadNext();
      };
      img.onerror = () => loadNext();
      img.src = FRAME_PATH(idx + 1);
      loadedImages[idx] = img;
    };
    for (let k = 0; k < 6; k++) loadNext();

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Pin hero section and scrub frame sequence + 3 centered phrases until end
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const progress = self.progress;

            // Fade the scroll cue out over the first ~7% of the hero
            const cue = section.querySelector<HTMLElement>(".scroll-cue");
            if (cue) cue.style.opacity = String(Math.max(0, 1 - progress * 15));

            // Update 3D Frame Index
            const frameIndex = Math.min(
              TOTAL_FRAMES - 1,
              Math.floor(progress * (TOTAL_FRAMES - 1))
            );
            currentFrameObj.current.frame = frameIndex;
            drawFrame(frameIndex);

            // Update 3 Centered Text Phrases & Character Fills
            PHRASES.forEach((phrase, pIdx) => {
              const phraseElem = section.querySelector(`.phrase-container-${pIdx}`);
              if (!phraseElem) return;

              // Determine phrase opacity (the last phrase holds at full opacity to the end)
              const isLast = pIdx === PHRASES.length - 1;
              let phraseOpacity = 0;

              if (progress >= phrase.startPct && progress <= phrase.endPct) {
                if (progress < phrase.startPct + FADE_BUFFER) {
                  phraseOpacity = (progress - phrase.startPct) / FADE_BUFFER;
                } else if (!isLast && progress > phrase.endPct - FADE_BUFFER) {
                  phraseOpacity = (phrase.endPct - progress) / FADE_BUFFER;
                } else {
                  phraseOpacity = 1;
                }
              }

              (phraseElem as HTMLElement).style.opacity = String(phraseOpacity);
              (phraseElem as HTMLElement).style.pointerEvents =
                phraseOpacity > 0.5 ? "auto" : "none";

              // Update Character Fill inside phrase
              if (phraseOpacity > 0) {
                const charSpans = phraseElem.querySelectorAll(".char-span");
                // Typing completes after REVEAL_SHARE of the window, leaving time to read it
                const revealSpan = (phrase.endPct - phrase.startPct) * REVEAL_SHARE;
                const phraseProg = Math.max(
                  0,
                  Math.min(1, (progress - phrase.startPct) / revealSpan)
                );
                // At 100% every character is filled (activeCharIdx past the end = no cursor)
                const activeCharIdx = Math.floor(phraseProg * charSpans.length);

                charSpans.forEach((span, cIdx) => {
                  const el = span as HTMLElement;
                  if (cIdx < activeCharIdx) {
                    el.style.color = "#ffffff";
                    el.style.opacity = "1";
                    el.style.textShadow = "none";
                  } else if (cIdx === activeCharIdx) {
                    el.style.color = "#FFA41B"; // Primary Orange (#FFA41B)
                    el.style.opacity = "1";
                    el.style.textShadow = "0 0 24px rgba(255, 164, 27, 0.9)";
                  } else {
                    // Hide upcoming unread characters completely until scroll reaches them
                    el.style.color = "transparent";
                    el.style.opacity = "0";
                    el.style.textShadow = "none";
                  }
                });
              }
            });
          },
        },
      });

      // Cursor follower quickSetter positioning
      const follower = followerRef.current;
      if (follower) {
        gsap.set(follower, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });

        const xSetter = gsap.quickSetter(follower, "x", "px");
        const ySetter = gsap.quickSetter(follower, "y", "px");

        const onMouseMove = (e: MouseEvent) => {
          xSetter(e.clientX);
          ySetter(e.clientY);
        };

        const onMouseEnter = () => {
          gsap.to(follower, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
        };

        const onMouseLeave = () => {
          gsap.to(follower, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.out" });
        };

        section.addEventListener("mousemove", onMouseMove);
        section.addEventListener("mouseenter", onMouseEnter);
        section.addEventListener("mouseleave", onMouseLeave);

        // Fade out cursor follower when scrolling down hero
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=15%",
          scrub: true,
          onUpdate: (self) => {
            gsap.set(follower, { opacity: Math.max(0, 1 - self.progress * 4) });
          }
        });
      }
    }, section);

    const handleResize = () => {
      drawFrame(currentFrameObj.current.frame);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true; // stop queuing further frame downloads
      ctx.revert();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const followerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen h-[100dvh] w-full bg-zinc-950 overflow-hidden flex items-center justify-center select-none lg:cursor-none"
    >
      {/* Self-contained CSS styles for the metallic shiny text effect */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shineSweep {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .shiny-text-effect {
          background: linear-gradient(110deg, rgba(255,255,255,0.45) 35%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.45) 65%);
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: shineSweep 2.5s linear infinite;
        }
        @keyframes scrollCueLine {
          0%   { transform: scaleY(0); transform-origin: top; }
          45%  { transform: scaleY(1); transform-origin: top; }
          55%  { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        .scroll-cue-line {
          animation: scrollCueLine 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .scroll-cue-line { animation: none; transform: scaleY(1); }
        }
      `}} />

      {/* Custom Mouse Follower Container */}
      <div
        ref={followerRef}
        className="hidden lg:block fixed top-0 left-0 pointer-events-none z-50"
        style={{ willChange: "transform" }}
      >
        <span className="shiny-text-effect font-sans text-[14px] tracking-[0.32em] font-black uppercase whitespace-nowrap drop-shadow-xl">
          Scroll to Explore
        </span>
      </div>

      {/* 3D Frame Sequence Full Screen Canvas - 100% Clear with NO Overlay Shadow */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <canvas
          ref={canvasRef}
          className="w-full h-full pointer-events-none"
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 w-full h-full flex flex-col justify-between pt-28 pb-10 pointer-events-none">
        {/* Spacer */}
        <div />

        {/* Lower Positioned Display Text Container */}
        <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center mb-6 sm:mb-10 md:mb-12 py-4 sm:py-6 text-center min-h-[140px] sm:min-h-[180px] md:min-h-[220px]">
          {PHRASES.map((phrase, pIdx) => (
            <div
              key={phrase.id}
              className={`phrase-container-${pIdx} absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 pointer-events-none`}
            >
              {/* Font scales with viewport width AND height so long phrases still fit on short screens */}
              <h1 className="text-[clamp(1.5rem,min(4.2vw,6.5vh),4.5rem)] font-medium sm:font-semibold tracking-tight leading-[1.15] text-center max-w-6xl mx-auto drop-shadow-md">
                {phrase.text.split("").map((char, cIdx) => (
                  <span
                    key={cIdx}
                    className="char-span transition-all duration-100"
                    style={{ color: "transparent", opacity: 0 }}
                  >
                    {char}
                  </span>
                ))}
              </h1>
            </div>
          ))}
        </div>

        {/* Scroll cue for touch/tablet: label + line that draws in from the top and exits at the bottom.
            Fades out as soon as the user starts scrolling (see onUpdate). Desktop uses the cursor follower. */}
        <div className="scroll-cue w-full flex flex-col items-center gap-3 pointer-events-none lg:hidden" aria-hidden="true">
          <span className="text-[10px] font-mono font-bold tracking-[0.3em] text-white/90 uppercase drop-shadow-md">
            Scroll to explore
          </span>
          <span className="relative block h-14 w-0.5 overflow-hidden rounded-full bg-white/25">
            <span className="scroll-cue-line absolute inset-0 rounded-full bg-[#FFA41B]" />
          </span>
        </div>
      </div>
    </section>
  );
}

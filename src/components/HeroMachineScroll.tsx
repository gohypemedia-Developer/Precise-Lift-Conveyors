"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOTAL_FRAMES = 734;
const FRAME_PATH = (index: number) =>
  `/scroll-frames/frames/frame_${String(index).padStart(4, "0")}.webp`;

// Total pinned scroll distance for the whole sequence (350vh)
const SCROLL_DISTANCE = "+=350%";

// Max parallel image requests while preloading
const LOAD_CONCURRENCY = 8;

// Coarse-to-fine load order: every 32nd frame first, then 16th, 8th ... 1st.
// The whole sequence becomes scrubbable quickly, then fills in detail.
const buildLoadOrder = (total: number) => {
  const order: number[] = [];
  const seen = new Uint8Array(total);
  for (let stride = 32; stride >= 1; stride = stride / 2) {
    for (let i = 0; i < total; i += stride) {
      if (!seen[i]) {
        seen[i] = 1;
        order.push(i);
      }
    }
  }
  return order;
};

const PHRASES = [
  {
    id: 1,
    text: "Pioneering the future of heavy industrial manufacturing & precision engineering",
    startPct: 0.02,
    endPct: 0.3,
  },
  {
    id: 2,
    text: "High-torque automated systems, robotic machining & power solutions",
    startPct: 0.35,
    endPct: 0.63,
  },
  {
    id: 3,
    text: "Real-time telemetry, zero-tolerance precision & zero-downtime reliability",
    startPct: 0.68,
    endPct: 0.95,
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
    const loaded = new Uint8Array(TOTAL_FRAMES);
    let drawnIndex = -1;
    let cancelled = false;

    // Closest frame to `index` that has finished loading
    const nearestLoaded = (index: number) => {
      if (loaded[index]) return index;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (index - d >= 0 && loaded[index - d]) return index - d;
        if (index + d < TOTAL_FRAMES && loaded[index + d]) return index + d;
      }
      return -1;
    };

    // Full screen object-cover Canvas drawing function
    const drawFrame = (target: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const index = nearestLoaded(target);
      if (index < 0) return;
      const img = imagesRef.current[index];
      if (!img) return;
      drawnIndex = index;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
      }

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

    // Preload frames coarse-to-fine with a small concurrency pool
    imagesRef.current = loadedImages;
    const loadOrder = buildLoadOrder(TOTAL_FRAMES);
    let cursor = 0;

    const loadNext = () => {
      if (cancelled || cursor >= loadOrder.length) return;
      const index = loadOrder[cursor++];
      const img = new Image();
      img.decoding = "async";
      const done = (ok: boolean) => {
        if (cancelled) return;
        if (ok) {
          loaded[index] = 1;
          // Redraw if this frame is a better match for the current scroll position
          const target = currentFrameObj.current.frame;
          if (
            drawnIndex < 0 ||
            Math.abs(index - target) < Math.abs(drawnIndex - target)
          ) {
            drawFrame(target);
          }
        }
        loadNext();
      };
      img.onload = () => done(true);
      img.onerror = () => done(false);
      img.src = FRAME_PATH(index + 1);
      loadedImages[index] = img;
    };

    for (let i = 0; i < LOAD_CONCURRENCY; i++) loadNext();

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Pin hero section and scrub frame sequence + 3 centered phrases until end
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: SCROLL_DISTANCE,
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const progress = self.progress;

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

              // Determine phrase opacity
              let phraseOpacity = 0;
              const fadeBuffer = 0.04;

              if (progress >= phrase.startPct && progress <= phrase.endPct) {
                if (progress < phrase.startPct + fadeBuffer) {
                  phraseOpacity = (progress - phrase.startPct) / fadeBuffer;
                } else if (progress > phrase.endPct - fadeBuffer) {
                  phraseOpacity = (phrase.endPct - progress) / fadeBuffer;
                } else {
                  phraseOpacity = 1;
                }
              } else {
                phraseOpacity = 0;
              }

              (phraseElem as HTMLElement).style.opacity = String(phraseOpacity);
              (phraseElem as HTMLElement).style.pointerEvents =
                phraseOpacity > 0.5 ? "auto" : "none";

              // Update Character Fill inside phrase
              if (phraseOpacity > 0) {
                const charSpans = phraseElem.querySelectorAll(".char-span");
                const phraseProg = Math.max(
                  0,
                  Math.min(
                    1,
                    (progress - phrase.startPct) / (phrase.endPct - phrase.startPct)
                  )
                );
                const activeCharIdx = Math.floor(phraseProg * charSpans.length);

                charSpans.forEach((span, cIdx) => {
                  const el = span as HTMLElement;
                  if (cIdx < activeCharIdx) {
                    el.style.color = "#ffffff";
                    el.style.opacity = "1";
                    el.style.textShadow = "none";
                  } else if (cIdx === activeCharIdx) {
                    el.style.color = "#D9692A"; // Primary Orange (#D9692A)
                    el.style.opacity = "1";
                    el.style.textShadow = "0 0 24px rgba(217, 105, 42, 0.9)";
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
      cancelled = true;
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
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-medium sm:font-semibold tracking-tight leading-[1.15] text-center max-w-6xl mx-auto drop-shadow-md">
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

        {/* Bottom Bar: SCROLL TO EXPLORE Fallback Indicator for Mobile/Scroll */}
        <div className="w-full flex items-center justify-end text-xs font-mono font-bold tracking-widest text-white/90 uppercase pointer-events-auto drop-shadow-sm lg:hidden">
          <div className="flex items-center gap-2 text-white/90">
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

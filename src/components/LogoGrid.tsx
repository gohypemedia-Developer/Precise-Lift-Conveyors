"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// `width` = % of the cell width, chosen so every logo has a similar visual weight:
// wide logos get more width, square ones more height, thin line-art slightly more
// area and solid boxed logos slightly less. Faint inks were also darkened in the
// image files themselves so they read as clearly as the others.
const partners = [
  { name: "Larsen & Toubro", logo: "/brand/clients/larsen-toubro.webp", width: 61 },
  { name: "Shapoorji Pallonji", logo: "/brand/clients/shapoorji-pallonji.webp", width: 45 },
  { name: "Jaypee Group", logo: "/brand/clients/jaypee-group.webp", width: 51 },
  { name: "ELDECO", logo: "/brand/clients/eldeco.webp", width: 73 },
  { name: "B L Kashyap", logo: "/brand/clients/bl-kashyap.webp", width: 40 },
  { name: "Blue Star", logo: "/brand/clients/blue-star.webp", width: 67 },
  { name: "vivo", logo: "/brand/clients/vivo.webp", width: 49 },
  { name: "IREO", logo: "/brand/clients/ireo.webp", width: 53 },
  { name: "BPTP", logo: "/brand/clients/bptp.webp", width: 61 },
  { name: "JMC Projects (India) Ltd.", logo: "/brand/clients/jmc-projects.webp", width: 62 },
  { name: "CSCEC", logo: "/brand/clients/cscec.webp", width: 34 },
  { name: "Nuberg EPC", logo: "/brand/clients/nuberg-epc.webp", width: 81 },
  { name: "SMCC Construction India", logo: "/brand/clients/smcc-construction.webp", width: 64 },
  { name: "Varindera Constructions", logo: "/brand/clients/varindera-constructions.webp", width: 84 },
  { name: "H.S. Oberoi Buildtech", logo: "/brand/clients/hs-oberoi-buildtech.webp", width: 56 },
  { name: "KLA", logo: "/brand/clients/kla.webp", width: 51 },
  { name: "Arabian Construction Co.", logo: "/brand/clients/acc-arabian-construction.webp", width: 61 },
  { name: "Cease Fire", logo: "/brand/clients/cease-fire.webp", width: 30 },
  { name: "GSBA", logo: "/brand/clients/gsba.webp", width: 61 },
  { name: "Client logo", logo: "/brand/clients/client-nic.webp", width: 31 },
];

function LogoBox({ logoUrl, altText, width }: { logoUrl: string; altText: string; width: number }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={boxRef}
      onMouseMove={handleMouseMove}
      className="relative aspect-[16/10] w-full flex items-center justify-center border-r border-[#E5E1D3] group overflow-hidden bg-transparent cursor-pointer transition-all duration-300 select-none"
    >
      {/* Corner crosshairs (+ symbols at intersections) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-visible">
        {/* Top-Left Crosshair */}
        <div className="absolute top-0 left-0 w-3 h-3 -translate-x-1.5 -translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/30 font-bold select-none group-hover:text-[#FFA41B] group-hover:scale-150 group-hover:font-extrabold transition-all duration-300">
          +
        </div>
        {/* Top-Right Crosshair */}
        <div className="absolute top-0 right-0 w-3 h-3 translate-x-1.5 -translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/30 font-bold select-none group-hover:text-[#FFA41B] group-hover:scale-150 group-hover:font-extrabold transition-all duration-300">
          +
        </div>
        {/* Bottom-Left Crosshair */}
        <div className="absolute bottom-0 left-0 w-3 h-3 -translate-x-1.5 translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/30 font-bold select-none group-hover:text-[#FFA41B] group-hover:scale-150 group-hover:font-extrabold transition-all duration-300">
          +
        </div>
        {/* Bottom-Right Crosshair */}
        <div className="absolute bottom-0 right-0 w-3 h-3 translate-x-1.5 translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/30 font-bold select-none group-hover:text-[#FFA41B] group-hover:scale-150 group-hover:font-extrabold transition-all duration-300">
          +
        </div>
      </div>

      {/* Layered high-intensity radial cursor spotlight */}
      {/* Layer 1: Wide soft ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 bg-[radial-gradient(320px_circle_at_var(--x)_var(--y),rgba(255, 164, 27,0.12),transparent_80%)]"
        style={{
          "--x": `${mousePos.x}px`,
          "--y": `${mousePos.y}px`,
        } as React.CSSProperties}
      />

      {/* Layer 2: Tight intense core spotlight */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 bg-[radial-gradient(120px_circle_at_var(--x)_var(--y),rgba(255, 164, 27,0.22),transparent_50%)]"
        style={{
          "--x": `${mousePos.x}px`,
          "--y": `${mousePos.y}px`,
        } as React.CSSProperties}
      />

      {/* Warm translucent background brand color fill */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 bg-[#FFA41B]/[0.05] transition-opacity duration-300 z-0" />

      {/* Glowing active brand border box overlay (2px solid with drop shadow glow) */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 border-2 border-[#FFA41B] shadow-[inset_0_0_12px_rgba(255, 164, 27,0.15)] transition-opacity duration-300 z-20" />

      {/* Client Logo Image */}
      {/* mix-blend-multiply drops the logos' white backgrounds into the cream page */}
      {/* Mobile: always full colour (no hover on touch). md+: grayscale until hover */}
      <div className="relative z-10 w-full h-full flex items-center justify-center filter grayscale-0 opacity-100 md:grayscale md:opacity-75 mix-blend-multiply md:group-hover:opacity-100 md:group-hover:grayscale-0 transition-all duration-500 pointer-events-none">
        <img
          src={logoUrl}
          alt={altText}
          className="h-auto object-contain"
          style={{ width: `${width}%` }}
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function LogoGrid() {
  return (
    <section id="clients" className="w-full bg-[#FAF6F0] py-20 md:py-28 select-none border-t border-[#E5E1D3] overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 flex flex-col items-center text-center">
        {/* Header Block */}
        <div className="mb-14 md:mb-18 flex flex-col items-center text-center gap-3">
          <Badge
            variant="outline"
            className="w-fit h-auto border-[#1C1B1F]/15 text-[#1C1B1F]/70 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full bg-transparent mb-1"
          >
            Our Clients
          </Badge>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1C1B1F] leading-tight max-w-[850px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Trusted by India&apos;s leading builders, EPC contractors &amp; infrastructure developers
          </motion.h2>
        </div>

        {/* Continuous Grid Cage System */}
        <div className="w-full flex flex-col items-stretch">
          {/* Top spacer grid row (extends vertical grid lines upward) */}
          <div className="w-full grid grid-cols-4 md:grid-cols-5 gap-0 border-l border-[#E5E1D3]">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={`top-${i}`}
                className={cn("border-r border-[#E5E1D3] h-8 sm:h-12 md:h-16 relative", i === 4 && "hidden md:block")}
              >
                {/* Intersection Crosshair */}
                <div className="absolute bottom-0 right-0 w-3 h-3 translate-x-1.5 translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/20 font-light select-none">
                  +
                </div>
                {i === 0 && (
                  <div className="absolute bottom-0 left-0 w-3 h-3 -translate-x-1.5 translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/20 font-light select-none">
                    +
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Middle logos grid row (logo boxes with hover animations) */}
          <div className="w-full grid grid-cols-4 md:grid-cols-5 gap-0 border-l border-t border-[#E5E1D3]">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="w-full border-b border-[#E5E1D3]"
              >
                <LogoBox
                  logoUrl={partner.logo}
                  altText={partner.name}
                  width={partner.width}
                />
              </div>
            ))}
          </div>

          {/* Bottom spacer grid row (extends vertical grid lines downward) */}
          <div className="w-full grid grid-cols-4 md:grid-cols-5 gap-0 border-l border-[#E5E1D3]">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={`bottom-${i}`}
                className={cn("border-r border-[#E5E1D3] h-8 sm:h-12 md:h-16 relative", i === 4 && "hidden md:block")}
              >
                {/* Intersection Crosshair */}
                <div className="absolute top-0 right-0 w-3 h-3 translate-x-1.5 -translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/20 font-light select-none">
                  +
                </div>
                {i === 0 && (
                  <div className="absolute top-0 left-0 w-3 h-3 -translate-x-1.5 -translate-y-1.5 flex items-center justify-center text-[#1C1B1F]/20 font-light select-none">
                    +
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CountUp } from "@/components/ui/count-up";
import UnderlineToBackground from "@/components/fancy/text/underline-to-background";

const stats = [
  { value: "25+", label: "Years of Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "100+", label: "Cities Served" },
  { value: "100%", label: "Quality Commitment" },
];

const strengths = [
  "Over 25 years of manufacturing experience",
  "Factory direct pricing",
  "Custom sizes & drawings accepted",
  "Premium MS, HDG & stainless steel materials",
  "Strict quality inspection before dispatch",
  "Fast manufacturing & PAN India delivery",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#FAF6F0] text-[#1C1B1F] py-20 md:py-28 border-t border-[#E5E1D3]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Image */}
        <motion.div {...fadeUp} className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-[#E5E1D3] shadow-2xl">
            <Image
              src="/brand/products/hdg-puddle-flange-group.webp"
              alt="Hot dip galvanized puddle flanges manufactured by Precise Lift & Conveyors"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-4 sm:-right-6 bg-[#1C1B1F] text-white rounded-2xl px-6 py-5 shadow-2xl border border-white/10">
            <div className="text-4xl font-black text-[#FFA41B] leading-none">
              <CountUp value="25+" />
            </div>
            <div className="text-[11px] font-bold uppercase tracking-widest mt-1.5 text-white/80">
              Years · Est. 1999
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div {...fadeUp} className="lg:col-span-7 flex flex-col items-start">
          <Badge
            variant="outline"
            className="w-fit h-auto mb-4 border-[#1C1B1F]/15 text-[#1C1B1F]/70 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full bg-transparent"
          >
            About Us
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-[720px]">
            Built on Experience. <UnderlineToBackground>Driven by Quality.</UnderlineToBackground>
          </h2>
          <div className="mt-6 space-y-4 text-sm sm:text-base text-[#1C1B1F]/75 leading-relaxed max-w-[680px]">
            <p>
              Established in 1999, Precise Lift &amp; Conveyors has grown into one of India&apos;s trusted
              engineering and fabrication companies. We specialize in high-quality puddle flanges
              engineered for reliable, leak-proof pipe penetrations in critical infrastructure,
              commercial, and industrial projects — in Hot Dip Galvanized, Mild Steel, SS 304 and SS 316.
            </p>
            <p>
              Our products are trusted by contractors, consultants, EPC companies, and project developers
              across India for plumbing and fire fighting systems, water treatment plants, data centers,
              and large-scale infrastructure developments.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 w-full max-w-[680px]">
            {strengths.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm font-semibold">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#FFA41B] text-[#1C1B1F]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 w-full border-t border-l border-[#E5E1D3]">
            {stats.map((stat) => (
              <div key={stat.label} className="border-r border-b border-[#E5E1D3] px-4 py-5">
                <div className="text-3xl md:text-4xl font-black tracking-tight text-[#FFA41B]">
                  <CountUp value={stat.value} />
                </div>
                <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#1C1B1F]/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

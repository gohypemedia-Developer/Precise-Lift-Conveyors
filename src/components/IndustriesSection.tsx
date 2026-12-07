"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const industries = [
  {
    title: "Water Treatment Plants",
    description:
      "Leak-proof pipe penetration through concrete walls and water-retaining structures in water treatment facilities.",
    image: "/brand/industries/water-treatment-plants.webp",
  },
  {
    title: "Sewage Treatment Plants (STP)",
    description:
      "Prevents water seepage and maintains structural integrity in sewage and wastewater treatment systems.",
    image: "/brand/industries/sewage-treatment-plants.webp",
  },
  {
    title: "Commercial Buildings",
    description:
      "Used in basements, water tanks, lift pits and utility areas where pipes pass through RCC walls.",
    image: "/brand/industries/commercial-buildings.webp",
  },
  {
    title: "Industrial Plants",
    description:
      "Reliable sealing around process pipelines in manufacturing and industrial facilities.",
    image: "/brand/industries/industrial-plants.webp",
  },
  {
    title: "Infrastructure Projects",
    description:
      "Permanent waterproof pipe penetrations for large infrastructure developments.",
    image: "/brand/industries/infrastructure-projects.webp",
  },
  {
    title: "Fire Fighting Systems",
    description:
      "Secure, watertight installation of fire-fighting and utility service pipelines.",
    image: "/brand/industries/fire-fighting-systems.webp",
  },
];

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="w-full bg-[#FAF6F0] text-[#1C1B1F] py-20 md:py-28 border-t border-[#E5E1D3]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="mb-12 md:mb-16 flex flex-col items-center text-center gap-3">
          <Badge
            variant="outline"
            className="w-fit h-auto border-[#1C1B1F]/15 text-[#1C1B1F]/70 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full bg-transparent mb-1"
          >
            Industries We Serve
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-[850px]">
            Trusted puddle flange solutions for water-tight pipe penetrations
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <motion.article
              key={industry.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E5E1D3] bg-zinc-900 shadow-lg"
            >
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="text-xs font-mono font-bold text-[#FFA41B]">
                  0{index + 1}
                </span>
                <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-white">
                  {industry.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/75 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

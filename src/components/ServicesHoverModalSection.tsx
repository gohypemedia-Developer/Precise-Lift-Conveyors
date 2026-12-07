import React from "react";
import { IconicButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServicesWithAnimatedHoverModal } from "@/components/services-with-animated-hover-modal";
import UnderlineToBackground from "@/components/fancy/text/underline-to-background";
import { PRODUCTS } from "@/lib/brand";

export default function ServicesHoverModalSection() {
  return (
    <section id="products" className="w-full bg-[#1C1B1F] text-[#FAF6F0] py-20 md:py-32 border-t border-white/10 select-none">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-center text-center lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="flex flex-col items-center lg:items-start">
            <Badge
              variant="outline"
              className="w-fit h-auto mb-6 border-[#FFA41B] text-[#FFA41B] text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full bg-transparent mx-auto lg:mx-0"
            >
              Our Products
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-[600px] text-center lg:text-left text-white leading-tight">
              Leak-Proof{" "}
              <UnderlineToBackground>Pipe Penetrations.</UnderlineToBackground>
            </h2>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-[480px] leading-relaxed text-center lg:text-right">
            Mild Steel, Hot Dip Galvanized, SS 304 and SS 316 puddle flanges and vent pipes — in standard sizes from 15 mm to 600 mm and above, or made to your drawings.
          </p>
        </div>

        {/* Products List using Animated Hover Modal */}
        <div className="w-full mb-16">
          <ServicesWithAnimatedHoverModal services={[...PRODUCTS]} />
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <IconicButton
            href="#contact"
            className="w-fit sm:w-auto bg-[#FFA41B] text-[#1C1B1F] hover:bg-[#F08C00]"
            iconWrapperClassName="bg-[#1C1B1F] text-[#FFA41B] group-hover:bg-[#1C1B1F]"
          >
            REQUEST A QUOTE
          </IconicButton>
        </div>
      </div>
    </section>
  );
}

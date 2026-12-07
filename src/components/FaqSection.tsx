"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategories {
  [key: string]: FaqItem[];
}

const faqData: FaqCategories = {
  "Puddle Flanges": [
    {
      question: "What is a puddle flange?",
      answer: "A puddle flange is a circular metal plate welded around a pipe before it passes through a concrete wall, slab, tank, or foundation. It creates a barrier that prevents water seepage and leakage around the pipe penetration. Puddle flanges are widely used in plumbing, fire fighting, water treatment, and infrastructure projects.",
    },
    {
      question: "Why is a puddle flange used?",
      answer: "Puddle flanges create a watertight seal where pipes pass through concrete structures. They prevent water ingress, seepage, and structural damage, making them essential for underground tanks, basements, STPs, WTPs, and fire fighting systems.",
    },
    {
      question: "How does a puddle flange prevent leakage?",
      answer: "The flange becomes embedded within the concrete during casting. This creates a physical barrier that blocks water from passing along the outer surface of the pipe, preventing leakage and seepage.",
    },
    {
      question: "What is a Hot Dip Galvanized puddle flange?",
      answer: "A Hot Dip Galvanized puddle flange is a mild steel puddle flange coated with zinc through a hot dip galvanizing process. This coating provides superior corrosion resistance and extends the service life of the product in harsh environments.",
    },
  ],
  "Materials & Sizes": [
    {
      question: "What materials are puddle flanges made from?",
      answer: "Puddle flanges are commonly manufactured from Mild Steel (MS), Hot Dip Galvanized Steel, Stainless Steel 304, and Stainless Steel 316. The material selection depends on the project's corrosion resistance requirements and operating environment.",
    },
    {
      question: "What is the difference between SS 304 and SS 316 puddle flanges?",
      answer: "Stainless Steel 304 offers excellent corrosion resistance for general applications, while Stainless Steel 316 provides enhanced resistance against chemicals, chlorides, and marine environments. SS 316 is preferred for highly corrosive conditions.",
    },
    {
      question: "What are the standard sizes available?",
      answer: "Puddle flanges are available in a wide range of standard pipe sizes, commonly from 15 mm to 600 mm and above. Custom sizes can also be manufactured according to project specifications and drawings.",
    },
    {
      question: "Can puddle flanges be manufactured in custom sizes?",
      answer: "Yes. We manufacture custom puddle flanges in MS, HDG/GI, SS 304 and SS 316 based on pipe diameter, wall thickness, flange standards, project requirements, and client drawings.",
    },
    {
      question: "How do I choose the right puddle flange?",
      answer: "The correct puddle flange depends on the pipe size, wall thickness, operating environment, and corrosion resistance requirements. Our technical team can help you select the appropriate material and dimensions for your project.",
    },
  ],
  "Applications": [
    {
      question: "Where are puddle flanges commonly used?",
      answer: "Fire fighting systems, plumbing networks, water treatment plants (WTP), sewage treatment plants (STP), data centers, commercial buildings, industrial facilities, underground water tanks, and infrastructure projects.",
    },
    {
      question: "Are your puddle flanges suitable for fire fighting systems?",
      answer: "Yes. Our puddle flanges are commonly used in fire fighting piping systems where watertight pipe penetrations through walls and tanks are required.",
    },
    {
      question: "What industries use puddle flanges?",
      answer: "Construction, water treatment, infrastructure, commercial buildings, manufacturing facilities, data centers, and municipal utility projects.",
    },
  ],
  "Ordering & Supply": [
    {
      question: "Do you supply puddle flanges across India?",
      answer: "Yes. We supply Hot Dip Galvanized, Mild Steel, and Stainless Steel puddle flanges across India to contractors, consultants, builders, and EPC companies — with one-week standard dispatch and urgent delivery in 5 days.",
    },
    {
      question: "Can I request a bulk order quotation?",
      answer: "Yes. We provide competitive, factory-direct pricing for bulk quantities and project requirements. Send us your specifications, quantities, and delivery location, and we'll get back to you with a quote within 30 minutes.",
    },
  ],
};

export default function FaqSection() {
  const categories = Object.keys(faqData);
  const [activeTab, setActiveTab] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0); // default first item open

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setOpenIndex(0); // open first question of newly selected tab
  };

  return (
    <section id="faq" className="w-full bg-[#FAF6F0] py-20 md:py-28 border-t border-[#E5E1D3] select-none">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Left Column: Heading Block */}
        <div className="w-full lg:w-2/5 flex flex-col items-start gap-4">
          <div className="space-y-4 max-w-xl">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1C1B1F] leading-none">
              FAQs
            </h2>
            <p className="text-base text-[#1C1B1F]/60 font-normal leading-relaxed max-w-[360px]">
              Answers to common questions about puddle flanges, materials, applications, sizes, and ordering.
            </p>
          </div>
        </div>

        {/* Right Column: Tabbed Accordion */}
        <div className="w-full lg:w-3/5 flex flex-col gap-8 md:gap-10">
          {/* Tab Buttons (Horizontal scrollable track on mobile, matched to mockup style) */}
          <div className="w-full flex flex-row items-center gap-3 overflow-x-auto pb-2 scrollbar-none border-b border-[#E5E1D3]/30">
            {categories.map((category) => {
              const isActive = activeTab === category;
              return (
                <button
                  key={category}
                  onClick={() => handleTabChange(category)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? "bg-[#1C1B1F]/5 text-[#1C1B1F] border border-transparent"
                      : "bg-transparent text-[#1C1B1F]/30 border border-[#E5E1D3]/80 hover:text-[#1C1B1F]/70 hover:border-[#1C1B1F]/40"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Accordion Questions List */}
          <div className="w-full flex flex-col">
            {faqData[activeTab].map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="py-7 relative group"
                >
                  {/* Accordion Header Trigger */}
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="text-lg md:text-xl font-medium text-[#1C1B1F] group-hover:text-[#FFA41B] transition-colors duration-200">
                      {item.question}
                    </span>
                    {/* Expand/Collapse svg indicator */}
                    <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-[#1C1B1F]/30 group-hover:text-[#FFA41B] transition-colors duration-200">
                      <motion.svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        animate={{ rotate: isOpen ? 135 : 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="w-5 h-5"
                      >
                        <rect
                          x="11"
                          y="0"
                          width="2"
                          height="24"
                          fill="currentColor"
                        />
                        <rect
                          x="24"
                          y="11"
                          width="2"
                          height="24"
                          transform="rotate(90 24 11)"
                          fill="currentColor"
                        />
                      </motion.svg>
                    </div>
                  </button>

                  {/* Accordion Answer Content Container */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: { height: { duration: 0.22 }, opacity: { duration: 0.18, delay: 0.04 } },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: { height: { duration: 0.18 }, opacity: { duration: 0.12 } },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pb-2 pr-6">
                          <p className="text-sm sm:text-base leading-relaxed text-[#1C1B1F]/70 font-normal">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Thin, glowing orange bottom divider fading at left and right corners */}
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] pointer-events-none z-10">
                    {/* Glowing blur shadow layer */}
                    <div
                      className={cn(
                        "absolute inset-x-0 h-[3px] -top-[1.5px] bg-gradient-to-r from-transparent via-[#FFA41B]/50 to-transparent blur-[2px] transition-all duration-500",
                        isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50 group-hover:opacity-60 group-hover:scale-y-100"
                      )}
                    />
                    {/* Solid core line */}
                    <div
                      className={cn(
                        "absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent transition-all duration-500",
                        isOpen
                          ? "via-[#FFA41B] to-transparent"
                          : "via-[#FFA41B]/30 to-transparent group-hover:via-[#FFA41B]/70"
                      )}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

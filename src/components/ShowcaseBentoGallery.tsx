"use client";

import React from "react";
import InteractiveBentoGallery from "@/components/ui/interactive-bento-gallery";

// Tall slots (col-span-1 row-span-3) use portrait product shots; wide slots
// (col-span-2 row-span-2) use the landscape project banners so their text isn't cropped.
const mediaItems = [
  {
    id: 1,
    type: "image",
    title: "Hot Dip Galvanized Puddle Flanges",
    desc: "HDG puddle flanges finished and ready for dispatch from our Greater Noida facility.",
    url: "/brand/products/hdg-puddle-flange-group.webp",
    span: "col-span-1 row-span-3",
  },
  {
    id: 2,
    type: "image",
    title: "GPRA Colony, Sarojini Nagar",
    desc: "1,126 HDG puddle flanges supplied to Varindera Construction Ltd. · Sarojini Nagar, New Delhi.",
    url: "/brand/projects/gpra-colony-sarojini-nagar.webp",
    span: "col-span-2 row-span-2",
  },
  {
    id: 3,
    type: "image",
    title: "SS 316 Puddle Flange",
    desc: "Molybdenum-bearing stainless steel for chloride-rich and harsh environments.",
    url: "/brand/products/ss316-puddle-flange-portrait.webp",
    span: "col-span-1 row-span-3",
  },
  {
    id: 4,
    type: "image",
    title: "Amrapali Smart City Golf Home",
    desc: "845 HDG puddle flanges supplied to Varindera Construction Ltd. · Sector 4, Greater Noida West.",
    url: "/brand/projects/amrapali-golf-home.webp",
    span: "col-span-2 row-span-2",
  },
  {
    id: 5,
    type: "image",
    title: "SS 304 Puddle Flange",
    desc: "Durable, corrosion-resistant sealing for water tanks, basements and underground pipelines.",
    url: "/brand/products/ss304-puddle-flange.webp",
    span: "col-span-1 row-span-3",
  },
  {
    id: 6,
    type: "image",
    title: "Gurgaon Railway Project",
    desc: "183 HDG puddle flanges supplied to Varindera Construction Ltd. · Sector 105, Gurgaon.",
    url: "/brand/projects/gurgaon-railway-project.webp",
    span: "col-span-2 row-span-2",
  },
  {
    id: 7,
    type: "image",
    title: "PVC Rung Ladder System",
    desc: "Modular PVC rungs for safe internal access inside large water tanks.",
    url: "/brand/products/pvc-rung-ladder.webp",
    span: "col-span-1 row-span-3",
  },
];

export default function ShowcaseBentoGallery() {
  return (
    <section id="projects" className="w-full bg-[#FAF6F0] py-16 md:py-24 border-t border-[#E5E1D3]">
      <InteractiveBentoGallery
        mediaItems={mediaItems}
        title="Projects Delivered"
        description="A glimpse into our puddle flange supply for leading residential, commercial and infrastructure projects across India."
      />
    </section>
  );
}

// Single source of truth for company details used across the site.
// Source: puddleflangeindia.com (Precise Lift & Conveyors).

export const BRAND = {
  name: "Precise Lift & Conveyors",
  tagline: "Puddle Flange Manufacturer & Exporter India",
  established: 1999,
  logo: { src: "/precise-lift-conveyors-logo.png", width: 1353, height: 286 },
  phoneDisplay: "+91 98114 45452",
  phoneHref: "tel:+919811445452",
  whatsappHref: "https://wa.me/919811445452",
  emails: ["info@preciseliftconveyors.com", "info.preciselift@gmail.com"],
  address:
    "J-26, Site-C, Road No. 16, UPSIDC, Surajpur Industrial Area, Greater Noida, Uttar Pradesh",
  social: {
    facebook: "https://www.facebook.com/preciseliftandconveyors/",
    instagram: "https://www.instagram.com/preciseliftsandconveyors/",
    youtube: "https://www.youtube.com/@PRECISELIFTCONVEYORS",
  },
} as const;

export const PRODUCTS = [
  {
    title: "Hot Dip Galvanized Puddle Flange",
    description:
      "Built for long-lasting corrosion protection and reliable waterproof sealing in concrete structures. Ideal for water tanks, basements, and underground pipelines.",
    image: "/brand/products/hdg-puddle-flange.webp",
  },
  {
    title: "Stainless Steel Puddle Flange",
    description:
      "Premium-grade stainless steel construction ensures superior corrosion resistance, hygiene, and durability for demanding industrial applications.",
    image: "/brand/products/ss-puddle-flange.webp",
  },
  {
    title: "Puddle Vent Pipe",
    description:
      "Engineered to provide efficient air venting while maintaining a secure watertight seal through concrete walls and structures.",
    image: "/brand/products/puddle-vent-pipe.webp",
  },
  {
    title: "SS 304 Puddle Flange",
    description:
      "Reliable water-resistant sealing for pipes passing through concrete. Durable and corrosion resistant for water tanks, basements, underground pipelines, and general construction.",
    image: "/brand/products/ss304-puddle-flange.webp",
  },
  {
    title: "SS 316 Puddle Flange",
    description:
      "Molybdenum-bearing stainless steel with improved resistance to chlorides and harsh conditions — suited to water infrastructure and industrial facilities.",
    image: "/brand/products/ss316-puddle-flange.webp",
  },
  {
    title: "PVC Rung Ladder System",
    description:
      "Durable, modular PVC rungs for safe internal access inside large water tanks and water-retaining structures. Custom configurations available.",
    image: "/brand/products/pvc-rung-ladder.webp",
  },
] as const;

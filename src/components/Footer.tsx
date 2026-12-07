"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND, PRODUCTS } from "@/lib/brand";

// Local SVG components to guarantee robust resolution under Next.js 16/Turbopack
function FacebookIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function YoutubeIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const marqueeText =
  "HOT DIP GALVANIZED PUDDLE FLANGES · SS 304 & SS 316 PUDDLE FLANGES · PUDDLE VENT PIPES · ALL INDIA SHIPPING · QUOTE IN 30 MINUTES";

const quickLinks = [
  { label: "ABOUT US", href: "#about" },
  { label: "OUR PRODUCTS", href: "#products" },
  { label: "MANUFACTURING PROCESS", href: "#process" },
  { label: "INDUSTRIES WE SERVE", href: "#industries" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CLIENTS", href: "#clients" },
  { label: "FAQS", href: "#faq" },
] as const;

const socialLinks = [
  { label: "Facebook", href: BRAND.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: BRAND.social.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: BRAND.social.youtube, Icon: YoutubeIcon },
] as const;

function MarqueeStrip() {
  return (
    <div className="flex shrink-0 items-center gap-16 pr-16 whitespace-nowrap">
      {Array.from({ length: 4 }).map((_, repeatIndex) => (
        <span
          key={`repeat-${repeatIndex}`}
          className="whitespace-nowrap font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FAF6F0]"
        >
          {marqueeText.split(" · ").map((text, idx, arr) => (
            <span key={idx}>
              {text}
              {idx < arr.length - 1 && (
                <span className="text-[#FFA41B] mx-4 inline-block font-bold">·</span>
              )}
            </span>
          ))}
          {/* Add trailing dot to separate repeats */}
          <span className="text-[#FFA41B] mx-4 inline-block font-bold">·</span>
        </span>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full">
      {/* 1. Sustainability / Capability Marquee Strip */}
      <section className="w-full overflow-hidden bg-[#1C1B1F] py-3.5 text-white border-y border-[#E5E1D3]/10">
        <h2 className="sr-only">Capabilities marquee</h2>
        <div className="flex w-max items-center animate-marquee motion-reduce:animate-none [will-change:transform]">
          <MarqueeStrip />
          <MarqueeStrip />
        </div>
      </section>

      {/* 2. Main Footer Section */}
      <div className="relative overflow-hidden bg-[#FAF6F0] text-[#1C1B1F] pt-16 sm:pt-20 pb-8 border-t border-[#E5E1D3]">
        {/* Background Soft Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-t from-[#FFA41B]/5 via-transparent to-transparent blur-[160px] pointer-events-none z-0" />

        <div className="w-full px-6 md:px-12 2xl:px-24 mx-auto relative z-10">
          <div className="grid grid-cols-2 gap-8 mb-8 relative z-10 md:grid-cols-12">
            
            {/* Column 1: Brand Logo & Short Desc */}
            <div className="col-span-2 md:col-span-3">
              <Link href="/" className="block mb-4 hover:opacity-80 transition-opacity">
                <Image
                  src={BRAND.logo.src}
                  alt={BRAND.name}
                  width={BRAND.logo.width}
                  height={BRAND.logo.height}
                  sizes="240px"
                  className="h-auto w-50 md:w-60"
                />
              </Link>
              <p className="text-xs text-[#1C1B1F]/70 leading-relaxed pr-4 font-light mt-2">
                {BRAND.name} is a leading manufacturer of Hot Dip Galvanized, Stainless Steel and custom puddle flanges in India, supplying leak-proof wall penetration solutions for water treatment plants, STP projects, fire fighting systems, commercial buildings and infrastructure projects.
              </p>
            </div>

            {/* Column 2: Products & Quick Links */}
            <div className="col-span-1 md:col-span-3 space-y-8">
              <div>
                <h4 className="font-bold text-xs uppercase mb-4 tracking-wider text-[#1C1B1F]">
                  OUR PRODUCTS
                </h4>
                <ul className="space-y-2.5 text-[11px] text-[#1C1B1F]/70 tracking-wider uppercase">
                  {PRODUCTS.map((product) => (
                    <li key={product.title}>
                      <Link href="#products" className="hover:text-[#FFA41B] transition-colors">
                        {product.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 3: Contact */}
            <div className="col-span-1 md:col-span-3">
              <h4 className="font-bold text-xs uppercase mb-4 tracking-wider text-[#1C1B1F]">
                GET IN TOUCH
              </h4>

              <div className="space-y-3.5 text-xs">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#1C1B1F]/50">
                    CALL / WHATSAPP
                  </p>
                  <p className="text-xs font-semibold text-[#1C1B1F] hover:text-[#FFA41B] transition-colors mt-0.5">
                    <a href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a>
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#1C1B1F]/50">
                    EMAIL
                  </p>
                  {BRAND.emails.map((email) => (
                    <p key={email} className="text-xs font-semibold text-[#1C1B1F] hover:text-[#FFA41B] transition-colors mt-0.5 break-all">
                      <a href={`mailto:${email}`}>{email}</a>
                    </p>
                  ))}
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#1C1B1F]/50">
                    FACTORY
                  </p>
                  <p className="text-xs font-semibold text-[#1C1B1F] mt-0.5 leading-relaxed">
                    {BRAND.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Column 4: Quick Links & Social */}
            <div className="col-span-2 md:col-span-3">
              <h4 className="font-bold text-xs uppercase mb-4 tracking-wider text-[#1C1B1F]">
                QUICK LINKS
              </h4>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-[11px] text-[#1C1B1F]/70 tracking-wider">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-[#FFA41B] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#1C1B1F]/50 mb-2">
                  FOLLOW PRECISE LIFT &amp; CONVEYORS
                </p>
                <div className="flex items-center gap-3">
                  {socialLinks.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-8 items-center justify-center rounded-full border border-[#E5E1D3] text-[#1C1B1F] hover:border-[#FFA41B] hover:text-[#FFA41B] transition-all"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Bottom copyright row */}
          <div className="mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-[#E5E1D3] flex flex-row justify-between items-center relative z-10 w-full">
            <p className="text-[8px] sm:text-[9px] text-[#1C1B1F]/50 uppercase tracking-widest font-medium">
              &copy; {new Date().getFullYear()} PRECISE LIFT &amp; CONVEYORS. ALL RIGHTS RESERVED.
            </p>
            <div className="text-[8px] sm:text-[9px] uppercase tracking-widest text-[#1C1B1F]/50 font-bold">
              ESTD. 1999 · GREATER NOIDA, INDIA
            </div>
          </div>

        </div>

        {/* Faded Background Text Watermark */}
        <div className="absolute bottom-1 left-0 right-0 text-center pointer-events-none z-0 select-none overflow-hidden leading-none">
          <span className="block text-[3.8vw] font-bold uppercase tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-b from-[#1C1B1F]/6 to-transparent translate-x-[0.15em]">
            PRECISE LIFT &amp; CONVEYORS
          </span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND } from "@/lib/brand";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Projects", href: "#projects" },
  { label: "Clients", href: "#clients" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function FacebookIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const socialLinks = [
  { label: "Facebook", href: BRAND.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: BRAND.social.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: BRAND.social.youtube, Icon: YoutubeIcon },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Track scroll position past the pinned Hero section
    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "+=500%",
      onLeave: () => setIsPastHero(true),
      onEnterBack: () => setIsPastHero(false),
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 transition-all duration-300 ${
        isPastHero
          ? "bg-[#FAF6F0]/90 backdrop-blur-xl border-b border-[#E5E1D3]/80 shadow-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="w-full max-w-[1920px] mx-auto flex items-center justify-between">
        {/* Left: Brand Logo */}
        <a href="#" className="flex items-center group select-none shrink-0">
          <Image
            src={BRAND.logo.src}
            alt={BRAND.name}
            width={BRAND.logo.width}
            height={BRAND.logo.height}
            loading="eager"
            sizes="(min-width: 768px) 220px, 160px"
            className="h-auto w-40 md:w-50 xl:w-55 transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* Center: Floating Dark Nav Pill */}
        <nav className="hidden lg:flex items-center bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-full px-6 xl:px-12 py-3.5 shadow-2xl text-xs font-bold text-zinc-300 gap-5 xl:gap-9">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={index === 0 ? "text-white hover:text-[#FFA41B] transition-colors" : "hover:text-white transition-colors"}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Social Icons */}
        <div className="hidden md:flex items-center gap-3">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-md ${
                isPastHero
                  ? "bg-[#1C1B1F]/10 border-[#1C1B1F]/15 text-[#1C1B1F] hover:bg-[#1C1B1F]/20"
                  : "bg-white/10 border-white/15 text-zinc-200 hover:text-white hover:bg-white/20"
              }`}
              aria-label={label}
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 transition-colors ${
            isPastHero ? "text-[#1C1B1F]" : "text-zinc-300 hover:text-white drop-shadow-md"
          }`}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 bg-zinc-900/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 space-y-4 text-white shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold hover:text-[#FFA41B]"
            >
              {link.label}
            </a>
          ))}

          <a
            href={BRAND.phoneHref}
            className="block text-sm font-bold text-[#FFA41B]"
          >
            Call / WhatsApp {BRAND.phoneDisplay}
          </a>

          <div className="pt-3 border-t border-white/10 flex items-center justify-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

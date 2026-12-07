import HeroMachineScroll from "@/components/HeroMachineScroll";
import RibbonSection from "@/components/RibbonSection";
import AboutSection from "@/components/AboutSection";
import LogoGrid from "@/components/LogoGrid";
import MasterBrand from "@/components/MasterBrand";
import ServicesHoverModalSection from "@/components/ServicesHoverModalSection";
import IndustriesSection from "@/components/IndustriesSection";
import ShowcaseBentoGallery from "@/components/ShowcaseBentoGallery";
import TestimonialBanner from "@/components/TestimonialBanner";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative bg-[#FAF6F0] text-[#1C1B1F] min-h-screen overflow-x-clip">
      {/* Hero 192-Frame Pinned Machine Scroll Sequence */}
      {/* @ts-ignore */}
      <HeroMachineScroll />

      {/* Infinite Ribbon Dual Marquee */}
      <RibbonSection />

      {/* About Us with company stats */}
      <AboutSection />

      {/* Client Logo Grid */}
      <LogoGrid />

      {/* Manufacturing Process Sticky Scroll Section */}
      <MasterBrand />

      {/* Services with Animated Hover Modal */}
      <ServicesHoverModalSection />

      {/* Industries We Serve */}
      <IndustriesSection />

      {/* Projects Delivered Bento Grid Gallery */}
      <ShowcaseBentoGallery />

      {/* Brand Statement Banner Section */}
      <TestimonialBanner />

      {/* Contact Form Section */}
      <ContactSection />

      {/* Interactive Tabbed FAQ Section */}
      <FaqSection />

      {/* Footer with Parallax CTA */}
      <Footer />
    </div>
  );
}

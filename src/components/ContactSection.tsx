"use client";

import React, { useState } from "react";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { BRAND, PRODUCTS } from "@/lib/brand";

const emptyForm = {
  fullName: "",
  phone: "",
  email: "",
  company: "",
  product: "",
  message: "",
};

const fieldClass =
  "space-y-2 border-b border-white/10 focus-within:border-[#FFA41B] transition-colors pb-1";
const labelClass = "block text-xs font-bold text-slate-300 uppercase tracking-wider";
const inputClass =
  "w-full bg-transparent text-white border-none outline-none focus:ring-0 p-0 placeholder-white/60 text-base font-medium";

export default function ContactSection() {
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  // There is no backend yet, so the enquiry is handed off to WhatsApp, which the
  // business already uses as its primary quote channel.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Quote request from ${formData.fullName}`,
      formData.company && `Company: ${formData.company}`,
      formData.phone && `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      formData.product && `Product: ${formData.product}`,
      formData.message && `Details: ${formData.message}`,
    ].filter(Boolean);
    window.open(
      `${BRAND.whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData(emptyForm);
    }, 4000);
  };

  return (
    <section id="contact" className="w-full bg-[#FAF6F0] py-12 sm:py-20 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 border-t border-[#E5E1D3]">
      <div className="w-full max-w-[1240px] mx-auto space-y-16">

        {/* Section Header */}
        <div className="text-center max-w-[850px] mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1C1B1F] tracking-tight leading-[1.15]">
            Get a quote from us <br className="hidden sm:inline" /> in 30 minutes
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Information & Contact Details */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <p className="text-base sm:text-lg font-semibold text-[#1C1B1F]/80 leading-relaxed max-w-[450px]">
                Share your pipe sizes, material and quantity, and the {BRAND.name} team will get back to you with pricing and delivery timelines:
              </p>

              {/* Bullet List with Orange Indicators */}
              <div className="relative pl-6 border-l-2 border-[#FFA41B]/50 space-y-4">
                {["Quote in 30 minutes", "Custom sizes & drawings accepted", "All India shipping · urgent delivery in 5 days"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFA41B] shrink-0" />
                    <span className="text-base sm:text-lg font-bold text-[#1C1B1F]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-5 pt-6 border-t border-[#E5E1D3]/80">
              <span className="block text-sm font-semibold uppercase tracking-wider text-[#1C1B1F]/60">
                Reach us directly
              </span>

              <a href={BRAND.phoneHref} className="flex items-start gap-3 group">
                <Phone className="size-5 text-[#FFA41B] mt-0.5 shrink-0" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1B1F]/50">Call / WhatsApp</span>
                  <span className="block text-base font-bold text-[#1C1B1F] group-hover:text-[#FFA41B] transition-colors">{BRAND.phoneDisplay}</span>
                </span>
              </a>

              <div className="flex items-start gap-3">
                <Mail className="size-5 text-[#FFA41B] mt-0.5 shrink-0" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1B1F]/50">Email</span>
                  {BRAND.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="block text-base font-bold text-[#1C1B1F] hover:text-[#FFA41B] transition-colors break-all">
                      {email}
                    </a>
                  ))}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-[#FFA41B] mt-0.5 shrink-0" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1B1F]/50">Factory</span>
                  <span className="block text-sm font-semibold text-[#1C1B1F] leading-relaxed">{BRAND.address}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#151518] text-[#E2E8F0] p-5 sm:p-10 rounded-[24px] sm:rounded-[32px] shadow-2xl border border-white/5 relative overflow-hidden">
              {/* Subtle background gradient overlay */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-[#FFA41B]/5 to-transparent blur-[80px] pointer-events-none" />

              {submitted ? (
                <div className="py-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-[#FFA41B]/10 rounded-full flex items-center justify-center mx-auto border border-[#FFA41B]/30 animate-pulse">
                    <Check className="w-8 h-8 text-[#FFA41B]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Thank You!</h3>
                  <p className="text-slate-400 max-w-sm mx-auto">
                    Send the message in WhatsApp and our team will get back to you with a quote within 30 minutes.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Two Column Grid Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div className={fieldClass}>
                      <label htmlFor="contact-name" className={labelClass}>Name *</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={inputClass}
                      />
                    </div>

                    <div className={fieldClass}>
                      <label htmlFor="contact-phone" className={labelClass}>Phone *</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={inputClass}
                      />
                    </div>

                    <div className={fieldClass}>
                      <label htmlFor="contact-email" className={labelClass}>Email *</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClass}
                      />
                    </div>

                    <div className={fieldClass}>
                      <label htmlFor="contact-company" className={labelClass}>Company name</label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Your company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Product Selector */}
                  <div className={`${fieldClass} relative`}>
                    <label htmlFor="contact-product" className={labelClass}>Product *</label>
                    <select
                      id="contact-product"
                      required
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className="w-full bg-transparent text-white border-none outline-none focus:ring-0 p-0 text-base appearance-none cursor-pointer pr-8 font-medium"
                    >
                      <option value="" className="bg-[#151518] text-white/60">Select a product</option>
                      {PRODUCTS.map((product) => (
                        <option key={product.title} value={product.title} className="bg-[#151518] text-white">
                          {product.title}
                        </option>
                      ))}
                      <option value="Custom / Other" className="bg-[#151518] text-white">Custom / Other</option>
                    </select>
                    {/* Custom Down Arrow icon */}
                    <div className="absolute right-0 bottom-2 pointer-events-none text-slate-400">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                      </svg>
                    </div>
                  </div>

                  {/* Message */}
                  <div className={fieldClass}>
                    <label htmlFor="contact-message" className={labelClass}>Requirements</label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Pipe sizes, material, quantity, delivery location…"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl bg-[#FFA41B] hover:bg-[#F08C00] active:scale-[0.98] text-[#1C1B1F] font-extrabold uppercase tracking-widest text-xs shadow-lg transition-all cursor-pointer border border-[#FFA41B]/30 text-center"
                  >
                    Send via WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

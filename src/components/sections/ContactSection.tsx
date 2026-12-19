"use client";

import { useState } from "react";
import { MapPin, Clock, Send, CheckCircle2, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ContactSection() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-[#070709] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info + Google Maps */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4a253]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                {t.contact.intro}
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#121318] p-5 hover:border-[#25D366]/60 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                  <FaWhatsapp className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                    WhatsApp
                  </p>
                  <p className="font-display text-lg font-bold text-white">
                    {COMPANY.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#121318] p-5 hover:border-[#d4a253]/60 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d4a253]/15 text-[#d4a253]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                    Email
                  </p>
                  <p className="text-sm font-medium text-white break-all">
                    {COMPANY.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#121318] p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d4a253]/15 text-[#d4a253]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                    {t.contact.officeLabel}
                  </p>
                  <p className="text-sm font-medium text-white">
                    {COMPANY.address.full}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#121318] p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d4a253]/15 text-[#d4a253]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="text-sm font-medium text-white">{COMPANY.hours}</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map for Mullacre Rd, Manchester M22 8DA */}
            <div className="overflow-hidden rounded-3xl border border-white/10 h-60 bg-[#121318]">
              <iframe
                title="ALYASIN CONSTRUCTION LTD Location - Mullacre Rd, Manchester M22 8DA"
                src="https://www.google.com/maps?q=Mullacre+Rd,+Manchester+M22+8DA,+UK&output=embed"
                className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl glass-panel p-8 sm:p-10">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-[#d4a253]" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    {t.contact.successTitle}
                  </h3>
                  <p className="max-w-md mx-auto text-sm text-white/70">
                    {t.contact.successBody}{" "}
                    <a
                      href={COMPANY.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#25D366] underline"
                    >
                      WhatsApp: {COMPANY.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-full border border-white/20 px-6 py-2.5 text-xs uppercase tracking-wider text-white hover:border-[#d4a253] cursor-pointer"
                  >
                    {t.contact.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {t.contact.formTitle}
                    </h3>
                    <p className="mt-1 text-xs text-white/55">
                      {t.contact.formSubtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-2">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. David Williams"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#d4a253] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-2">
                        {t.contact.phoneLabel}
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="07XXX XXXXXX"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#d4a253] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="postcode" className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-2">
                        {t.contact.postcodeLabel}
                      </label>
                      <input
                        id="postcode"
                        name="postcode"
                        type="text"
                        required
                        placeholder="e.g. M20 2RN"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#d4a253] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-2">
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        className="w-full rounded-xl border border-white/15 bg-[#121318] px-4 py-3.5 text-sm text-white focus:border-[#d4a253] focus:outline-none"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.slug} value={s.slug}>
                            {t.services.items[s.slug]?.title ?? s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="details" className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-2">
                      {t.contact.detailsLabel}
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      placeholder={t.contact.detailsPlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#d4a253] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#d4a253] via-[#dfac5c] to-[#e27d2d] px-8 py-4 text-sm font-semibold text-[#070709] shadow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {t.contact.submitBtn}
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

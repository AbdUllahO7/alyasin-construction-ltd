"use client";

import { useState } from "react";
import { MapPin, Clock, Send, CheckCircle2, Mail, Loader2 } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ContactSection() {
  const { t, locale } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>(COMPANY.whatsappHref);
  const [mailtoUrl, setMailtoUrl] = useState<string>(`mailto:${COMPANY.email}`);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const serviceSlug = String(formData.get("service") ?? "");
    const serviceTitle =
      t.services.items[serviceSlug]?.title ??
      SERVICES.find((s) => s.slug === serviceSlug)?.title ??
      serviceSlug;

    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      postcode: String(formData.get("postcode") ?? ""),
      service: serviceTitle,
      details: String(formData.get("details") ?? ""),
      locale,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to submit enquiry.");
      }

      setWhatsappUrl(data.whatsappUrl || COMPANY.whatsappHref);
      setMailtoUrl(data.mailtoUrl || `mailto:${COMPANY.email}`);
      setSubmitted(true);

      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      const fallbackText = `Name: ${payload.name}\nPhone: ${payload.phone}\nPostcode: ${payload.postcode}\nService: ${payload.service}\nDetails: ${payload.details}`;
      const fallbackWa = `${COMPANY.whatsappHref}?text=${encodeURIComponent(fallbackText)}`;
      setWhatsappUrl(fallbackWa);
      setSubmitted(true);
      window.open(fallbackWa, "_blank", "noopener,noreferrer");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative bg-[#f7f5f0] text-[#0a192f] py-24 sm:py-32 border-t border-[#0a192f]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info + Google Maps */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0a192f]">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {t.contact.intro}
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#0a192f]/10 bg-white p-5 hover:border-[#25D366] transition-colors shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#15803d]">
                  <FaWhatsapp className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#64748b]">
                    WhatsApp
                  </p>
                  <p className="font-display text-lg font-bold text-[#0a192f]">
                    {locale === "ar"
                      ? "تواصل مباشر عبر واتساب"
                      : locale === "de"
                      ? "Direkt per WhatsApp schreiben"
                      : locale === "fr"
                      ? "Discuter sur WhatsApp"
                      : "Chat with us on WhatsApp"}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-4 rounded-2xl border border-[#0a192f]/10 bg-white p-5 hover:border-[#e5a93c] transition-colors shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0a192f] text-[#e5a93c]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#64748b]">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-[#0a192f] break-all">
                    {COMPANY.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-[#0a192f]/10 bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0a192f] text-[#e5a93c]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#64748b]">
                    {t.contact.officeLabel}
                  </p>
                  <p className="text-sm font-medium text-[#0a192f]">
                    {COMPANY.address.full}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#0a192f]/10 bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0a192f] text-[#e5a93c]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#64748b]">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="text-sm font-medium text-[#0a192f]">{COMPANY.hours}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={COMPANY.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#0a192f] hover:border-[#e5a93c] hover:text-[#c98a1e] transition-colors shadow-sm"
                >
                  <FaFacebookF className="h-3.5 w-3.5 text-[#c98a1e]" />
                  Facebook
                </a>
                <a
                  href={COMPANY.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#0a192f] hover:border-[#e5a93c] hover:text-[#c98a1e] transition-colors shadow-sm"
                >
                  <FaInstagram className="h-3.5 w-3.5 text-[#c98a1e]" />
                  Instagram
                </a>
                <a
                  href={COMPANY.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#0a192f] hover:border-[#e5a93c] hover:text-[#c98a1e] transition-colors shadow-sm"
                >
                  <FaTiktok className="h-3.5 w-3.5 text-[#c98a1e]" />
                  TikTok
                </a>
              </div>
            </div>

            {/* Embedded Google Map for Mullacre Rd, Manchester M22 8DA */}
            <div className="overflow-hidden rounded-3xl border border-[#0a192f]/10 h-60 bg-white shadow-sm">
              <iframe
                title="ALYASIN CONSTRUCTION LTD Location - Mullacre Rd, Manchester M22 8DA"
                src="https://www.google.com/maps?q=Mullacre+Rd,+Manchester+M22+8DA,+UK&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#0a192f]/10 p-8 sm:p-10 shadow-[0_20px_60px_rgba(10,25,47,0.08)]">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-[#e5a93c]" />
                  <h3 className="font-display text-2xl font-bold text-[#0a192f]">
                    {t.contact.successTitle}
                  </h3>
                  <p className="max-w-md mx-auto text-sm text-[#475569]">
                    {t.contact.successBody}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold text-[#0a192f] hover:brightness-110 transition-all"
                    >
                      <FaWhatsapp className="h-4 w-4" />
                      <span>
                        {locale === "ar" ? "فتح واتساب" : "Open WhatsApp"}
                      </span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/20 px-6 py-3 text-xs font-medium text-[#0a192f] hover:border-[#e5a93c] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#c98a1e]" />
                      {COMPANY.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-full border border-[#0a192f]/20 px-6 py-2.5 text-xs uppercase tracking-wider text-[#0a192f] hover:border-[#e5a93c] cursor-pointer"
                  >
                    {t.contact.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0a192f]">
                      {t.contact.formTitle}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748b]">
                      {t.contact.formSubtitle}
                    </p>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-500/40 bg-red-50 px-4 py-3 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. David Williams"
                        className="w-full rounded-xl border border-[#0a192f]/15 bg-[#f7f5f0] px-4 py-3.5 text-sm text-[#0a192f] placeholder:text-[#94a3b8] focus:border-[#e5a93c] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                        {t.contact.phoneLabel}
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="07XXX XXXXXX"
                        className="w-full rounded-xl border border-[#0a192f]/15 bg-[#f7f5f0] px-4 py-3.5 text-sm text-[#0a192f] placeholder:text-[#94a3b8] focus:border-[#e5a93c] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="postcode" className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                        {t.contact.postcodeLabel}
                      </label>
                      <input
                        id="postcode"
                        name="postcode"
                        type="text"
                        required
                        placeholder="e.g. M20 2RN"
                        className="w-full rounded-xl border border-[#0a192f]/15 bg-[#f7f5f0] px-4 py-3.5 text-sm text-[#0a192f] placeholder:text-[#94a3b8] focus:border-[#e5a93c] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        className="w-full rounded-xl border border-[#0a192f]/15 bg-[#f7f5f0] px-4 py-3.5 text-sm text-[#0a192f] focus:border-[#e5a93c] focus:bg-white focus:outline-none"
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
                    <label htmlFor="details" className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                      {t.contact.detailsLabel}
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      placeholder={t.contact.detailsPlaceholder}
                      className="w-full rounded-xl border border-[#0a192f]/15 bg-[#f7f5f0] px-4 py-3.5 text-sm text-[#0a192f] placeholder:text-[#94a3b8] focus:border-[#e5a93c] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0a192f] px-8 py-4 text-sm font-semibold text-[#e5a93c] shadow-lg hover:bg-[#13294b] transition-all cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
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

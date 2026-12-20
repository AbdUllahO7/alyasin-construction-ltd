"use client";

import { useEffect, useState } from "react";
import { Star, Upload, X, CheckCircle2, Loader2, MapPin } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { ReviewRecord } from "@/app/api/reviews/route";
import { cn } from "@/lib/utils";

const COPY = {
  en: {
    eyebrow: "Share Your Experience",
    heading: "Client Reviews & Project Photos",
    subtitle:
      "Leave a verified review with your project photos. Your feedback helps homeowners across Greater Manchester & Cheshire choose with confidence.",
    recentHeading: "Submitted Client Reviews",
    emptyState: "Be the first to share your project photos and review below.",
    formTitle: "Write a Review",
    nameLabel: "Your Name *",
    namePlaceholder: "e.g. Tariq Mahmood",
    locationLabel: "Area / City",
    locationPlaceholder: "e.g. Didsbury, Manchester",
    projectLabel: "Project Type",
    projectPlaceholder: "e.g. Rear Extension & Kitchen",
    ratingLabel: "Your Star Rating *",
    messageLabel: "Your Review *",
    messagePlaceholder:
      "Tell us about the build quality, cleanliness, timeline, and final finish...",
    photosLabel: "Upload Project Photos (Optional, up to 4 images)",
    uploadHint: "Click to select photos (JPG, PNG, WebP • max 5MB each)",
    submitBtn: "Publish Review",
    successMsg: "Thank you! Your review has been published.",
  },
  de: {
    eyebrow: "Erfahrung teilen",
    heading: "Kundenbewertungen & Projektfotos",
    subtitle:
      "Hinterlassen Sie eine Bewertung mit Ihren Baustellenfotos und helfen Sie anderen Bauherren in Manchester & Cheshire.",
    recentHeading: "Aktuelle Kundenbewertungen",
    emptyState: "Seien Sie der Erste, der eine Bewertung mit Fotos teilt.",
    formTitle: "Bewertung schreiben",
    nameLabel: "Ihr Name *",
    namePlaceholder: "z. B. Lukas Weber",
    locationLabel: "Ort / Stadtteil",
    locationPlaceholder: "z. B. Didsbury, Manchester",
    projectLabel: "Projektart",
    projectPlaceholder: "z. B. Hausanbau & Küche",
    ratingLabel: "Sternebewertung *",
    messageLabel: "Ihre Bewertung *",
    messagePlaceholder:
      "Berichten Sie über Bauqualität, Termintreue und Ausführung...",
    photosLabel: "Projektfotos hochladen (Optional, bis zu 4 Bilder)",
    uploadHint: "Klicken zum Auswählen (JPG, PNG, WebP • max. 5 MB)",
    submitBtn: "Bewertung veröffentlichen",
    successMsg: "Vielen Dank! Ihre Bewertung wurde veröffentlicht.",
  },
  fr: {
    eyebrow: "Partagez Votre Expérience",
    heading: "Avis Clients & Photos de Chantiers",
    subtitle:
      "Publiez votre avis avec les photos de votre projet pour guider les propriétaires à Manchester et dans le Cheshire.",
    recentHeading: "Avis Clients Publiés",
    emptyState: "Soyez le premier à partager votre avis et vos photos ci-dessous.",
    formTitle: "Rédiger un Avis",
    nameLabel: "Votre Nom *",
    namePlaceholder: "ex. Claire Henderson",
    locationLabel: "Ville / Quartier",
    locationPlaceholder: "ex. Didsbury, Manchester",
    projectLabel: "Type de Projet",
    projectPlaceholder: "ex. Extension & Cuisine",
    ratingLabel: "Note par Étoiles *",
    messageLabel: "Votre Message *",
    messagePlaceholder:
      "Partagez votre retour sur la qualité, les délais et les finitions...",
    photosLabel: "Ajouter des Photos (Optionnel, jusqu'à 4 images)",
    uploadHint: "Cliquez pour choisir des photos (JPG, PNG, WebP • max 5 Mo)",
    submitBtn: "Publier l'Avis",
    successMsg: "Merci ! Votre avis a été publié.",
  },
  ar: {
    eyebrow: "شاركنا تجربتك",
    heading: "تقييمات العملاء وصور المشاريع",
    subtitle:
      "أضف تقييمك بالنجوم مع صور مشروعك لمساعدة العملاء في مانشستر وتشيشير على اختيارنا بثقة.",
    recentHeading: "أحدث تقييمات العملاء",
    emptyState: "كن أول من يشارك تقييمه وصور مشروعه أدناه.",
    formTitle: "أضف تقييمك",
    nameLabel: "الاسم الكامل *",
    namePlaceholder: "مثال: طارق محمود",
    locationLabel: "المنطقة / المدينة",
    locationPlaceholder: "مثال: ديدسبوري، مانشستر",
    projectLabel: "نوع المشروع",
    projectPlaceholder: "مثال: توسعة خلفية وتجديد مطبخ",
    ratingLabel: "التقييم بالنجوم *",
    messageLabel: "رسالة التقييم *",
    messagePlaceholder:
      "حدثنا عن جودة التنفيذ، الالتزام بالمواعيد، ومستوى التشطيب...",
    photosLabel: "رفع صور المشروع (اختياري، حتى 4 صور)",
    uploadHint: "انقر لاختيار الصور (JPG, PNG, WebP • بحد أقصى 5MB للصورة)",
    submitBtn: "نشر التقييم",
    successMsg: "شكراً لك! تم نشر تقييمك بنجاح.",
  },
} as const;

export function ReviewsInteractiveSection() {
  const { locale } = useLanguage();
  const copy = COPY[locale];

  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => r.json())
      .then((data) => {
        if (data.ok && Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {});
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []).slice(0, 4);
    setFiles(selected);
    const urls = selected.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("rating", String(rating));
    formData.delete("photos");
    files.forEach((f) => formData.append("photos", f));

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to publish review.");
      }

      if (data.review) {
        setReviews((prev) => [data.review, ...prev]);
      }
      setSuccess(true);
      form.reset();
      setFiles([]);
      setPreviews([]);
      setRating(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="write-review"
      className="relative bg-white text-[#0a192f] py-24 border-t border-[#0a192f]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
            {copy.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0a192f]">
            {copy.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Review Form */}
          <div className="lg:col-span-5 rounded-3xl border border-[#0a192f]/10 bg-[#f7f5f0] p-7 sm:p-8 shadow-sm">
            <h3 className="font-display text-2xl font-bold text-[#0a192f] mb-6">
              {copy.formTitle}
            </h3>

            {success && (
              <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{copy.successMsg}</span>
              </div>
            )}

            {error && (
              <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-50 px-4 py-3 text-xs text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                  {copy.nameLabel}
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder={copy.namePlaceholder}
                  className="w-full rounded-xl border border-[#0a192f]/15 bg-white px-4 py-3 text-sm text-[#0a192f] focus:border-[#e5a93c] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                    {copy.locationLabel}
                  </label>
                  <input
                    name="location"
                    type="text"
                    placeholder={copy.locationPlaceholder}
                    className="w-full rounded-xl border border-[#0a192f]/15 bg-white px-4 py-3 text-sm text-[#0a192f] focus:border-[#e5a93c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                    {copy.projectLabel}
                  </label>
                  <input
                    name="project"
                    type="text"
                    placeholder={copy.projectPlaceholder}
                    className="w-full rounded-xl border border-[#0a192f]/15 bg-white px-4 py-3 text-sm text-[#0a192f] focus:border-[#e5a93c] focus:outline-none"
                  />
                </div>
              </div>

              {/* Interactive Star Rating */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                  {copy.ratingLabel}
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = (hoverRating || rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`${star} stars`}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star
                          className={cn(
                            "h-7 w-7 transition-colors",
                            active
                              ? "fill-[#e5a93c] text-[#e5a93c]"
                              : "text-[#cbd5e1]"
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                  {copy.messageLabel}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder={copy.messagePlaceholder}
                  className="w-full rounded-xl border border-[#0a192f]/15 bg-white px-4 py-3 text-sm text-[#0a192f] focus:border-[#e5a93c] focus:outline-none"
                />
              </div>

              {/* Multi-Photo Upload */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#334155] mb-2">
                  {copy.photosLabel}
                </label>
                <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#0a192f]/25 bg-white px-4 py-5 text-center cursor-pointer hover:border-[#e5a93c] transition-colors">
                  <Upload className="h-5 w-5 text-[#c98a1e]" />
                  <span className="text-xs text-[#475569]">{copy.uploadHint}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                {previews.length > 0 && (
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {previews.map((src, i) => (
                      <div
                        key={src}
                        className="relative aspect-square overflow-hidden rounded-xl border border-[#0a192f]/15"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`Upload preview ${i + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeFile(i)}
                          aria-label="Remove photo"
                          className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0a192f] px-6 py-4 text-sm font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-colors cursor-pointer disabled:opacity-60"
              >
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {copy.submitBtn}
              </button>
            </form>
          </div>

          {/* Published Reviews Feed */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-2xl font-bold text-[#0a192f]">
              {copy.recentHeading} ({reviews.length})
            </h3>

            {reviews.length === 0 ? (
              <div className="rounded-3xl border border-[#0a192f]/10 bg-[#f7f5f0] p-10 text-center text-sm text-[#475569]">
                {copy.emptyState}
              </div>
            ) : (
              <div className="space-y-5">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-3xl border border-[#0a192f]/10 bg-[#f7f5f0] p-6 sm:p-7 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-lg font-bold text-[#0a192f]">
                          {rev.name}
                        </p>
                        <p className="text-xs font-medium text-[#c98a1e]">
                          {rev.project}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-[#e5a93c] text-[#e5a93c]"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#334155]">
                      &ldquo;{rev.message}&rdquo;
                    </p>

                    {rev.photos && rev.photos.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                        {rev.photos.map((photo, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setLightboxSrc(photo)}
                            className="relative aspect-square overflow-hidden rounded-2xl border border-[#0a192f]/10 cursor-pointer group"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo}
                              alt={`${rev.name} project ${idx + 1}`}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-[#0a192f]/10 text-[11px] font-mono text-[#64748b]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#c98a1e]" />
                        {rev.location}
                      </span>
                      <span>
                        {new Date(rev.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Photo Lightbox */}
      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxSrc}
            alt="Client review photo"
            className="max-h-[85vh] max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </section>
  );
}

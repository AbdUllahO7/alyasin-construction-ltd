import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, ShieldCheck, Phone, ArrowLeft, ArrowUpRight } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} Manchester & UK`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | ${COMPANY.legalName}`,
      description: service.shortDescription,
      images: [service.heroImage],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`${service.category} Discipline`}
        title={service.title}
        description={service.shortDescription}
        breadcrumb={service.title}
      />

      <section className="bg-[#070709] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/60 hover:text-[#d4a253] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Architectural Scope &amp; Engineering Overview
                </h2>
                <p className="text-base leading-relaxed text-white/75">
                  {service.overview}
                </p>
              </div>

              {/* Gallery Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.galleryImages.map((img, i) => (
                  <div
                    key={img}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
                  >
                    <Image
                      src={img}
                      alt={`${service.title} site example ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Specification Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl glass-panel p-8 space-y-6">
                <h3 className="font-display text-xl font-bold text-white">
                  Included Deliverables
                </h3>
                <ul className="space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                      <CheckCircle2 className="h-4 w-4 text-[#d4a253] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="rounded-2xl bg-white/[0.03] p-4 border border-white/10">
                    <Clock className="h-4 w-4 text-[#d4a253] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Typical Timeline
                    </p>
                    <p className="font-display text-sm font-bold text-white mt-0.5">
                      {service.timeline}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.03] p-4 border border-white/10">
                    <ShieldCheck className="h-4 w-4 text-[#d4a253] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Warranty
                    </p>
                    <p className="font-display text-sm font-bold text-white mt-0.5">
                      {service.guarantee}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4a253] to-[#e27d2d] py-4 text-sm font-semibold text-[#070709] hover:brightness-110 transition-all"
                  >
                    <Phone className="h-4 w-4" />
                    Call {COMPANY.phone}
                  </a>
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 py-4 text-sm font-medium text-white hover:border-[#d4a253] transition-colors"
                  >
                    Request Fixed-Price Quote
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Related Services */}
              <div className="rounded-3xl border border-white/10 bg-[#111216] p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#d4a253] mb-4">
                  Complementary Services
                </p>
                <div className="space-y-3">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}`}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-white/80 hover:border-[#d4a253]/50 hover:text-[#d4a253] transition-colors"
                    >
                      <span>{rel.title}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}

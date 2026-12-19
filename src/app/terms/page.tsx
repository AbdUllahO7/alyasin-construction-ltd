import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Standard Terms and Conditions of Business for ${COMPANY.legalName} (Company No. ${COMPANY.companyNumber}).`,
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Commercial Governance"
        title="Terms & Conditions"
        description={`Standard terms governing quotations, construction contracts, stage payments, and structural warranties for ${COMPANY.legalName}.`}
        breadcrumb="Terms"
      />

      <section className="bg-[#070709] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-white/75">
          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              1. Company Status
            </h2>
            <p>
              All works are contracted with <strong>{COMPANY.legalName}</strong>{" "}
              (Company Number {COMPANY.companyNumber}, incorporated in England and
              Wales at {COMPANY.registrar}). Registered office: {COMPANY.address.full}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              2. Quotations &amp; Scope of Works
            </h2>
            <p>
              Written quotations remain valid for 30 calendar days from issue and are
              based on an on-site structural and architectural inspection. Any
              client-requested variations are priced and approved in writing prior to
              execution.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              3. Stage Payments &amp; Building Control
            </h2>
            <p>
              Projects operate on transparent milestone stage payments linked to
              verifiable site progress (e.g., foundation pour, structural steelwork,
              first fix, plastering, and practical completion). Statutory Building
              Control inspections are coordinated where applicable.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              4. Warranties &amp; Governing Law
            </h2>
            <p>
              Structural building works carry our written 10-year workmanship
              guarantee, subject to standard maintenance. These terms are governed by
              the laws of England and Wales.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

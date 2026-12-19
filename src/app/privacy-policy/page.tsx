import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `UK GDPR Privacy Policy for ${COMPANY.legalName} (Company No. ${COMPANY.companyNumber}).`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & UK GDPR Compliance"
        title="Privacy Policy"
        description={`How ${COMPANY.legalName} collects, uses, and protects your personal data under the UK General Data Protection Regulation (UK GDPR) and Data Protection Act 2018.`}
        breadcrumb="Privacy Policy"
      />

      <section className="bg-[#070709] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-white/75">
          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              1. Data Controller Information
            </h2>
            <p>
              This website is operated by <strong>{COMPANY.legalName}</strong>, a
              private limited company registered in {COMPANY.jurisdiction} under
              Company Number <strong>{COMPANY.companyNumber}</strong>, with registered
              office at {COMPANY.address.full}. Telephone: {COMPANY.phone}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              2. Information We Collect
            </h2>
            <p>
              When you request a site survey or quotation, we collect your name,
              telephone number, property postcode, and project description solely for
              the purpose of preparing estimates, scheduling site visits, and
              delivering contracted construction services.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              3. Lawful Basis &amp; Retention
            </h2>
            <p>
              We process enquiry data on the basis of legitimate interest and
              pre-contractual steps. Project records, structural guarantees, and
              Building Control documentation are retained in accordance with UK
              statutory and insurance obligations. We never sell or rent your data to
              third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              4. Your UK GDPR Rights
            </h2>
            <p>
              You have the right to request access, rectification, or erasure of your
              personal data at any time by calling {COMPANY.phone} or writing to{" "}
              {COMPANY.address.full}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

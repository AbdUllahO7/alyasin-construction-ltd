import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: `Standard Terms and Conditions of Business for ${COMPANY.legalName} (Company No. ${COMPANY.companyNumber}).`,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPageView type="terms" />;
}

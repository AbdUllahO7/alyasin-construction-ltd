import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { LegalPageView } from "@/components/legal/LegalPageView";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Standard Terms and Conditions of Business for ${COMPANY.legalName} (Company No. ${COMPANY.companyNumber}).`,
};

export default function TermsPage() {
  return <LegalPageView type="terms" />;
}

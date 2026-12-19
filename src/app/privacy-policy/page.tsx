import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { LegalPageView } from "@/components/legal/LegalPageView";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `UK GDPR Privacy Policy for ${COMPANY.legalName} (Company No. ${COMPANY.companyNumber}).`,
};

export default function PrivacyPolicyPage() {
  return <LegalPageView type="privacy" />;
}

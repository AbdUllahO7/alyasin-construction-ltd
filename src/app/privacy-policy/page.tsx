import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy (UK GDPR)",
  description: `UK GDPR Privacy Policy for ${COMPANY.legalName}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPageView type="privacy" />;
}

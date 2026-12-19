import { NextResponse } from "next/server";
import { COMPANY } from "@/data/company";

interface ContactPayload {
  name?: string;
  phone?: string;
  postcode?: string;
  service?: string;
  details?: string;
  locale?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const postcode = (body.postcode ?? "").trim();
    const service = (body.service ?? "").trim();
    const details = (body.details ?? "").trim();

    if (!name || !phone || !postcode || !service) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const whatsappText = [
      `*New Site Survey Request — ${COMPANY.legalName}*`,
      `• *Name:* ${name}`,
      `• *Phone:* ${phone}`,
      `• *Postcode:* ${postcode}`,
      `• *Service:* ${service}`,
      details ? `• *Details:* ${details}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `${COMPANY.whatsappHref}?text=${encodeURIComponent(
      whatsappText
    )}`;

    const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      `Site Survey Request: ${service} (${postcode})`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nPostcode: ${postcode}\nService: ${service}\n\nDetails:\n${details || "N/A"}`
    )}`;

    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "ALYASIN Website <onboarding@resend.dev>",
          to: [COMPANY.email],
          subject: `New Quote Request: ${service} — ${postcode}`,
          text: `Name: ${name}\nPhone: ${phone}\nPostcode: ${postcode}\nService: ${service}\n\nDetails:\n${details || "N/A"}`,
        }),
      });
      emailSent = emailRes.ok;
    }

    return NextResponse.json({
      ok: true,
      emailSent,
      whatsappUrl,
      mailtoUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

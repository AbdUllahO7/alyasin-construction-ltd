import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export interface ReviewRecord {
  id: string;
  name: string;
  location: string;
  project: string;
  rating: number;
  message: string;
  photos: string[];
  created_at: string;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const STORAGE_BUCKET = process.env.SUPABASE_REVIEWS_BUCKET || "review-photos";

function getSupabaseHeaders(key: string, extra?: Record<string, string>) {
  const headers: Record<string, string> = {
    apikey: key,
    ...extra,
  };
  if (key.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_REVIEWS_FILE = path.join(LOCAL_DATA_DIR, "reviews-local.json");
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads", "reviews");

async function readLocalReviews(): Promise<ReviewRecord[]> {
  try {
    const raw = await fs.readFile(LOCAL_REVIEWS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalReviews(reviews: ReviewRecord[]): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_REVIEWS_FILE, JSON.stringify(reviews, null, 2), "utf8");
}

export async function GET() {
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/reviews?approved=eq.true&order=created_at.desc&limit=50`,
        {
          headers: getSupabaseHeaders(SUPABASE_KEY),
          cache: "no-store",
        }
      );

      if (res.ok) {
        const data = (await res.json()) as ReviewRecord[];
        return NextResponse.json({ ok: true, source: "supabase", reviews: data });
      }
    } catch {
      // Fallback gracefully below
    }
  }

  const localReviews = await readLocalReviews();
  return NextResponse.json({
    ok: true,
    source: "local",
    reviews: localReviews,
  });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = String(formData.get("name") ?? "").trim();
    const location = String(formData.get("location") ?? "Greater Manchester").trim();
    const project = String(formData.get("project") ?? "Property Renovation").trim();
    const message = String(formData.get("message") ?? "").trim();
    const rating = Math.min(5, Math.max(1, Number(formData.get("rating") ?? 5)));

    if (!name || !message) {
      return NextResponse.json(
        { ok: false, error: "Name and review message are required." },
        { status: 400 }
      );
    }

    const files = formData
      .getAll("photos")
      .filter((item): item is File => item instanceof File && item.size > 0)
      .slice(0, 4);

    const uploadedUrls: string[] = [];

    if (SUPABASE_URL && SUPABASE_KEY) {
      for (const file of files) {
        if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
          continue;
        }
        const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
        const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const bytes = await file.arrayBuffer();

        const uploadRes = await fetch(
          `${SUPABASE_URL}/storage/v1/object/${STORAGE_BUCKET}/${filePath}`,
          {
            method: "POST",
            headers: getSupabaseHeaders(SUPABASE_KEY, {
              "Content-Type": file.type,
              "x-upsert": "true",
            }),
            body: bytes,
          }
        );

        if (uploadRes.ok) {
          uploadedUrls.push(
            `${SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${filePath}`
          );
        }
      }

      const insertRes = await fetch(`${SUPABASE_URL}/rest/v1/reviews`, {
        method: "POST",
        headers: getSupabaseHeaders(SUPABASE_KEY, {
          "Content-Type": "application/json",
          Prefer: "return=representation",
        }),
        body: JSON.stringify({
          name,
          location,
          project,
          rating,
          message,
          photos: uploadedUrls,
          approved: true,
        }),
      });

      if (!insertRes.ok) {
        const errText = await insertRes.text();
        return NextResponse.json(
          { ok: false, error: `Supabase error: ${errText}` },
          { status: 500 }
        );
      }

      const [created] = (await insertRes.json()) as ReviewRecord[];
      return NextResponse.json({
        ok: true,
        source: "supabase",
        review: created,
      });
    }

    if (process.env.VERCEL === "1") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Database not configured for Production. Enable Production environment on NEXT_PUBLIC_SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY in Vercel Settings.",
        },
        { status: 503 }
      );
    }

    // Local persistent disk fallback (survives server restarts on your Mac)
    await fs.mkdir(LOCAL_UPLOADS_DIR, { recursive: true });
    for (const file of files) {
      if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) continue;
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const diskPath = path.join(LOCAL_UPLOADS_DIR, fileName);
      await fs.writeFile(diskPath, Buffer.from(await file.arrayBuffer()));
      uploadedUrls.push(`/uploads/reviews/${fileName}`);
    }

    const localReview: ReviewRecord = {
      id: `rev-${Date.now()}`,
      name,
      location,
      project,
      rating,
      message,
      photos: uploadedUrls,
      created_at: new Date().toISOString(),
    };

    const existing = await readLocalReviews();
    existing.unshift(localReview);
    await writeLocalReviews(existing);

    return NextResponse.json({
      ok: true,
      source: "local",
      review: localReview,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Could not submit review.";
    return NextResponse.json(
      { ok: false, error: msg },
      { status: 500 }
    );
  }
}

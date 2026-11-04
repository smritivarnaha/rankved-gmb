import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

const MAX_MEM_ENTRIES = 80;
const thumbCache = new Map<string, Uint8Array>();

function isAllowedStorageUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    const configuredHost = process.env.NEXT_PUBLIC_SUPABASE_URL
      ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname.toLowerCase()
      : "";
    const validHost =
      host.endsWith(".supabase.co") ||
      host.endsWith(".supabase.in") ||
      (configuredHost !== "" && host === configuredHost);
    return validHost && parsed.pathname.startsWith("/storage/v1/object/public/");
  } catch {
    return false;
  }
}

const IMMUTABLE_HEADERS = {
  "Content-Type": "image/webp",
  "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
};

// GET /api/posts/thumb?url=https://...supabase.co/storage/v1/object/public/post-images/...
export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get("url") || "";
  if (!rawUrl || !isAllowedStorageUrl(rawUrl)) {
    return new NextResponse("Invalid image URL", { status: 400 });
  }

  const cached = thumbCache.get(rawUrl);
  if (cached) {
    return new NextResponse(cached as unknown as BodyInit, {
      status: 200,
      headers: IMMUTABLE_HEADERS,
    });
  }

  try {
    const upstream = await fetch(rawUrl);
    if (!upstream.ok) {
      return NextResponse.redirect(rawUrl, 302);
    }

    const inputBuffer = Buffer.from(await upstream.arrayBuffer());
    const webpBuffer = await sharp(inputBuffer)
      .rotate()
      .resize({
        width: 480,
        height: 480,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toBuffer();

    const bytes = new Uint8Array(webpBuffer);
    if (thumbCache.size >= MAX_MEM_ENTRIES) {
      const oldest = thumbCache.keys().next().value;
      if (oldest) thumbCache.delete(oldest);
    }
    thumbCache.set(rawUrl, bytes);

    return new NextResponse(bytes as unknown as BodyInit, {
      status: 200,
      headers: IMMUTABLE_HEADERS,
    });
  } catch (err) {
    console.error("[PostThumb] Thumbnail generation fallback:", err);
    return NextResponse.redirect(rawUrl, 302);
  }
}

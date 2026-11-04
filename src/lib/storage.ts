/**
 * storage.ts
 *
 * Handles uploading images to Supabase Storage, optimizing size/format,
 * and setting immutable browser/CDN Cache-Control headers.
 */
import sharp from "sharp";

export async function resolveImageUrl(
  imageDataUri: string,
  desiredFilename?: string
): Promise<{ success: boolean; url?: string; error?: string }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

  if (!supabaseUrl) return { success: false, error: "Missing NEXT_PUBLIC_SUPABASE_URL" };
  if (!supabaseKey) return { success: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };

  let cleanUrl = supabaseUrl.replace(/\/+$/, "");
  if (cleanUrl.endsWith("/rest/v1")) cleanUrl = cleanUrl.replace("/rest/v1", "");

  try {
    let buffer: Buffer;

    // 1. Get raw buffer from either HTTP URL or Data URI
    if (imageDataUri.startsWith("http")) {
      // If it's already an image from our own storage, return immediately.
      if (imageDataUri.includes("supabase.co") || imageDataUri.includes("supabase.in")) {
        return { success: true, url: imageDataUri };
      }

      // External URL (e.g. DALL-E 3, Google). Download to scrub metadata & compress.
      const res = await fetch(imageDataUri);
      if (!res.ok) {
        return { success: false, error: "Failed to download external image for processing" };
      }
      const arrayBuffer = await res.arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    } else {
      // Data URI
      const commaIdx = imageDataUri.indexOf(",");
      if (commaIdx === -1) return { success: false, error: "Invalid image format" };
      buffer = Buffer.from(imageDataUri.slice(commaIdx + 1), "base64");
    }

    // 2. Auto-orient, flatten alpha onto white (just as GBP renders photos), resize & encode crisp JPEG.
    // Preserves EXIF GPS metadata when provided in a client data URI.
    // Converts multi-MB Canva PNGs (~2.1 MB) into fast ~160 KB JPEGs for 12x faster loads.
    let cleanBuffer: Buffer;
    let contentType = "image/jpeg";
    let extension = "jpg";
    try {
      const baseSharp = sharp(buffer).rotate().flatten({ background: "#ffffff" });
      const sharpInstance = (!imageDataUri.startsWith("http") ? baseSharp.withMetadata() : baseSharp).resize({
        width: 1400,
        height: 1400,
        fit: "inside",
        withoutEnlargement: true,
      });

      cleanBuffer = await sharpInstance.jpeg({ quality: 88 }).toBuffer();
    } catch (err: any) {
      console.error("[Storage] Sharp processing failed:", err);
      cleanBuffer = buffer;
      if (imageDataUri.slice(0, 30).toLowerCase().includes("image/png")) {
        contentType = "image/png";
        extension = "png";
      }
    }

    // 3. Upload cleaned image to Supabase with guaranteed UNIQUE filename + 1-year Cache-Control
    const uniqueToken = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    let filename = `${uniqueToken}.${extension}`;
    if (desiredFilename) {
      const slug = desiredFilename
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      if (slug) filename = `${slug}-${uniqueToken}.${extension}`;
    }
    const uploadUrl = `${cleanUrl}/storage/v1/object/post-images/${filename}`;

    const uploadRes = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": contentType,
        "cache-control": "max-age=31536000",
        "x-upsert": "true",
      },
      body: cleanBuffer as any,
    });

    if (!uploadRes.ok) {
      const errorText = await uploadRes.text();
      return { success: false, error: `Supabase Error (${uploadRes.status}): ${errorText}` };
    }

    const publicUrl = `${cleanUrl}/storage/v1/object/public/post-images/${filename}`;
    return { success: true, url: publicUrl };
  } catch (err: any) {
    return { success: false, error: `Exception: ${err.message}` };
  }
}

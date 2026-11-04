/**
 * storage.ts
 *
 * Handles uploading images to Supabase Storage, optimizing size/format,
 * setting immutable browser/CDN Cache-Control headers, and cleaning up
 * old published post images.
 */
import sharp from "sharp";
import prisma from "./prisma";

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

export interface StorageCleanupResult {
  cutoffDate: string;
  publishedPostsCleared: number;
  storageFilesDeleted: number;
  freedMB: number;
  errors: string[];
}

/**
 * Deletes image data older than `monthsOld` ONLY for PUBLISHED posts
 * (and unreferenced orphan files in `post-images` older than `monthsOld`
 * that do NOT belong to any DRAFT, SCHEDULED, PENDING_APPROVAL, PUBLISHING, or FAILED post).
 */
export async function cleanupOldPublishedImages(monthsOld = 2): Promise<StorageCleanupResult> {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - monthsOld);

  const errors: string[] = [];
  let publishedPostsCleared = 0;
  let storageFilesDeleted = 0;
  let freedBytes = 0;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;
  let cleanUrl = (supabaseUrl || "").replace(/\/+$/, "");
  if (cleanUrl.endsWith("/rest/v1")) cleanUrl = cleanUrl.replace("/rest/v1", "");

  // 1. Find Supabase storage objects in 'post-images' older than cutoff that are ONLY linked to old PUBLISHED posts or completely orphaned.
  // Strictly excludes any object referenced by DRAFT, SCHEDULED, PENDING_APPROVAL, PUBLISHING, FAILED, recent PUBLISHED posts, Locations, or MediaAssets.
  if (cleanUrl && supabaseKey) {
    try {
      const eligibleObjects = await prisma.$queryRawUnsafe<{ name: string; size_bytes: bigint | number }[]>(
        `SELECT s.name, COALESCE((s.metadata->>'size')::bigint, 0) AS size_bytes
         FROM storage.objects s
         WHERE s.bucket_id = 'post-images'
           AND s.created_at < $1
           AND NOT EXISTS (
             SELECT 1 FROM public."Post" p
             WHERE p."mediaUrl" IS NOT NULL
               AND p."mediaUrl" LIKE '%' || s.name
               AND p.status <> 'PUBLISHED'
           )
           AND NOT EXISTS (
             SELECT 1 FROM public."Post" p2
             WHERE p2."mediaUrl" IS NOT NULL
               AND p2."mediaUrl" LIKE '%' || s.name
               AND p2.status = 'PUBLISHED'
               AND COALESCE(p2."publishedAt", p2."createdAt") >= $1
           )
           AND NOT EXISTS (
             SELECT 1 FROM public."Location" l
             WHERE l."logoUrl" IS NOT NULL AND l."logoUrl" LIKE '%' || s.name
           )
           AND NOT EXISTS (
             SELECT 1 FROM public."MediaAsset" m
             WHERE m."url" IS NOT NULL AND m."url" LIKE '%' || s.name
           )`,
        cutoff
      );

      // Delete in chunks of 50 via Supabase Storage batch delete endpoint
      const chunkSize = 50;
      for (let i = 0; i < eligibleObjects.length; i += chunkSize) {
        const chunk = eligibleObjects.slice(i, i + chunkSize);
        const prefixes = chunk.map((o) => o.name);

        const delRes = await fetch(`${cleanUrl}/storage/v1/object/post-images`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${supabaseKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ prefixes }),
        });

        if (delRes.ok) {
          storageFilesDeleted += chunk.length;
          for (const item of chunk) {
            freedBytes += Number(item.size_bytes || 0);
          }
        } else {
          // Fallback: parallel per-object DELETE (10 at a time)
          const subChunkSize = 10;
          for (let j = 0; j < chunk.length; j += subChunkSize) {
            const sub = chunk.slice(j, j + subChunkSize);
            await Promise.all(
              sub.map(async (item) => {
                const encodedPath = item.name
                  .split("/")
                  .map((seg) => encodeURIComponent(seg))
                  .join("/");
                const singleRes = await fetch(`${cleanUrl}/storage/v1/object/post-images/${encodedPath}`, {
                  method: "DELETE",
                  headers: { Authorization: `Bearer ${supabaseKey}` },
                });
                if (singleRes.ok) {
                  storageFilesDeleted += 1;
                  freedBytes += Number(item.size_bytes || 0);
                } else {
                  const t = await singleRes.text().catch(() => "");
                  errors.push(`Delete ${item.name} failed (${singleRes.status}): ${t.slice(0, 100)}`);
                }
              })
            );
          }
        }
      }
    } catch (err: any) {
      errors.push(`Storage query/delete error: ${err.message}`);
    }
  } else {
    errors.push("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY for bucket file deletion");
  }

  // 2. Clear mediaUrl ONLY on PUBLISHED posts older than cutoff (includes inline Base64 data: URIs and old URLs).
  // DRAFT, SCHEDULED, PENDING_APPROVAL, PUBLISHING, and FAILED posts are NEVER touched.
  try {
    const oldPublishedPosts = await prisma.post.findMany({
      where: {
        status: "PUBLISHED",
        mediaUrl: { not: null },
        OR: [
          { publishedAt: { lt: cutoff } },
          { publishedAt: null, createdAt: { lt: cutoff } },
        ],
      },
      select: { id: true, mediaUrl: true },
    });

    if (oldPublishedPosts.length > 0) {
      for (const p of oldPublishedPosts) {
        if (p.mediaUrl?.startsWith("data:")) {
          freedBytes += Buffer.byteLength(p.mediaUrl, "utf8");
        }
      }

      const updateRes = await prisma.post.updateMany({
        where: {
          id: { in: oldPublishedPosts.map((p) => p.id) },
          status: "PUBLISHED",
        },
        data: { mediaUrl: null },
      });
      publishedPostsCleared = updateRes.count;
    }
  } catch (err: any) {
    errors.push(`Post mediaUrl cleanup error: ${err.message}`);
  }

  return {
    cutoffDate: cutoff.toISOString(),
    publishedPostsCleared,
    storageFilesDeleted,
    freedMB: Math.round((freedBytes / (1024 * 1024)) * 100) / 100,
    errors,
  };
}


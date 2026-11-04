import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import prisma from "@/lib/prisma";

// GET /api/posts/[id]/image — serves legacy Base64 data: mediaUrl posts as cached binary WebP
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id },
    select: { mediaUrl: true },
  });

  if (!post?.mediaUrl) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (post.mediaUrl.startsWith("http")) {
    return NextResponse.redirect(post.mediaUrl, 302);
  }

  const commaIdx = post.mediaUrl.indexOf(",");
  if (!post.mediaUrl.startsWith("data:") || commaIdx === -1) {
    return new NextResponse("Invalid media", { status: 400 });
  }

  try {
    const rawBuffer = Buffer.from(post.mediaUrl.slice(commaIdx + 1), "base64");
    const webpBuffer = await sharp(rawBuffer)
      .rotate()
      .resize({ width: 960, height: 960, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();

    return new NextResponse(new Uint8Array(webpBuffer) as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      },
    });
  } catch {
    const header = post.mediaUrl.slice(5, commaIdx);
    const mime = header.split(";")[0] || "image/jpeg";
    const rawBuffer = Buffer.from(post.mediaUrl.slice(commaIdx + 1), "base64");
    return new NextResponse(new Uint8Array(rawBuffer) as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": mime,
        "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      },
    });
  }
}

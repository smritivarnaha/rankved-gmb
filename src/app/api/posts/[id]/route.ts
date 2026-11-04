import { NextResponse, NextRequest } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getPostById, updatePost, deletePost } from "@/lib/post-store";
import { publishToGBP } from "@/lib/gbp-publisher";
import { getGoogleAccessTokenForLocation } from "@/lib/google-token";
import { notifyAdmin, getTemplate } from "@/lib/notifications";
import prisma from "@/lib/prisma";

// GET /api/posts/[id] — get a single post
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const post = await getPostById(id);
  if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });

  return NextResponse.json({ data: post });
}

// PUT /api/posts/[id] — update a post
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();

    // Guard: block re-publishing already-published or currently-publishing posts (lightweight select)
    const existing = await prisma.post.findUnique({
      where: { id },
      select: { id: true, status: true, locationId: true, focusKeyword: true, mediaUrl: true },
    });
    if (!existing) return NextResponse.json({ error: "Post not found" }, { status: 404 });
    
    if (existing.status === "PUBLISHED" && body.status === "PUBLISHED") {
      return NextResponse.json({ error: "This post has already been published. To edit it, use Google Business Manager directly." }, { status: 409 });
    }

    if (existing.status === "PUBLISHING" && body.status === "PUBLISHED") {
      return NextResponse.json({ error: "This post is currently being published. Please wait a moment." }, { status: 409 });
    }

    const requestedStatus = body.status;
    // If publishing now, we use "PUBLISHING" as an intermediate locking status
    const initialStatus = requestedStatus === "PUBLISHED" ? "PUBLISHING" : requestedStatus;

    const profileId = body.profileId || body.locationId || existing.locationId;
    const imageUrl = body.imageUrl !== undefined ? body.imageUrl : body.mediaUrl;

    const post = await updatePost(
      id,
      {
        profileId,
        profileName: body.profileName,
        clientName: body.clientName,
        summary: body.summary,
        focusKeyword: body.focusKeyword,
        topicType: body.topicType,
        ctaType: body.ctaType,
        ctaUrl: body.ctaUrl,
        imageUrl: imageUrl,
        geoLat: body.geoLat,
        geoLng: body.geoLng,
        eventTitle: body.eventTitle,
        eventStart: body.eventStart,
        eventEnd: body.eventEnd,
        status: initialStatus,
        scheduledAt: body.scheduledAt,
      },
      existing.focusKeyword
    );

    if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });

    // If user requested PUBLISH NOW — start background process
    if (requestedStatus === "PUBLISHED") {
      const accessToken = await getGoogleAccessTokenForLocation(profileId);
      if (!accessToken) {
        const updatedPost = await updatePost(id, { status: "FAILED", failureReason: "No Google access token. Please reconnect in Settings.", publishedAt: null });
        return NextResponse.json({ data: updatedPost, message: "Publish failed: No Google access token" }, { status: 400 });
      } else {
        try {
          const rawOrResolvedImage =
            post.imageUrl && post.imageUrl.startsWith("/api/posts/")
              ? existing.mediaUrl || null
              : post.imageUrl || null;
          const result = await publishToGBP({
            post,
            accessToken,
            imageDataUri: rawOrResolvedImage,
          });

          if (result.success) {
            const updatedPost = await updatePost(id, {
              status: "PUBLISHED",
              publishedAt: new Date().toISOString(),
              gbpPostName: result.gbpPostName || undefined,
            });
            getTemplate("SUCCESS", post).then(t => notifyAdmin(t)).catch(console.error);
            return NextResponse.json({ data: updatedPost, message: "Published successfully" });
          } else {
            const updatedPost = await updatePost(id, { status: "FAILED", failureReason: result.error || "GBP publish failed", publishedAt: null });
            getTemplate("FAILURE", { ...post, error: result.error }).then(t => notifyAdmin(t)).catch(console.error);
            return NextResponse.json({ data: updatedPost, message: "Publish failed: " + (result.error || "Unknown error") }, { status: 400 });
          }
        } catch (bgErr) {
          console.error("[Publish] Failed:", bgErr);
          const updatedPost = await updatePost(id, { status: "FAILED", failureReason: "Unexpected server error during publish.", publishedAt: null });
          return NextResponse.json({ data: updatedPost, message: "Publish failed: Unexpected server error" }, { status: 500 });
        }
      }
    }

    return NextResponse.json({ data: post });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

// DELETE /api/posts/[id] — delete a single post by path param
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const role = (session as any)?.user?.role;
  const allowedRoles = ["SUPER_ADMIN", "AGENCY_OWNER", "TEAM_MEMBER"];
  if (!allowedRoles.includes(role)) {
    return NextResponse.json({ error: "You do not have permission to delete posts." }, { status: 403 });
  }

  const success = await deletePost(id);
  if (!success) return NextResponse.json({ error: "Post not found or already deleted." }, { status: 404 });
  return NextResponse.json({ success: true });
}

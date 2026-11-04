/**
 * post-store.ts
 *
 * Replaced from file-system JSON to Prisma DB to support
 * read-only serverless environments (Vercel, etc.)
 */

import prisma from "./prisma";
import { resolveImageUrl } from "./storage";

export interface PostData {
  id: string;
  profileId: string;      // maps to locationId in Prisma
  profileName: string;
  clientName: string;
  summary: string;
  focusKeyword?: string | null;
  topicType: string;
  ctaType: string;
  ctaUrl: string;
  imageUrl: string | null;
  geoLat: string;
  geoLng: string;
  eventTitle: string;
  eventStart: string;
  eventEnd: string;
  status: "DRAFT" | "SCHEDULED" | "PUBLISHED" | "FAILED" | "PUBLISHING";
  scheduledAt: string | null;
  publishedAt: string | null;
  gbpPostName?: string | null;
  failureReason?: string | null;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

function mapPost(p: any, stripInlineData = true): PostData {
  let imageUrl: string | null = p.mediaUrl || null;
  if (stripInlineData && imageUrl && imageUrl.startsWith("data:")) {
    imageUrl = `/api/posts/${p.id}/image?v=${p.updatedAt?.getTime?.() || 1}`;
  }

  return {
    id: p.id,
    profileId: p.locationId,
    profileName: p.location?.name || "",
    clientName: p.location?.client?.name || "",
    summary: p.summary,
    focusKeyword: p.focusKeyword || null,
    topicType: p.topicType || "STANDARD",
    ctaType: p.ctaType || "",
    ctaUrl: p.ctaUrl || "",
    imageUrl,
    geoLat: "",
    geoLng: "",
    eventTitle: p.eventTitle || "",
    eventStart: p.eventStartDate?.toISOString() || "",
    eventEnd: p.eventEndDate?.toISOString() || "",
    status: p.status as PostData["status"],
    scheduledAt: p.scheduledAt?.toISOString() || null,
    publishedAt: p.publishedAt?.toISOString() || null,
    gbpPostName: p.gbpPostName || null,
    failureReason: p.failureReason || null,
    createdBy: p.user?.email || "",
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

const POST_INCLUDE = {
  location: {
    select: {
      name: true,
      client: { select: { name: true } },
    },
  },
  user: {
    select: {
      email: true,
    },
  },
} as const;

function buildAccessFilter(userId: string, role: string, ownerId?: string) {
  const targetUserId = ownerId || userId;
  if (role === "SUPER_ADMIN") return {};
  if (role === "AGENCY_OWNER" || (role === "TEAM_MEMBER" && ownerId)) {
    return { location: { client: { userId: targetUserId } } };
  }
  return { location: { assignedUsers: { some: { id: userId } } } };
}

export async function getAllPosts(userId: string, role: string, ownerId?: string): Promise<PostData[]> {
  const posts = await prisma.post.findMany({
    where: buildAccessFilter(userId, role, ownerId),
    orderBy: { createdAt: "desc" },
    include: POST_INCLUDE,
  });
  return posts.map(p => mapPost(p, true));
}

export async function getPostById(id: string): Promise<PostData | undefined> {
  const post = await prisma.post.findUnique({
    where: { id },
    include: POST_INCLUDE,
  });
  return post ? mapPost(post, false) : undefined;
}

export async function getPostsByProfile(profileId: string, userId: string, role: string, ownerId?: string): Promise<PostData[]> {
  // Single database round-trip combining profile filter + access control
  const posts = await prisma.post.findMany({
    where: {
      locationId: profileId,
      ...buildAccessFilter(userId, role, ownerId),
    },
    orderBy: { createdAt: "desc" },
    include: POST_INCLUDE,
  });
  return posts.map(p => mapPost(p, true));
}

export async function getPostTimelineSlots(
  profileId: string | null,
  userId: string,
  role: string,
  ownerId?: string
) {
  const posts = await prisma.post.findMany({
    where: {
      ...(profileId ? { locationId: profileId } : {}),
      ...buildAccessFilter(userId, role, ownerId),
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      status: true,
      scheduledAt: true,
      publishedAt: true,
      createdAt: true,
      locationId: true,
    },
  });

  return posts.map(p => ({
    id: p.id,
    profileId: p.locationId,
    status: p.status,
    scheduledAt: p.scheduledAt?.toISOString() || null,
    publishedAt: p.publishedAt?.toISOString() || null,
    createdAt: p.createdAt.toISOString(),
  }));
}

export async function createPost(
  data: Omit<PostData, "id" | "createdAt" | "updatedAt" | "publishedAt">,
  userId: string
): Promise<PostData> {
  let mediaUrl = data.imageUrl;
  if (mediaUrl) {
    const upload = await resolveImageUrl(mediaUrl, data.focusKeyword || undefined);
    if (upload.success) {
      mediaUrl = upload.url || null;
    } else {
      console.error("[PostStore] resolveImageUrl failed in createPost:", upload.error);
      if (mediaUrl.startsWith("data:")) {
        throw new Error(upload.error || "Image upload failed");
      }
    }
  }

  const post = await prisma.post.create({
    data: {
      summary: data.summary,
      focusKeyword: data.focusKeyword || null,
      topicType: data.topicType || "STANDARD",
      ctaType: data.ctaType || null,
      ctaUrl: data.ctaUrl || null,
      mediaUrl: mediaUrl || null,
      status: data.status || "DRAFT",
      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,
      eventTitle: data.eventTitle || null,
      eventStartDate: data.eventStart ? new Date(data.eventStart) : null,
      eventEndDate: data.eventEnd ? new Date(data.eventEnd) : null,
      locationId: data.profileId,
      userId,
    },
    include: POST_INCLUDE,
  });
  return mapPost(post, true);
}

export async function updatePost(
  id: string,
  data: Partial<PostData>,
  existingFocusKeyword?: string | null
): Promise<PostData | null> {
  try {
    let mediaUrl = data.imageUrl;

    // If caller sent back our internal legacy binary proxy path, keep DB mediaUrl untouched
    if (mediaUrl && mediaUrl.startsWith("/api/posts/")) {
      mediaUrl = undefined;
    }

    if (mediaUrl) {
      const needsUpload =
        !mediaUrl.startsWith("http") ||
        (!mediaUrl.includes("supabase.co") && !mediaUrl.includes("supabase.in"));

      if (needsUpload) {
        let focusKeyword = data.focusKeyword;
        if (focusKeyword === undefined) {
          if (existingFocusKeyword !== undefined) {
            focusKeyword = existingFocusKeyword;
          } else {
            const existing = await prisma.post.findUnique({ where: { id }, select: { focusKeyword: true } });
            focusKeyword = existing?.focusKeyword || null;
          }
        }

        const upload = await resolveImageUrl(mediaUrl, focusKeyword || undefined);
        if (upload.success) {
          mediaUrl = upload.url || null;
        } else {
          console.error(`[PostStore] resolveImageUrl failed for post ${id}:`, upload.error);
          if (mediaUrl.startsWith("data:")) {
            throw new Error(upload.error || "Image upload failed");
          }
        }
      }
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        ...(data.profileId !== undefined && { locationId: data.profileId }),
        ...(data.summary !== undefined && { summary: data.summary }),
        ...(data.focusKeyword !== undefined && { focusKeyword: data.focusKeyword || null }),
        ...(data.topicType !== undefined && { topicType: data.topicType }),
        ...(data.ctaType !== undefined && { ctaType: data.ctaType || null }),
        ...(data.ctaUrl !== undefined && { ctaUrl: data.ctaUrl || null }),
        ...(mediaUrl !== undefined && { mediaUrl: mediaUrl || null }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.scheduledAt !== undefined && { scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null }),
        ...(data.publishedAt !== undefined && { publishedAt: data.publishedAt ? new Date(data.publishedAt) : null }),
        ...(data.eventTitle !== undefined && { eventTitle: data.eventTitle || null }),
        ...(data.eventStart !== undefined && { eventStartDate: data.eventStart ? new Date(data.eventStart) : null }),
        ...(data.eventEnd !== undefined && { eventEndDate: data.eventEnd ? new Date(data.eventEnd) : null }),
        ...(data.gbpPostName !== undefined && { gbpPostName: data.gbpPostName || null }),
        ...(data.failureReason !== undefined && { failureReason: data.failureReason || null }),
      },
      include: POST_INCLUDE,
    });
    return mapPost(post, true);
  } catch (err: any) {
    console.error(`[PostStore] updatePost failed for post ${id}:`, err);
    throw err;
  }
}

export async function deletePost(id: string): Promise<boolean> {
  try {
    await prisma.post.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

export async function checkDuplicateContent(locationId: string, summary: string): Promise<PostData | null> {
  const fortyEightHoursAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);

  const duplicate = await prisma.post.findFirst({
    where: {
      locationId,
      summary: summary, // Exact match
      status: "PUBLISHED",
      publishedAt: { gte: fortyEightHoursAgo },
    },
    include: POST_INCLUDE,
  });

  return duplicate ? mapPost(duplicate, true) : null;
}

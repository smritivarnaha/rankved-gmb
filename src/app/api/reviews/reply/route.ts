import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getValidGoogleAccounts, getEmailFromIdToken } from "@/lib/google-accounts";
import { getTodayReplyCountForProfile, getNextAvailableReplySlot, DAILY_PROFILE_REPLY_LIMIT } from "@/lib/review-scheduler";

/**
 * POST /api/reviews/reply
 * Body: {
 *   profileId: string,
 *   reviewName: string,
 *   comment: string,
 *   override?: boolean,
 *   scheduledFor?: string,
 *   reviewerName?: string,
 *   rating?: number,
 *   reviewComment?: string,
 *   reviewCreateTime?: string,
 * }
 */
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session as any).user.id;

  try {
    const {
      profileId,
      reviewName,
      comment,
      override = false,
      scheduledFor,
      reviewerName,
      rating,
      reviewComment,
      reviewCreateTime,
    } = await req.json();

    if (!profileId || !reviewName || !comment?.trim()) {
      return NextResponse.json({ error: "profileId, reviewName, and comment are required" }, { status: 400 });
    }

    const location = await prisma.location.findUnique({ where: { id: profileId } });
    if (!location) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    // Case 1: Explicit custom schedule requested
    if (scheduledFor) {
      const scheduledDate = new Date(scheduledFor);
      const record = await prisma.scheduledReviewReply.create({
        data: {
          locationId: location.id,
          userId,
          reviewName,
          reviewerName: reviewerName || null,
          rating: rating || null,
          reviewComment: reviewComment || null,
          reviewCreateTime: reviewCreateTime ? new Date(reviewCreateTime) : null,
          replyComment: comment.trim(),
          scheduledFor: scheduledDate,
          status: "SCHEDULED",
        },
      });

      return NextResponse.json({
        success: true,
        scheduled: true,
        scheduledFor: scheduledDate.toISOString(),
        message: `Reply scheduled for ${scheduledDate.toLocaleDateString()} at ${scheduledDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`,
        data: record,
      });
    }

    // Case 2: Standard Post - check daily quota (3 per day) unless override is set
    const todayCounts = await getTodayReplyCountForProfile(location.id);

    if (!override && todayCounts.totalToday >= DAILY_PROFILE_REPLY_LIMIT) {
      // Auto-schedule for next available slot
      const nextSlot = await getNextAvailableReplySlot(location.id);
      const record = await prisma.scheduledReviewReply.create({
        data: {
          locationId: location.id,
          userId,
          reviewName,
          reviewerName: reviewerName || null,
          rating: rating || null,
          reviewComment: reviewComment || null,
          reviewCreateTime: reviewCreateTime ? new Date(reviewCreateTime) : null,
          replyComment: comment.trim(),
          scheduledFor: nextSlot,
          status: "SCHEDULED",
        },
      });

      return NextResponse.json({
        success: true,
        scheduled: true,
        scheduledFor: nextSlot.toISOString(),
        message: `Daily limit (3 replies/day) reached for ${location.name}. Automatically scheduled for ${nextSlot.toLocaleDateString()} at ${nextSlot.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`,
        data: record,
      });
    }

    // Case 3: Publish Immediately to Google
    const { getGoogleAccessTokenForLocation } = await import("@/lib/google-token");
    const { buildGoogleLocationPath } = await import("@/lib/google-accounts");
    const candidateTokens: string[] = [];

    const primaryToken = await getGoogleAccessTokenForLocation(location.id);
    if (primaryToken) candidateTokens.push(primaryToken);

    const ownerId = (session as any).user?.ownerId;
    try {
      const accounts = await getValidGoogleAccounts(ownerId || userId);
      if (location.googleEmail) {
        const match = accounts.find(
          a => getEmailFromIdToken(a.id_token)?.toLowerCase() === location.googleEmail?.toLowerCase()
        );
        if (match?.access_token && !candidateTokens.includes(match.access_token)) {
          candidateTokens.push(match.access_token);
        }
      }
      for (const acc of accounts) {
        if (acc.access_token && !candidateTokens.includes(acc.access_token)) {
          candidateTokens.push(acc.access_token);
        }
      }
    } catch {}

    if ((session as any)?.accessToken && !candidateTokens.includes((session as any).accessToken)) {
      candidateTokens.push((session as any).accessToken);
    }

    if (candidateTokens.length === 0) {
      return NextResponse.json({ error: "No valid Google access token found. Please reconnect in Settings." }, { status: 400 });
    }

    // GBP v4: PUT https://mybusiness.googleapis.com/v4/{reviewName}/reply
    // Try primary token first, fall back to other connected accounts on 401/403
    let replyRes: Response | null = null;
    let usedToken: string = candidateTokens[0];
    let lastErrorText = "";

    for (const token of candidateTokens) {
      usedToken = token;
      const res = await fetch(`https://mybusiness.googleapis.com/v4/${reviewName}/reply`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment: comment.trim() }),
      });
      replyRes = res;
      if (res.ok) break;
      lastErrorText = await res.text();
      if (res.status !== 401 && res.status !== 403) break;
    }

    if (!replyRes || !replyRes.ok) {
      const status = replyRes?.status || 502;
      console.error("[Reviews Reply] Google API Error:", status, lastErrorText.substring(0, 250));

      let googleMsg = "";
      try {
        googleMsg = JSON.parse(lastErrorText)?.error?.message || "";
      } catch {}

      // If Google returned 404, verify whether the location itself is still accessible.
      // If the location is live (200 OK), this specific review was removed by Google or deleted by the reviewer.
      if (status === 404) {
        const locationPath = buildGoogleLocationPath(location.gbpAccountId, location.gbpLocationId);
        if (locationPath) {
          try {
            const locCheck = await fetch(
              `https://mybusiness.googleapis.com/v4/${locationPath}/reviews?pageSize=1`,
              { headers: { Authorization: `Bearer ${usedToken}` } }
            );
            if (locCheck.ok) {
              const deletedNow = new Date();
              await Promise.all([
                prisma.locationReview.updateMany({
                  where: { locationId: location.id, reviewName },
                  data: { status: "DELETED_BY_GOOGLE", deletedAt: deletedNow },
                }),
                prisma.scheduledReviewReply.updateMany({
                  where: { locationId: location.id, reviewName, status: "SCHEDULED" },
                  data: {
                    status: "FAILED",
                    errorMessage: "Review no longer exists on Google (removed by Google or reviewer).",
                  },
                }),
              ]);
              return NextResponse.json(
                {
                  error:
                    "This review no longer exists on Google (removed by Google or deleted by the reviewer). It has been moved out of Pending into Removed Reviews.",
                  reviewDeleted: true,
                },
                { status: 410 }
              );
            }
          } catch {}
        }
      }

      return NextResponse.json(
        { error: googleMsg ? `Google API error (${status}): ${googleMsg}` : `Google API error: ${status}` },
        { status: 502 }
      );
    }

    const data = await replyRes.json();
    const now = new Date();

    // Record published reply in DB and sync LocationReview backup vault in parallel
    await Promise.all([
      prisma.scheduledReviewReply.create({
        data: {
          locationId: location.id,
          userId,
          reviewName,
          reviewerName: reviewerName || null,
          rating: rating || null,
          reviewComment: reviewComment || null,
          reviewCreateTime: reviewCreateTime ? new Date(reviewCreateTime) : null,
          replyComment: comment.trim(),
          scheduledFor: now,
          status: "PUBLISHED",
          publishedAt: now,
        },
      }),
      prisma.locationReview.updateMany({
        where: { locationId: location.id, reviewName },
        data: {
          ownerReply: comment.trim(),
          ownerReplyTime: now,
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      scheduled: false,
      reply: data,
      message: "Reply posted successfully to Google!",
    });
  } catch (err: any) {
    console.error("[Reviews Reply] Error:", err);
    return NextResponse.json({ error: err.message || "Failed to process reply" }, { status: 500 });
  }
}

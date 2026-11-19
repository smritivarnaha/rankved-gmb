/**
 * /api/cron/publish — Publishes all due SCHEDULED posts to GBP
 *
 * Called by Vercel Cron every minute.
 * Protected by CRON_SECRET env variable.
 */

import { NextResponse, NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { publishToGBP } from "@/lib/gbp-publisher";
import { getGoogleAccessTokenForLocation } from "@/lib/google-token";
import { notifyAdmin, templates, getTemplate } from "@/lib/notifications";

// Allow the Vercel Serverless Function to run for the maximum 60 seconds (Hobby Tier)
export const maxDuration = 60;

export async function GET(req: NextRequest) {
  // Verify cron secret
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();

  // Self-heal: Reset stuck "PUBLISHING" posts older than 10 minutes
  // If a server restarted or timed out during execution, this prevents posts from getting stuck forever.
  try {
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const stuckPosts = await prisma.post.findMany({
      where: {
        status: "PUBLISHING",
        updatedAt: { lte: tenMinutesAgo }
      }
    });

    if (stuckPosts.length > 0) {
      console.log(`[CRON] Found ${stuckPosts.length} stuck PUBLISHING posts. Resetting them to FAILED.`);
      await prisma.post.updateMany({
        where: {
          id: { in: stuckPosts.map(p => p.id) }
        },
        data: {
          status: "FAILED",
          failureReason: "Publishing timed out during execution (automatic recovery)."
        }
      });
    }
  } catch (err: any) {
    console.error("[CRON] Self-healing failed:", err.message);
  }

  // Find all posts that are scheduled and due
  const duePosts = await prisma.post.findMany({
    where: {
      status: "SCHEDULED",
      scheduledAt: { lte: now },
    },
    include: {
      location: { include: { client: true } },
      user: true,
    },
  });

  const results: { id: string; status: string; error?: string }[] = [];

  if (duePosts.length > 0) {
    console.log(`[CRON] Found ${duePosts.length} due posts to publish`);

  for (const dbPost of duePosts) {
    // Attempt to lock the post by updating its status from SCHEDULED to PUBLISHING.
    // This atomic operation prevents concurrent cron runs from processing the same post.
    try {
      await prisma.post.update({
        where: { id: dbPost.id, status: "SCHEDULED" },
        data: { status: "PUBLISHING" },
      });
    } catch (e) {
      console.log(`[CRON] Skipping post ${dbPost.id} - already being processed by another worker.`);
      continue;
    }

    // Use our new global helper to find the most appropriate access token
    // This takes care of looking up the admin/owner account and refreshing if needed
    const accessToken = await getGoogleAccessTokenForLocation(dbPost.locationId);

    if (!accessToken) {
      await prisma.post.update({
        where: { id: dbPost.id },
        data: {
          status: "FAILED",
          failureReason: "User's Google access token not found or expired. They need to reconnect their Google account.",
        },
      });
      results.push({ id: dbPost.id, status: "FAILED", error: "No access token" });
      continue;
    }

    const post = {
      id: dbPost.id,
      profileId: dbPost.locationId,
      profileName: dbPost.location?.name || "",
      clientName: dbPost.location?.client?.name || "",
      summary: dbPost.summary,
      topicType: dbPost.topicType || "STANDARD",
      ctaType: dbPost.ctaType || "",
      ctaUrl: dbPost.ctaUrl || "",
      finalUrl: dbPost.ctaUrl || "",
      imageUrl: dbPost.mediaUrl || null,
      geoLat: "",
      geoLng: "",
      eventTitle: dbPost.eventTitle || "",
      eventStart: dbPost.eventStartDate?.toISOString() || "",
      eventEnd: dbPost.eventEndDate?.toISOString() || "",
      status: "SCHEDULED" as const,
      scheduledAt: dbPost.scheduledAt?.toISOString() || null,
      publishedAt: null,
      createdBy: dbPost.user?.email || "",
      createdAt: dbPost.createdAt.toISOString(),
      updatedAt: dbPost.updatedAt.toISOString(),
    };

    const result = await publishToGBP({
      post,
      accessToken: accessToken,
      imageDataUri: dbPost.mediaUrl || null,
    });

    if (result.success) {
      await prisma.post.update({
        where: { id: dbPost.id },
        data: {
          status: "PUBLISHED",
          publishedAt: new Date(),
          gbpPostName: result.gbpPostName || null,
        },
      });
      results.push({ id: dbPost.id, status: "PUBLISHED" });
      const template = await getTemplate("SUCCESS", post);
      await notifyAdmin(template);

      // Trigger instant WhatsApp Post Alert to Client
      try {
        const { sendPostPublishedAlert } = await import("@/lib/whatsapp-service");
        await sendPostPublishedAlert({
          locationId: dbPost.locationId,
          summary: dbPost.summary,
          mediaUrl: dbPost.mediaUrl,
          ctaType: dbPost.ctaType,
          ctaUrl: dbPost.ctaUrl,
          gbpPostName: result.gbpPostName,
        });
      } catch (waErr) {
        console.error("[CRON] WhatsApp post alert error:", waErr);
      }
    } else {
      results.push({ id: dbPost.id, status: "FAILED", error: result.error });
      await prisma.post.update({
        where: { id: dbPost.id },
        data: {
          status: "FAILED",
          failureReason: result.error || "GBP publish failed",
        },
      });
      const template = await getTemplate("FAILURE", { ...post, error: result.error });
      await notifyAdmin(template);
    }

    // Brief delay between posts to avoid GBP rate limits
    await new Promise(r => setTimeout(r, 500));
  }
}

  // --- Auto-cleanup: Delete PUBLISHED post images & unreferenced storage files older than 2 months ---
  // Strictly preserves all DRAFT, SCHEDULED, PENDING_APPROVAL, and FAILED post images.
  try {
    const { cleanupOldPublishedImages } = await import("@/lib/storage");
    const cleanupRes = await cleanupOldPublishedImages(2);
    if (cleanupRes.storageFilesDeleted > 0 || cleanupRes.publishedPostsCleared > 0) {
      console.log(
        `[CRON] Cleaned up ${cleanupRes.storageFilesDeleted} storage files and ${cleanupRes.publishedPostsCleared} published post media links (${cleanupRes.freedMB} MB freed).`
      );
    }
  } catch (e) {
    console.error("[CRON] Storage cleanup failed", e);
  }

  // --- Auto-publish due Scheduled Review Replies ---
  try {
    // Self-heal stuck PUBLISHING review replies older than 10 minutes
    const tenMinsAgo = new Date(Date.now() - 10 * 60 * 1000);
    await prisma.scheduledReviewReply.updateMany({
      where: {
        status: "PUBLISHING",
        updatedAt: { lte: tenMinsAgo },
      },
      data: {
        status: "SCHEDULED",
      },
    });

    const dueReplies = await prisma.scheduledReviewReply.findMany({
      where: {
        status: "SCHEDULED",
        scheduledFor: { lte: now },
      },
      include: {
        location: true,
      },
      take: 10,
    });

    if (dueReplies.length > 0) {
      console.log(`[CRON] Processing ${dueReplies.length} due scheduled review replies...`);

      for (const rep of dueReplies) {
        // Atomic lock to prevent duplicate execution across concurrent cron invocations
        try {
          await prisma.scheduledReviewReply.update({
            where: { id: rep.id, status: "SCHEDULED" },
            data: { status: "PUBLISHING" },
          });
        } catch {
          console.log(`[CRON] Skipping review reply ${rep.id} - already being processed by another worker.`);
          continue;
        }

        try {
          const token = await getGoogleAccessTokenForLocation(rep.locationId);

          if (!token) {
            await prisma.scheduledReviewReply.update({
              where: { id: rep.id },
              data: { status: "FAILED", errorMessage: "No valid Google access token found for account." },
            });
            continue;
          }

          const replyRes = await fetch(`https://mybusiness.googleapis.com/v4/${rep.reviewName}/reply`, {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ comment: rep.replyComment }),
          });

          if (replyRes.ok) {
            const pubTime = new Date();
            await Promise.all([
              prisma.scheduledReviewReply.update({
                where: { id: rep.id },
                data: { status: "PUBLISHED", publishedAt: pubTime, errorMessage: null },
              }),
              prisma.locationReview.updateMany({
                where: { locationId: rep.locationId, reviewName: rep.reviewName },
                data: { ownerReply: rep.replyComment, ownerReplyTime: pubTime },
              }),
            ]);
            console.log(`[CRON] ✅ Published review reply for ${rep.location.name} (Review: ${rep.reviewId || rep.id})`);

            // Trigger instant WhatsApp Auto-Reply Alert to Client
            try {
              const { sendReviewReplyAlert } = await import("@/lib/whatsapp-service");
              await sendReviewReplyAlert({
                locationId: rep.locationId,
                reviewerName: rep.reviewerName || "Customer",
                rating: rep.rating || 5,
                replyText: rep.replyComment,
              });
            } catch (waErr) {
              console.error("[CRON] WhatsApp review reply alert error:", waErr);
            }
          } else {
            const errText = await replyRes.text();
            let finalErr = `Google API ${replyRes.status}: ${errText.substring(0, 100)}`;
            // If review returns 404 while location is still active, mark the ghost review as deleted on Google
            if (replyRes.status === 404 && rep.location?.gbpAccountId && rep.location?.gbpLocationId) {
              try {
                const { buildGoogleLocationPath } = await import("@/lib/google-accounts");
                const locPath = buildGoogleLocationPath(rep.location.gbpAccountId, rep.location.gbpLocationId);
                if (locPath) {
                  const locCheck = await fetch(`https://mybusiness.googleapis.com/v4/${locPath}/reviews?pageSize=1`, {
                    headers: { Authorization: `Bearer ${token}` },
                  });
                  if (locCheck.ok) {
                    await prisma.locationReview.updateMany({
                      where: { locationId: rep.locationId, reviewName: rep.reviewName },
                      data: { status: "DELETED_BY_GOOGLE", deletedAt: new Date() },
                    });
                    finalErr = "Review no longer exists on Google (marked as removed).";
                  }
                }
              } catch {}
            }
            await prisma.scheduledReviewReply.update({
              where: { id: rep.id },
              data: { status: "FAILED", errorMessage: finalErr },
            });
          }
        } catch (repErr: any) {
          console.error(`[CRON] Error publishing review reply ${rep.id}:`, repErr);
          await prisma.scheduledReviewReply.update({
            where: { id: rep.id },
            data: { status: "FAILED", errorMessage: repErr.message },
          });
        }
      }
    }
  } catch (reviewCronErr) {
    console.error("[CRON] Scheduled review replies cron step failed:", reviewCronErr);
  }

  // Send summary notification to admin
  if (results.length > 0) {
    await notifyAdmin(templates.cronSummary(results.length, results));
  }

  return NextResponse.json({ processed: results.length, results });
}

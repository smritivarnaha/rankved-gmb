import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    const profile = await prisma.location.findUnique({
      where: { id },
    });

    if (!profile || !profile.gbpAccountId || !profile.gbpLocationId) {
      return NextResponse.json({ error: "Profile not found or not connected to GMB" }, { status: 404 });
    }

    const { buildGoogleLocationPath } = await import("@/lib/google-accounts");
    const { getGoogleAccessTokenForLocation } = await import("@/lib/google-token");

    const accountName = buildGoogleLocationPath(profile.gbpAccountId, profile.gbpLocationId);
    if (!accountName) {
      return NextResponse.json({ error: "Invalid Google location configuration." }, { status: 400 });
    }

    // Always prefer the location's matched & auto-refreshed Google account token first
    const accessToken =
      (await getGoogleAccessTokenForLocation(profile.id)) ||
      ((session as any).accessToken as string | undefined) ||
      null;

    if (accessToken) {
      const allReviews: any[] = [];
      let pageToken = "";
      let pageCount = 0;
      const maxPages = 10; // Up to 500 reviews for Monthly Reports
      let fetchSucceeded = false;

      while (pageCount < maxPages) {
        const url = `https://mybusiness.googleapis.com/v4/${accountName}/reviews?pageSize=50${
          pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ""
        }`;
        const googleRes = await fetch(url, {
          headers: { Authorization: `Bearer ${accessToken}` },
          cache: "no-store",
        });

        if (!googleRes.ok) {
          const errData = await googleRes.json().catch(() => ({}));
          console.error("[Profile Reviews API] Google error:", googleRes.status, errData);
          break;
        }

        const data = await googleRes.json();
        fetchSucceeded = true;
        const pageReviews = data.reviews || [];
        allReviews.push(...pageReviews);

        if (!data.nextPageToken || pageReviews.length === 0) break;
        pageToken = data.nextPageToken;
        pageCount++;
      }

      if (fetchSucceeded) {
        return NextResponse.json({ data: allReviews });
      }
    }

    // Fallback to permanently backed-up LocationReview vault so Monthly Reports never lose reviews on token/rate hiccups
    const dbReviews = await prisma.locationReview.findMany({
      where: { locationId: profile.id, status: "ACTIVE" },
      orderBy: { reviewCreateTime: "desc" },
    });

    const mapped = dbReviews.map((r) => ({
      name: r.reviewName,
      reviewId: r.reviewId || r.reviewName.split("/").pop(),
      reviewer: {
        displayName: r.reviewerName || "Customer",
        profilePhotoUrl: r.reviewerPhotoUrl || null,
      },
      starRating: r.starRating || (["ONE", "TWO", "THREE", "FOUR", "FIVE"][(r.rating || 5) - 1] ?? "FIVE"),
      comment: r.comment || "",
      createTime: (r.reviewCreateTime || r.createdAt).toISOString(),
      updateTime: (r.reviewUpdateTime || r.updatedAt).toISOString(),
      reviewReply: r.ownerReply
        ? {
            comment: r.ownerReply,
            updateTime: (r.ownerReplyTime || r.updatedAt).toISOString(),
          }
        : undefined,
    }));

    return NextResponse.json({ data: mapped, source: "vault_fallback" });
  } catch (error) {
    console.error("Reviews API Error:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

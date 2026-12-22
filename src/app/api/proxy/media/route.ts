import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

/**
 * GET /api/proxy/media?url=...
 * Proxies protected Google Business Profile media (logos, photos)
 * by attaching the current user's OAuth token to the request.
 */
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get("url");
  const profileId = searchParams.get("profileId") || searchParams.get("locationId");

  if (!targetUrl) {
    return new NextResponse("Missing URL parameter", { status: 400 });
  }

  // Security: Only allow proxying Google-hosted media and Supabase Storage media
  const isAllowedDomain =
    targetUrl.includes("google") ||
    targetUrl.includes("googleapis.com") ||
    targetUrl.includes("supabase.co");
  if (!isAllowedDomain) {
    return new NextResponse("Invalid target domain", { status: 403 });
  }

  try {
    const isPublicUrl =
      targetUrl.includes("googleusercontent.com") ||
      targetUrl.includes("supabase.co");
    let accessToken: string | null = null;

    if (!isPublicUrl) {
      if (profileId) {
        const { getGoogleAccessTokenForLocation } = await import("@/lib/google-token");
        accessToken = await getGoogleAccessTokenForLocation(profileId);
      }

      if (!accessToken) {
        const userId = (session as any).user.id;
        const { getValidGoogleAccounts } = await import("@/lib/google-accounts");
        const accounts = await getValidGoogleAccounts(userId);
        accessToken = (session as any).accessToken || accounts[0]?.access_token || null;
      }

      if (!accessToken) {
        return new NextResponse("No access token found for proxying", { status: 401 });
      }
    }

    const headers: Record<string, string> = {
      "User-Agent": "Mozilla/5.0 (compatible; LocalPandaGMB/1.0)",
      Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    };
    if (accessToken && !isPublicUrl) {
      headers["Authorization"] = `Bearer ${accessToken}`;
    }

    const res = await fetch(targetUrl, { headers });

    if (!res.ok) {
      return new NextResponse(`Upstream error: ${res.status}`, { status: res.status });
    }

    const contentType = res.headers.get("Content-Type") || "image/jpeg";
    const buffer = await res.arrayBuffer();

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err: any) {
    console.error("[Proxy] Error:", err.message);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { cleanupOldPublishedImages } from "@/lib/storage";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function authorize(req: NextRequest): Promise<boolean> {
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) {
    return true;
  }

  const session = await getServerSession(authOptions);
  const role = (session as any)?.user?.role;
  return role === "SUPER_ADMIN" || role === "AGENCY_OWNER";
}

export async function GET(req: NextRequest) {
  if (!(await authorize(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const monthsParam = Number(req.nextUrl.searchParams.get("months") || "2");
  const months = Number.isFinite(monthsParam) && monthsParam >= 1 ? monthsParam : 2;

  const result = await cleanupOldPublishedImages(months);
  return NextResponse.json({ success: true, ...result });
}

export async function POST(req: NextRequest) {
  return GET(req);
}

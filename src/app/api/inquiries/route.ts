import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { notifyAdmin } from "@/lib/notifications";
import { randomUUID } from "crypto";

const VALID_PLANS = new Set([
  "Starter ($50/mo)",
  "Growth ($70/mo)",
  "Agency Pro ($99/mo)",
  "Custom / General Inquiry",
]);

async function ensureTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "PlanInquiry" (
      "id" TEXT PRIMARY KEY,
      "name" TEXT NOT NULL,
      "phone" TEXT NOT NULL,
      "plan" TEXT NOT NULL,
      "email" TEXT,
      "businessName" TEXT,
      "message" TEXT,
      "sourcePage" TEXT,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const phone = String(body?.phone || "").trim();
    const rawPlan = String(body?.plan || "Growth ($70/mo)").trim();
    const plan = VALID_PLANS.has(rawPlan) ? rawPlan : "Growth ($70/mo)";
    const email = body?.email ? String(body.email).trim() : null;
    const businessName = body?.businessName ? String(body.businessName).trim() : null;
    const message = body?.message ? String(body.message).trim() : null;
    const sourcePage = body?.sourcePage ? String(body.sourcePage).trim() : null;

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    await ensureTable();
    const id = randomUUID();
    await prisma.$executeRawUnsafe(
      `INSERT INTO "PlanInquiry" ("id", "name", "phone", "plan", "email", "businessName", "message", "sourcePage")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      id,
      name,
      phone,
      plan,
      email,
      businessName,
      message,
      sourcePage
    );

    // Fire-and-forget admin notification
    notifyAdmin({
      subject: `New Local Panda Plan Inquiry: ${plan} (${name})`,
      text: [
        `New inquiry submitted on Local Panda GMB Manager`,
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Selected Plan: ${plan}`,
        email ? `Email: ${email}` : null,
        businessName ? `Business: ${businessName}` : null,
        message ? `Message: ${message}` : null,
        sourcePage ? `Source Page: ${sourcePage}` : null,
      ]
        .filter(Boolean)
        .join("\n"),
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      id,
      message: "Thank you! Your request has been received. Our team will reach out shortly.",
    });
  } catch (err) {
    console.error("[POST /api/inquiries] Error:", err);
    return NextResponse.json(
      { error: "Could not submit your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}

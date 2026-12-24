import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const NOT_SAVED = "We couldn't save your request, so it hasn't reached us yet.";

function generateRefNumber() {
  const timestamp = Date.now().toString();
  const shortUuid = crypto.randomUUID().replace(/-/g, "").substring(0, 4).toUpperCase();
  return `INQ-${timestamp.slice(-4)}${shortUuid}`;
}

/** Trimmed text, cut to the length of its database column. */
function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** Saves an enquiry. It reports success only once the enquiry is in the database. */
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = Object(await request.json());
  } catch {
    return NextResponse.json({ success: false, error: "The form could not be read. Please try again." }, { status: 400 });
  }

  const name = text(body.name, 255);
  const email = text(body.email, 255);
  const message = text(body.message, 10_000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { success: false, error: "Please enter your name, a valid email address and a message." },
      { status: 400 }
    );
  }

  if (!process.env.DATABASE_URL) {
    console.error("[Inquiry] Not saved: DATABASE_URL is not set.");
    return NextResponse.json({ success: false, error: NOT_SAVED }, { status: 503 });
  }

  const refNumber = generateRefNumber();
  const now = new Date();
  try {
    await prisma.contact_inquiries.create({
      data: {
        reference_number: refNumber,
        name,
        email,
        phone: text(body.phone, 50) || null,
        company: text(body.company, 255) || null,
        service: text(body.service, 100) || null,
        source: text(body.source, 100) || null,
        message,
        status: "NEW",
        created_at: now,
        updated_at: now,
      },
    });
  } catch (error) {
    // The error's own text can repeat the visitor's details, so only its type is logged.
    const code = (error as { code?: string; errorCode?: string }).code ?? (error as { errorCode?: string }).errorCode;
    console.error("[Inquiry] Not saved:", error instanceof Error ? error.name : "unknown error", code ?? "");
    return NextResponse.json({ success: false, error: NOT_SAVED }, { status: 503 });
  }

  return NextResponse.json({ success: true, refNumber });
}

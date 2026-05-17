import { NextResponse } from "next/server";
import { appendLeadToGoogleSheet } from "@/lib/integrations/google-sheets";
import { sendLeadTelegramNotification } from "@/lib/integrations/telegram";
import { validateLeadPayload } from "@/lib/lead-validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  const ip = forwardedFor || realIp || "unknown";
  const userAgent = request.headers.get("user-agent")?.slice(0, 80) || "unknown";

  return `${ip}:${userAgent}`;
}

function isRateLimited(key: string) {
  const now = Date.now();
  const bucket = rateLimitBuckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    rateLimitBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX_REQUESTS;
}

function hasFailedIntegration(result: unknown) {
  return Boolean(result && typeof result === "object" && "ok" in result && result.ok === false);
}

function logIntegrationError(name: string, error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown integration error";
  console.error(`[leads:${name}] ${message}`);
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json({ ok: false, errors: ["Too many submissions. Please try again later."] }, { status: 429 });
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: ["Invalid JSON"] }, { status: 400 });
  }

  const validation = validateLeadPayload(payload);

  if (!validation.ok) {
    return NextResponse.json({ ok: false, errors: validation.errors }, { status: 400 });
  }

  try {
    const sheetsResult = await appendLeadToGoogleSheet(validation.lead);

    if (hasFailedIntegration(sheetsResult)) {
      console.error("[leads:google-sheets] Lead storage returned a failure result.");
      return NextResponse.json(
        { ok: false, errors: ["Lead storage is temporarily unavailable. Please try again or contact us in Telegram."] },
        { status: 502 }
      );
    }
  } catch (error) {
    logIntegrationError("google-sheets", error);
    return NextResponse.json(
      { ok: false, errors: ["Lead storage is temporarily unavailable. Please try again or contact us in Telegram."] },
      { status: 502 }
    );
  }

  try {
    const telegramResult = await sendLeadTelegramNotification(validation.lead);

    if (hasFailedIntegration(telegramResult)) {
      console.error("[leads:telegram] Notification returned a failure result.");
    }
  } catch (error) {
    logIntegrationError("telegram", error);
  }

  return NextResponse.json({
    ok: true,
    redirectTo: `/thank-you?form=${validation.lead.form_type}&tariff=${validation.lead.tariff}`
  });
}

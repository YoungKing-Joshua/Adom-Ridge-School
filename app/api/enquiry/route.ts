import { NextResponse, type NextRequest } from "next/server";
import { looksLikeSpam, validateEnquiry } from "@/lib/enquiry";

/**
 * Enquiry endpoint.
 *
 * DELIVERY IS NOT CONFIGURED YET: valid enquiries are logged on the server only.
 * To deliver them, replace `deliver()` with an email or WhatsApp integration (see README).
 *
 * Accepts JSON (the enhanced form) or a normal form post (works without JavaScript;
 * the browser is redirected to a confirmation page).
 */

// Basic in-memory rate limit: 5 submissions per IP per 10 minutes.
// Resets when the server restarts; use a shared store if you run several instances.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > LIMIT;
}

async function deliver(data: unknown) {
  console.info("[enquiry] received", JSON.stringify({ receivedAt: new Date().toISOString(), ...(data as object) }));
}

export async function POST(request: NextRequest) {
  const isJson = request.headers.get("content-type")?.includes("application/json") ?? false;
  const redirect = (path: string) => NextResponse.redirect(new URL(path, request.url), 303);

  let input: Record<string, unknown>;
  try {
    input = isJson ? await request.json() : Object.fromEntries((await request.formData()).entries());
  } catch {
    return isJson ? NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 }) : redirect("/enquiry/not-sent");
  }

  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip, now)) {
    return isJson ? NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 }) : redirect("/enquiry/not-sent");
  }

  // Bots get a normal-looking success so they learn nothing; nothing is delivered.
  if (looksLikeSpam(input, now)) {
    console.info("[enquiry] discarded as spam");
    return isJson ? NextResponse.json({ ok: true }) : redirect("/enquiry/sent");
  }

  const result = validateEnquiry(input);
  if (!result.ok) {
    return isJson ? NextResponse.json({ ok: false, errors: result.errors }, { status: 422 }) : redirect("/enquiry/not-sent");
  }

  await deliver(result.data);
  return isJson ? NextResponse.json({ ok: true }) : redirect("/enquiry/sent");
}

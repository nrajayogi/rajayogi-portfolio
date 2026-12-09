import { NextRequest, NextResponse } from "next/server";
import { savePageView, updatePageViewEngagement } from "@/lib/analytics-storage";

const ALLOWED_ACTIONS = new Set([
  "PAGE_VIEW",
  "HEARTBEAT",
  "RESUME_VIEW",
  "RESUME_DOWNLOAD",
  "CONTACT_CLICK",
  "LINKEDIN_CLICK",
  "EXTERNAL_LINK",
]);

function sanitizeCompanyTag(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9 ._\-&]/g, "")
    .slice(0, 64);
  return cleaned.length > 0 ? cleaned : null;
}

function sanitizePath(raw: unknown): string {
  if (typeof raw !== "string" || !raw.startsWith("/")) return "/";
  return raw.slice(0, 160);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const action =
      typeof body.action === "string" && ALLOWED_ACTIONS.has(body.action)
        ? body.action
        : "PAGE_VIEW";

    const pagePath = sanitizePath(body.path);
    const sessionId = typeof body.sessionId === "string" ? body.sessionId.slice(0, 48) : null;

    // 1. Live active-reading duration update (privacy-safe: no IP or geolocation)
    if (action === "HEARTBEAT") {
      await updatePageViewEngagement({
        id: typeof body.recordId === "string" ? body.recordId.slice(0, 64) : undefined,
        sessionId: sessionId || undefined,
        path: pagePath,
        durationSeconds: Number(body.durationSeconds) || 0,
        scrollDepth: body.scrollDepth != null ? Number(body.scrollDepth) : undefined,
      });
      return NextResponse.json({ success: true, heartbeat: true });
    }

    // 2. Skip admin routes defensively
    if (pagePath.startsWith("/admin")) {
      return NextResponse.json({ success: true, ignored: true });
    }

    const company = sanitizeCompanyTag(body.company);
    const referrer =
      typeof body.referrer === "string" && body.referrer.trim().length > 0
        ? body.referrer.trim().slice(0, 120)
        : "Direct";
    const pageTitle =
      typeof body.pageTitle === "string" && body.pageTitle.trim().length > 0
        ? body.pageTitle.trim().slice(0, 120)
        : null;

    const saved = await savePageView({
      path: pagePath,
      action,
      pageTitle,
      referrer,
      company,
      durationSeconds: Number(body.durationSeconds) || 0,
      scrollDepth: body.scrollDepth != null ? Number(body.scrollDepth) : 0,
      sessionId,
      isReturning: Boolean(body.isReturning),
    });

    return NextResponse.json({ success: true, id: saved.id });
  } catch (error) {
    console.debug("Privacy analytics non-fatal error:", error);
    return NextResponse.json({ success: true });
  }
}

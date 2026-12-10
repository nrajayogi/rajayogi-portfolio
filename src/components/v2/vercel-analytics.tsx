"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

function normalizePortfolioEvent(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const url = new URL(event.url);

    // Exclude private admin views so personal checks never inflate visitor totals
    if (url.pathname.startsWith("/admin")) {
      return null;
    }

    // Mirror shared company-link tag (?c=Company) into utm_source for persistent Vercel Web Analytics attribution
    const company = url.searchParams.get("c")?.trim();
    if (company && !url.searchParams.has("utm_source")) {
      url.searchParams.set("utm_source", company);
      return { ...event, url: url.toString() };
    }
  } catch {
    // Preserve original event if URL parsing fails
  }

  return event;
}

export function VercelAnalytics() {
  return <Analytics beforeSend={normalizePortfolioEvent} />;
}

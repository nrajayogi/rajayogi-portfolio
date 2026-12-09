"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "portfolio_session_id";
const COMPANY_KEY = "portfolio_link_source";
const RETURNING_KEY = "portfolio_returning_flag";
const SESSION_RETURNING_KEY = "portfolio_session_is_returning";

export function getCompanyLinkSource(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const tag = params.get("c") || params.get("company") || params.get("ref");
    if (tag && tag.trim()) {
      const clean = tag
        .trim()
        .replace(/[^a-zA-Z0-9 ._\-&]/g, "")
        .slice(0, 64);
      if (clean) {
        sessionStorage.setItem(COMPANY_KEY, clean);
        return clean;
      }
    }
    return sessionStorage.getItem(COMPANY_KEY);
  } catch {
    return null;
  }
}

export function getAnonymousSession(): { sessionId: string; isReturning: boolean } {
  if (typeof window === "undefined") return { sessionId: "ssr", isReturning: false };
  try {
    let sessionId = sessionStorage.getItem(SESSION_KEY);
    let isReturning = sessionStorage.getItem(SESSION_RETURNING_KEY) === "1";

    if (!sessionId) {
      sessionId = `s_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`;
      sessionStorage.setItem(SESSION_KEY, sessionId);

      // Privacy-conscious returning visit check via simple first-party localStorage flag (zero IP/fingerprinting)
      const hasVisitedBefore = localStorage.getItem(RETURNING_KEY) === "1";
      isReturning = hasVisitedBefore;
      sessionStorage.setItem(SESSION_RETURNING_KEY, isReturning ? "1" : "0");
      localStorage.setItem(RETURNING_KEY, "1");
    }

    return { sessionId, isReturning };
  } catch {
    return { sessionId: "ephemeral", isReturning: false };
  }
}

function getSafeReferrerHost(): string {
  if (typeof document === "undefined" || !document.referrer) return "Direct";
  try {
    const refUrl = new URL(document.referrer);
    if (refUrl.hostname === window.location.hostname) return "Internal";
    return refUrl.hostname;
  } catch {
    return "Direct";
  }
}

export async function trackPortfolioEvent(
  action:
    | "PAGE_VIEW"
    | "RESUME_VIEW"
    | "RESUME_DOWNLOAD"
    | "CONTACT_CLICK"
    | "LINKEDIN_CLICK"
    | "EXTERNAL_LINK" = "PAGE_VIEW",
  metadata?: { path?: string; pageTitle?: string }
): Promise<string | undefined> {
  if (typeof window === "undefined") return undefined;

  const currentPath = metadata?.path || window.location.pathname;
  if (currentPath.startsWith("/admin")) return undefined;

  try {
    const { sessionId, isReturning } = getAnonymousSession();
    const company = getCompanyLinkSource();
    const referrer = getSafeReferrerHost();

    const res = await fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: currentPath,
        action,
        pageTitle: metadata?.pageTitle || document.title,
        referrer,
        company,
        sessionId,
        isReturning,
        durationSeconds: 0,
        scrollDepth: 0,
      }),
      keepalive: action !== "PAGE_VIEW",
    });

    if (res.ok) {
      const data = await res.json();
      return typeof data.id === "string" ? data.id : undefined;
    }
  } catch {
    // Non-blocking: analytics never degrades portfolio experience
  }
  return undefined;
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const activeRecordIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const { sessionId } = getAnonymousSession();
    const company = getCompanyLinkSource();
    let activeSeconds = 0;
    let maxScrollDepth = 0;
    let isFocused = typeof document !== "undefined" ? !document.hidden : true;

    const measureScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > 0) {
        const depth = Math.min(100, Math.round(((scrollTop + winHeight) / docHeight) * 100));
        if (depth > maxScrollDepth) maxScrollDepth = depth;
      }
    };

    measureScroll();

    trackPortfolioEvent("PAGE_VIEW", {
      path: pathname,
      pageTitle: document.title,
    }).then((id) => {
      if (id) activeRecordIdRef.current = id;
    });

    const timer = window.setInterval(() => {
      if (isFocused && !document.hidden) {
        activeSeconds += 1;
      }
    }, 1000);

    const flushEngagement = () => {
      if (activeSeconds <= 0 && maxScrollDepth <= 0) return;
      const payload = JSON.stringify({
        action: "HEARTBEAT",
        recordId: activeRecordIdRef.current,
        sessionId,
        path: pathname,
        company,
        durationSeconds: activeSeconds,
        scrollDepth: maxScrollDepth,
      });

      if (navigator.sendBeacon) {
        navigator.sendBeacon(
          "/api/analytics/track",
          new Blob([payload], { type: "application/json" })
        );
      } else {
        fetch("/api/analytics/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    };

    const onVisibility = () => {
      isFocused = !document.hidden;
      if (document.hidden) flushEngagement();
    };
    const onFocus = () => {
      isFocused = true;
    };
    const onBlur = () => {
      isFocused = false;
      flushEngagement();
    };

    const heartbeat = window.setInterval(() => {
      if (activeSeconds > 0) flushEngagement();
    }, 15000);

    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("[data-track-action]");
      if (!target) return;
      const action = target.getAttribute("data-track-action");
      const title = target.getAttribute("data-track-title") || document.title;
      if (
        action === "RESUME_VIEW" ||
        action === "RESUME_DOWNLOAD" ||
        action === "CONTACT_CLICK" ||
        action === "LINKEDIN_CLICK" ||
        action === "EXTERNAL_LINK"
      ) {
        trackPortfolioEvent(action, { path: pathname, pageTitle: title });
      }
    };

    window.addEventListener("scroll", measureScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      flushEngagement();
      window.clearInterval(timer);
      window.clearInterval(heartbeat);
      window.removeEventListener("scroll", measureScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [pathname]);

  return null;
}

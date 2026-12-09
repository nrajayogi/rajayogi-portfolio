import { prisma } from "@/lib/prisma";
import fs from "fs";
import path from "path";

export interface PageViewRecord {
  id: string;
  createdAt: Date;
  path: string;
  action?: string | null;
  pageTitle?: string | null;
  referrer?: string | null;
  company?: string | null;
  durationSeconds?: number | null;
  scrollDepth?: number | null;
  sessionId?: string | null;
  isReturning?: boolean;
}

const FALLBACK_FILE = path.join("/tmp", "portfolio_v2_analytics.json");
let memoryStore: PageViewRecord[] = [];

function loadStore(): PageViewRecord[] {
  if (memoryStore.length > 0) return memoryStore;
  try {
    if (fs.existsSync(FALLBACK_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(FALLBACK_FILE, "utf-8"));
      if (Array.isArray(parsed)) {
        memoryStore = parsed
          .filter((item) => item && !String(item.id).startsWith("seed-"))
          .map((item) => ({
            ...item,
            createdAt: new Date(item.createdAt),
            isReturning: Boolean(item.isReturning),
          }));
        return memoryStore;
      }
    }
  } catch {
    // Fallback cleanly to empty store
  }
  memoryStore = [];
  return memoryStore;
}

function persistStore() {
  try {
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(memoryStore.slice(0, 400)), "utf-8");
  } catch {
    // Ephemeral in-memory fallback is safe
  }
}

export async function savePageView(record: Omit<PageViewRecord, "id" | "createdAt">) {
  const fullRecord: PageViewRecord = {
    id: `pv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date(),
    durationSeconds: record.durationSeconds || 0,
    scrollDepth: record.scrollDepth || 0,
    isReturning: Boolean(record.isReturning),
    ...record,
  };

  try {
    await prisma.pageView.create({
      data: {
        id: fullRecord.id,
        path: fullRecord.path,
        action: fullRecord.action || "PAGE_VIEW",
        pageTitle: fullRecord.pageTitle || null,
        referrer: fullRecord.referrer || "Direct",
        company: fullRecord.company || null,
        durationSeconds: fullRecord.durationSeconds || 0,
        scrollDepth: fullRecord.scrollDepth || 0,
        sessionId: fullRecord.sessionId || null,
        isReturning: Boolean(fullRecord.isReturning),
        // Explicitly do NOT persist raw IPs, precise geolocation, ISP, or fingerprints
        ipHash: null,
        userAgent: null,
        country: null,
        city: null,
        region: null,
        latitude: null,
        longitude: null,
        isp: null,
        device: null,
        browser: null,
        os: null,
      },
    });
  } catch (err) {
    console.debug("Prisma write non-fatal fallback:", err);
  }

  loadStore();
  memoryStore.unshift(fullRecord);
  if (memoryStore.length > 400) memoryStore.pop();
  persistStore();

  return fullRecord;
}

export async function updatePageViewEngagement(params: {
  id?: string;
  sessionId?: string;
  path?: string;
  durationSeconds: number;
  scrollDepth?: number;
}) {
  const safeDuration = Math.max(0, Math.min(7200, Math.round(params.durationSeconds || 0)));
  const safeScroll =
    params.scrollDepth != null ? Math.max(0, Math.min(100, Math.round(params.scrollDepth))) : undefined;

  loadStore();
  const target = memoryStore.find(
    (r) =>
      (params.id && r.id === params.id) ||
      (params.sessionId && r.sessionId === params.sessionId && r.path === params.path && r.action === "PAGE_VIEW")
  );

  if (target) {
    target.durationSeconds = Math.max(target.durationSeconds || 0, safeDuration);
    if (safeScroll != null) {
      target.scrollDepth = Math.max(target.scrollDepth || 0, safeScroll);
    }
    persistStore();
  }

  try {
    if (params.id) {
      await prisma.pageView.update({
        where: { id: params.id },
        data: {
          durationSeconds: safeDuration,
          ...(safeScroll != null ? { scrollDepth: safeScroll } : {}),
        },
      });
    } else if (params.sessionId && params.path) {
      const match = await prisma.pageView.findFirst({
        where: { sessionId: params.sessionId, path: params.path, action: "PAGE_VIEW" },
        orderBy: { createdAt: "desc" },
      });
      if (match) {
        await prisma.pageView.update({
          where: { id: match.id },
          data: {
            durationSeconds: Math.max(match.durationSeconds || 0, safeDuration),
            ...(safeScroll != null ? { scrollDepth: Math.max(match.scrollDepth || 0, safeScroll) } : {}),
          },
        });
      }
    }
  } catch (err) {
    console.debug("Prisma engagement update non-fatal:", err);
  }
}

export async function getAnalyticsData() {
  let records: PageViewRecord[] = [];

  try {
    const prismaRecords = await prisma.pageView.findMany({
      where: {
        NOT: { id: { startsWith: "seed-" } },
      },
      take: 500,
      orderBy: { createdAt: "desc" },
    });

    if (prismaRecords.length > 0) {
      records = prismaRecords.map((r) => ({
        id: r.id,
        createdAt: r.createdAt,
        path: r.path,
        action: r.action || "PAGE_VIEW",
        pageTitle: r.pageTitle,
        referrer: r.referrer || "Direct",
        company: r.company,
        durationSeconds: r.durationSeconds || 0,
        scrollDepth: r.scrollDepth || 0,
        sessionId: r.sessionId,
        isReturning: Boolean(r.isReturning),
      }));
    }
  } catch (err) {
    console.debug("Prisma read failed, using memory/tmp fallback:", err);
  }

  if (records.length === 0) {
    records = loadStore();
  }

  const pageViews = records.filter((r) => !r.action || r.action === "PAGE_VIEW");
  const totalPageViews = pageViews.length;
  const uniqueSessions = new Set(pageViews.map((r) => r.sessionId).filter(Boolean));
  const returningSessions = new Set(
    pageViews.filter((r) => r.isReturning && r.sessionId).map((r) => r.sessionId)
  );

  const caseStudyViews = pageViews.filter((r) => r.path.startsWith("/work/"));
  const totalCaseStudyViews = caseStudyViews.length;
  const totalCaseStudySeconds = caseStudyViews.reduce((sum, r) => sum + (r.durationSeconds || 0), 0);
  const averageCaseStudyDuration =
    totalCaseStudyViews > 0 ? Math.round(totalCaseStudySeconds / totalCaseStudyViews) : 0;

  const resumeViews = records.filter((r) => r.action === "RESUME_VIEW").length;
  const resumeDownloads = records.filter((r) => r.action === "RESUME_DOWNLOAD").length;
  const contactClicks = records.filter((r) => r.action === "CONTACT_CLICK").length;
  const linkedInClicks = records.filter((r) => r.action === "LINKEDIN_CLICK").length;

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const viewsToday = pageViews.filter((r) => new Date(r.createdAt) >= startOfToday).length;

  // Company-link attribution (?c=company) — represents shared link source, NOT individual identity
  const companyMap: Record<string, PageViewRecord[]> = {};
  for (const r of records) {
    if (r.company && r.company.trim() && r.company.trim().toLowerCase() !== "unknown") {
      const key = r.company.trim();
      if (!companyMap[key]) companyMap[key] = [];
      companyMap[key].push(r);
    }
  }

  const companySources = Object.entries(companyMap)
    .map(([company, group]) => {
      const views = group.filter((g) => !g.action || g.action === "PAGE_VIEW");
      const sessions = new Set(group.map((g) => g.sessionId).filter(Boolean));
      const returning = group.some((g) => g.isReturning);
      const totalDurationSeconds = views.reduce((acc, cur) => acc + (cur.durationSeconds || 0), 0);
      const maxScrollDepth = Math.max(...views.map((cur) => cur.scrollDepth || 0), 0);
      const caseStudiesRead = Array.from(
        new Set(views.map((v) => v.path).filter((p) => p.startsWith("/work/")))
      );
      const pagesVisited = Array.from(new Set(views.map((v) => v.path).filter(Boolean)));
      const resumeInteractions = group.filter(
        (g) => g.action === "RESUME_VIEW" || g.action === "RESUME_DOWNLOAD"
      ).length;
      const contactInteractions = group.filter(
        (g) => g.action === "CONTACT_CLICK" || g.action === "LINKEDIN_CLICK"
      ).length;

      const timestamps = group.map((cur) => new Date(cur.createdAt).getTime()).sort((a, b) => a - b);

      return {
        company,
        sessions: sessions.size || 1,
        returning,
        pageViews: views.length,
        caseStudiesRead,
        pagesVisited,
        totalDurationSeconds,
        maxScrollDepth,
        resumeInteractions,
        contactInteractions,
        firstSeen: new Date(timestamps[0]).toISOString(),
        lastSeen: new Date(timestamps[timestamps.length - 1]).toISOString(),
      };
    })
    .sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime());

  // Case study breakdown
  const caseStudyMap: Record<
    string,
    { path: string; views: number; totalSeconds: number; maxScrollSum: number }
  > = {};
  for (const r of caseStudyViews) {
    if (!caseStudyMap[r.path]) {
      caseStudyMap[r.path] = { path: r.path, views: 0, totalSeconds: 0, maxScrollSum: 0 };
    }
    caseStudyMap[r.path].views += 1;
    caseStudyMap[r.path].totalSeconds += r.durationSeconds || 0;
    caseStudyMap[r.path].maxScrollSum += r.scrollDepth || 0;
  }

  const caseStudyStats = Object.values(caseStudyMap)
    .map((item) => ({
      path: item.path,
      views: item.views,
      averageDurationSeconds: item.views > 0 ? Math.round(item.totalSeconds / item.views) : 0,
      averageScrollDepth: item.views > 0 ? Math.round(item.maxScrollSum / item.views) : 0,
    }))
    .sort((a, b) => b.views - a.views);

  // 7-day engagement timeline
  const timeline: Array<{ day: string; views: number }> = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const start = new Date(d);
    start.setHours(0, 0, 0, 0);
    const end = new Date(d);
    end.setHours(23, 59, 59, 999);
    const views = pageViews.filter((r) => {
      const t = new Date(r.createdAt);
      return t >= start && t <= end;
    }).length;
    timeline.push({
      day: d.toLocaleDateString("en-US", { weekday: "short", month: "numeric", day: "numeric" }),
      views,
    });
  }

  const recentEvents = records.slice(0, 50).map((r) => ({
    id: r.id,
    createdAt: r.createdAt.toISOString(),
    path: r.path,
    action: r.action || "PAGE_VIEW",
    pageTitle: r.pageTitle || null,
    referrer: r.referrer || "Direct",
    company: r.company || null,
    durationSeconds: r.durationSeconds || 0,
    scrollDepth: r.scrollDepth || 0,
    isReturning: Boolean(r.isReturning),
  }));

  return {
    totalPageViews,
    uniqueSessions: uniqueSessions.size,
    returningSessions: returningSessions.size,
    viewsToday,
    totalCaseStudyViews,
    averageCaseStudyDuration,
    resumeViews,
    resumeDownloads,
    contactClicks,
    linkedInClicks,
    companySources,
    caseStudyStats,
    timeline,
    recentEvents,
  };
}

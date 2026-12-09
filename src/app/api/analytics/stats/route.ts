import { NextRequest, NextResponse } from "next/server";
import { getAnalyticsData } from "@/lib/analytics-storage";
import { verifyAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized access to analytics" },
      { status: 401 }
    );
  }

  try {
    const stats = await getAnalyticsData();
    return NextResponse.json(stats);
  } catch (error) {
    console.debug("Stats error:", error);
    return NextResponse.json({
      totalPageViews: 0,
      uniqueSessions: 0,
      returningSessions: 0,
      viewsToday: 0,
      totalCaseStudyViews: 0,
      averageCaseStudyDuration: 0,
      resumeViews: 0,
      resumeDownloads: 0,
      contactClicks: 0,
      linkedInClicks: 0,
      companySources: [],
      caseStudyStats: [],
      timeline: [],
      recentEvents: [],
    });
  }
}

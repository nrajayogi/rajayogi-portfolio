import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized access to diagnostics" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    mode: "Privacy-first first-party analytics",
    thirdPartyGeoRemoved: true,
    rawIpCollected: false,
    fingerprintingUsed: false,
    timestamp: new Date().toISOString(),
  });
}

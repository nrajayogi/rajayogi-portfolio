"use client";

import { usePathname } from "next/navigation";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { SiteHeader } from "@/components/v2/site-header";
import { SiteFooter } from "@/components/v2/site-footer";
import { RetroWebPreloader } from "@/components/v2/retro-web-preloader";

export function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4EF] text-[#171717]">
      <RetroWebPreloader />
      <AnalyticsTracker />
      <SiteHeader />
      <div id="main-content" className="flex-1">
        {children}
      </div>
      <SiteFooter />
    </div>
  );
}

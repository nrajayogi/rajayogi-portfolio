"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  Building2,
  Copy,
  Check,
  RefreshCw,
  Clock,
  FileText,
  Mail,
  BookOpen,
  Repeat,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

interface CompanySourceStat {
  company: string;
  sessions: number;
  returning: boolean;
  pageViews: number;
  caseStudiesRead: string[];
  pagesVisited: string[];
  totalDurationSeconds: number;
  maxScrollDepth: number;
  resumeInteractions: number;
  contactInteractions: number;
  firstSeen: string;
  lastSeen: string;
}

interface CaseStudyStat {
  path: string;
  views: number;
  averageDurationSeconds: number;
  averageScrollDepth: number;
}

interface RecentEvent {
  id: string;
  createdAt: string;
  path: string;
  action: string;
  pageTitle: string | null;
  referrer: string;
  company: string | null;
  durationSeconds: number;
  scrollDepth: number;
  isReturning: boolean;
}

interface AnalyticsPayload {
  totalPageViews: number;
  uniqueSessions: number;
  returningSessions: number;
  viewsToday: number;
  totalCaseStudyViews: number;
  averageCaseStudyDuration: number;
  resumeViews: number;
  resumeDownloads: number;
  contactClicks: number;
  linkedInClicks: number;
  companySources: CompanySourceStat[];
  caseStudyStats: CaseStudyStat[];
  timeline: Array<{ day: string; views: number }>;
  recentEvents: RecentEvent[];
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "0s";
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const rem = seconds % 60;
  return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
}

function formatRelativeTime(iso: string): string {
  const diff = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diff < 15) return "Just now";
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

const ACTION_LABELS: Record<string, string> = {
  PAGE_VIEW: "Page view",
  RESUME_VIEW: "Résumé viewed",
  RESUME_DOWNLOAD: "Résumé downloaded",
  CONTACT_CLICK: "Email clicked",
  LINKEDIN_CLICK: "LinkedIn clicked",
  EXTERNAL_LINK: "External link",
};

const TARGET_ROUTES = [
  { value: "/", label: "Homepage (/)" },
  { value: "/work/van-raam", label: "Van Raam: Lift Me Up (/work/van-raam)" },
  { value: "/work/homemade", label: "Homemade (/work/homemade)" },
  { value: "/work/universal-design-system", label: "Universal Design System (/work/universal-design-system)" },
  { value: "/work/c3ihub", label: "IIT Kanpur C3iHub (/work/c3ihub)" },
  { value: "/work/kda-tdr", label: "Kanpur Development Authority (/work/kda-tdr)" },
  { value: "/work/nadi-pulse", label: "Nadi Pulse (/work/nadi-pulse)" },
  { value: "/work/axal-power", label: "AXAL Power (/work/axal-power)" },
  { value: "/about", label: "About (/about)" },
];

export function Analytics() {
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [companyInput, setCompanyInput] = useState("");
  const [targetPath, setTargetPath] = useState("/");
  const [copied, setCopied] = useState(false);

  const fetchStats = useCallback(async (showSpinner = false) => {
    if (showSpinner) setRefreshing(true);
    try {
      const res = await fetch("/api/analytics/stats", { cache: "no-store" });
      if (res.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      if (!res.ok) throw new Error("Failed to fetch analytics");
      const json: AnalyticsPayload = await res.json();
      setData(json);
    } catch (err) {
      console.error("Analytics fetch error:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return (
      <div className="p-12 flex flex-col items-center justify-center text-neutral-400 gap-3">
        <RefreshCw size={22} className="animate-spin text-[#7A96FF]" />
        <p className="text-sm">Loading engagement summary...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-12 flex flex-col items-center justify-center text-neutral-400 gap-4">
        <p className="text-rose-300">Could not load analytics data.</p>
        <button
          onClick={() => fetchStats(true)}
          className="px-4 py-2 bg-[#244BFF] text-white rounded-[4px] text-sm font-medium cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://rajayogi-portfolio.vercel.app";
  const cleanTag = companyInput.trim();
  const generatedLink = `${origin}${targetPath}?c=${encodeURIComponent(cleanTag || "CompanyName")}`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const maxDayViews = Math.max(...(data.timeline || []).map((t) => t.views), 1);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8 space-y-10">
      {/* Privacy notice & refresh */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-[4px] bg-[#17181B] border border-white/10">
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-medium text-white">
              Privacy-conscious application link analytics
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-3xl">
              Tracks first-party portfolio engagement and shared link tags (<code className="text-neutral-200">?c=company</code>) without collecting raw IP addresses, third-party geolocation, browser fingerprints, or personal identities. Company tags indicate the source of a shared application link, not an individual viewer.
            </p>
          </div>
        </div>
        <button
          onClick={() => fetchStats(true)}
          disabled={refreshing}
          className="px-4 py-2.5 rounded-[4px] border border-white/15 bg-white/5 hover:bg-white/10 text-sm text-white flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Top engagement KPIs */}
      <section aria-label="Overall portfolio engagement" className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="p-5 rounded-[4px] bg-[#17181B] border border-white/10 space-y-1">
          <span className="text-sm text-neutral-400 flex items-center gap-1.5">
            <BarChart3 size={15} />
            Page views
          </span>
          <p className="text-3xl font-semibold text-white">{data.totalPageViews}</p>
          <p className="text-xs text-neutral-400">{data.viewsToday} today</p>
        </div>

        <div className="p-5 rounded-[4px] bg-[#17181B] border border-white/10 space-y-1">
          <span className="text-sm text-neutral-400 flex items-center gap-1.5">
            <BookOpen size={15} />
            Case study views
          </span>
          <p className="text-3xl font-semibold text-white">{data.totalCaseStudyViews}</p>
          <p className="text-xs text-neutral-400">
            Avg {formatDuration(data.averageCaseStudyDuration)} read
          </p>
        </div>

        <div className="p-5 rounded-[4px] bg-[#17181B] border border-white/10 space-y-1">
          <span className="text-sm text-neutral-400 flex items-center gap-1.5">
            <Building2 size={15} />
            Tagged links
          </span>
          <p className="text-3xl font-semibold text-white">{data.companySources.length}</p>
          <p className="text-xs text-neutral-400">Active ?c= sources</p>
        </div>

        <div className="p-5 rounded-[4px] bg-[#17181B] border border-white/10 space-y-1">
          <span className="text-sm text-neutral-400 flex items-center gap-1.5">
            <Repeat size={15} />
            Returning visits
          </span>
          <p className="text-3xl font-semibold text-white">{data.returningSessions}</p>
          <p className="text-xs text-neutral-400">of {data.uniqueSessions} sessions</p>
        </div>

        <div className="p-5 rounded-[4px] bg-[#17181B] border border-white/10 space-y-1">
          <span className="text-sm text-neutral-400 flex items-center gap-1.5">
            <FileText size={15} />
            Résumé
          </span>
          <p className="text-3xl font-semibold text-white">
            {data.resumeViews + data.resumeDownloads}
          </p>
          <p className="text-xs text-neutral-400">
            {data.resumeViews} views · {data.resumeDownloads} downloads
          </p>
        </div>

        <div className="p-5 rounded-[4px] bg-[#17181B] border border-white/10 space-y-1">
          <span className="text-sm text-neutral-400 flex items-center gap-1.5">
            <Mail size={15} />
            Contact clicks
          </span>
          <p className="text-3xl font-semibold text-white">
            {data.contactClicks + data.linkedInClicks}
          </p>
          <p className="text-xs text-neutral-400">
            {data.contactClicks} email · {data.linkedInClicks} LinkedIn
          </p>
        </div>
      </section>

      {/* Application Link Generator */}
      <section className="p-6 rounded-[4px] bg-[#17181B] border border-white/10 space-y-5">
        <div>
          <h2 className="text-lg font-medium text-white">Application link generator</h2>
          <p className="text-sm text-neutral-400 mt-1">
            Create a clean <code className="text-neutral-200">?c=company</code> URL for job applications so visits across your portfolio are attributed to that shared link.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="company-tag" className="text-sm text-neutral-300 block">
              Company / application tag
            </label>
            <input
              id="company-tag"
              type="text"
              value={companyInput}
              onChange={(e) => setCompanyInput(e.target.value)}
              placeholder="e.g. ASML, Philips, Booking, Adyen"
              className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#111214] border border-white/15 text-white placeholder-neutral-500 text-sm focus:border-[#244BFF] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="target-route" className="text-sm text-neutral-300 block">
              Destination page
            </label>
            <select
              id="target-route"
              value={targetPath}
              onChange={(e) => setTargetPath(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#111214] border border-white/15 text-white text-sm focus:border-[#244BFF] focus:outline-none"
            >
              {TARGET_ROUTES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3.5 rounded-[4px] bg-[#111214] border border-white/10">
          <code className="flex-1 text-sm text-[#8CA6FF] break-all select-all">
            {generatedLink}
          </code>
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-[4px] bg-[#244BFF] hover:bg-[#1A3CD6] text-white text-sm font-medium flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? "Copied" : "Copy link"}</span>
          </button>
        </div>
      </section>

      {/* Company Link Attribution Table */}
      <section className="p-6 rounded-[4px] bg-[#17181B] border border-white/10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-medium text-white">Visits by application link source</h2>
            <p className="text-sm text-neutral-400">
              Aggregated engagement from shared <code className="text-neutral-200">?c=</code> URLs.
            </p>
          </div>
          <span className="text-sm text-neutral-400">
            {data.companySources.length} {data.companySources.length === 1 ? "source" : "sources"}
          </span>
        </div>

        {data.companySources.length === 0 ? (
          <div className="p-8 rounded-[4px] bg-[#111214] border border-dashed border-white/15 text-center space-y-2">
            <p className="text-sm text-neutral-300">No tagged application visits recorded yet.</p>
            <p className="text-sm text-neutral-500 max-w-lg mx-auto">
              Share a link generated above in your next job application. When opened, page views, case study reading duration, and résumé clicks will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-neutral-400">
                  <th className="pb-3 pr-4 font-medium">Link source</th>
                  <th className="pb-3 pr-4 font-medium">Sessions</th>
                  <th className="pb-3 pr-4 font-medium">Case studies</th>
                  <th className="pb-3 pr-4 font-medium">Active read time</th>
                  <th className="pb-3 pr-4 font-medium">Max scroll</th>
                  <th className="pb-3 pr-4 font-medium">Résumé / Contact</th>
                  <th className="pb-3 font-medium">Last active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.companySources.map((src) => (
                  <tr key={src.company} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 pr-4 font-medium text-white">
                      {src.company}
                      {src.returning && (
                        <span className="ml-2 text-xs text-emerald-400">(Returning)</span>
                      )}
                    </td>
                    <td className="py-3.5 pr-4 text-neutral-300">
                      {src.sessions} ({src.pageViews} views)
                    </td>
                    <td className="py-3.5 pr-4 text-neutral-300">
                      {src.caseStudiesRead.length > 0 ? src.caseStudiesRead.join(", ") : "Home / About"}
                    </td>
                    <td className="py-3.5 pr-4 text-emerald-400 font-medium">
                      {formatDuration(src.totalDurationSeconds)}
                    </td>
                    <td className="py-3.5 pr-4 text-neutral-300">{src.maxScrollDepth}%</td>
                    <td className="py-3.5 pr-4 text-neutral-300">
                      {src.resumeInteractions} CV · {src.contactInteractions} contact
                    </td>
                    <td className="py-3.5 text-neutral-400">{formatRelativeTime(src.lastSeen)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Two-column breakdown: Case Studies + 7-Day Volume */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="p-6 rounded-[4px] bg-[#17181B] border border-white/10 space-y-4">
          <h2 className="text-lg font-medium text-white">Case study reading engagement</h2>
          {data.caseStudyStats.length === 0 ? (
            <p className="text-sm text-neutral-400 py-4">No case study views recorded yet.</p>
          ) : (
            <div className="divide-y divide-white/5">
              {data.caseStudyStats.map((cs) => (
                <div key={cs.path} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="text-white font-medium">{cs.path}</span>
                  <div className="flex items-center gap-4 text-neutral-300 shrink-0">
                    <span>{cs.views} views</span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <Clock size={13} />
                      {formatDuration(cs.averageDurationSeconds)}
                    </span>
                    <span className="text-neutral-400">{cs.averageScrollDepth}% scroll</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="p-6 rounded-[4px] bg-[#17181B] border border-white/10 space-y-4">
          <h2 className="text-lg font-medium text-white">7-day page views</h2>
          <div className="space-y-3 pt-1">
            {data.timeline.map((t) => (
              <div key={t.day} className="grid grid-cols-[90px_1fr_40px] items-center gap-3 text-sm">
                <span className="text-neutral-400">{t.day}</span>
                <div className="h-2.5 bg-white/5 rounded-[4px] overflow-hidden">
                  <div
                    className="h-full bg-[#244BFF] rounded-[4px]"
                    style={{ width: `${Math.round((t.views / maxDayViews) * 100)}%` }}
                  />
                </div>
                <span className="text-right text-neutral-200">{t.views}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Engagement Events */}
      <section className="p-6 rounded-[4px] bg-[#17181B] border border-white/10 space-y-4">
        <h2 className="text-lg font-medium text-white">Recent portfolio events</h2>
        {data.recentEvents.length === 0 ? (
          <p className="text-sm text-neutral-400 py-4">No events recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-neutral-400">
                  <th className="pb-3 pr-4 font-medium">Event</th>
                  <th className="pb-3 pr-4 font-medium">Page</th>
                  <th className="pb-3 pr-4 font-medium">Link source</th>
                  <th className="pb-3 pr-4 font-medium">Read time</th>
                  <th className="pb-3 pr-4 font-medium">Referrer</th>
                  <th className="pb-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.recentEvents.slice(0, 25).map((ev) => (
                  <tr key={ev.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-4 text-white">
                      {ACTION_LABELS[ev.action] || ev.action}
                      {ev.isReturning && (
                        <span className="ml-2 text-xs text-neutral-400">Returning</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-neutral-300">{ev.path}</td>
                    <td className="py-3 pr-4 text-[#8CA6FF]">{ev.company || "Direct"}</td>
                    <td className="py-3 pr-4 text-neutral-300">
                      {ev.durationSeconds > 0 ? formatDuration(ev.durationSeconds) : "0s"}
                    </td>
                    <td className="py-3 pr-4 text-neutral-400">{ev.referrer}</td>
                    <td className="py-3 text-neutral-400">{formatRelativeTime(ev.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

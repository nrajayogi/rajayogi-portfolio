"use client";

import { useState, useEffect } from "react";
import { Analytics } from "@/components/admin/analytics";
import { LogOut, ArrowUpRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("Logout error:", e);
    } finally {
      window.location.href = "/admin/login";
    }
  };

  if (!isMounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-[#111214] text-[#F5F4EF] font-sans">
      <header className="h-16 border-b border-white/10 bg-[#17181B] flex items-center justify-between px-6 sm:px-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-[4px] bg-[#244BFF]/20 border border-[#244BFF]/40 flex items-center justify-center text-[#7A96FF]">
            <ShieldCheck size={18} />
          </div>
          <div>
            <h1 className="font-semibold text-base text-white tracking-tight">
              Rajayogi Nandina — Private Analytics
            </h1>
            <p className="text-xs text-neutral-400">
              Privacy-first engagement &amp; shared application link attribution
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex items-center gap-1.5 text-sm text-neutral-300 hover:text-white px-3.5 py-2 rounded-[4px] border border-white/15 hover:bg-white/5 transition-colors"
          >
            <span>Open portfolio</span>
            <ArrowUpRight size={14} />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-rose-300 hover:text-rose-200 px-3.5 py-2 rounded-[4px] border border-rose-500/30 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign out</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        <Analytics />
      </main>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { GROUP_COLORS } from "@/data/senators";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-2xl border-b border-white/5 shadow-2xl">
      <div className="max-w-[1600px] mx-auto px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-2xl font-black tracking-tighter flex items-center hover:opacity-95 transition-opacity">
            <span className="bg-blue-600 text-white px-2.5 py-1 rounded-lg text-sm mr-2 shadow-lg shadow-blue-900/40">USA</span>
            <span className="text-white">SENATE</span>
            <span className="text-slate-600 ml-2 font-light hidden lg:inline">CONNECTION MAP 2026</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-5 flex-wrap justify-end">
          <Link
            href="/candidates-2026"
            className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition"
          >
            2026 candidates
          </Link>
          {Object.entries(GROUP_COLORS).map(([group, color]) => (
            <div key={group} className="flex items-center gap-2.5 text-[10px] text-slate-500 font-extrabold uppercase tracking-widest hover:text-slate-300 transition-colors cursor-default">
              <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.1)]" style={{ backgroundColor: color }} />
              {group}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

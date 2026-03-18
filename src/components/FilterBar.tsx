"use client";

import React from "react";
import { CONNECTION_TYPES } from "@/data/senators";
import { useAppDispatch, useAppSelector } from "@/store";
import { setFilterType } from "@/store/features/graphSlice";

export default function FilterBar() {
  const dispatch = useAppDispatch();
  const activeType = useAppSelector((state) => state.graph.filterType);
  const filters = ["all", ...Object.keys(CONNECTION_TYPES)];

  return (
    <div className="fixed top-[73px] left-0 right-0 z-40 bg-slate-900/60 backdrop-blur-md border-b border-white/5 py-3">
      <div className="max-w-[1600px] mx-auto px-8 flex items-center justify-center gap-3 overflow-x-auto no-scrollbar scroll-smooth">
        <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] whitespace-nowrap mr-3 opacity-70 flex items-center gap-2">
          <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" />
          FILTER BY
        </div>
        {filters.map((type) => (
          <button
            key={type}
            onClick={() => dispatch(setFilterType(type))}
            className={`px-5 py-2 rounded-xl text-[10px] font-black transition-all duration-500 whitespace-nowrap border uppercase tracking-widest ${
              activeType === type
                ? "bg-white text-slate-950 border-white shadow-[0_0_30px_rgba(255,255,255,0.2)] scale-105 z-10"
                : "bg-white/5 border-white/5 text-slate-500 hover:bg-white/10 hover:border-white/20 hover:text-slate-200"
            }`}
          >
            {type === "all" ? "SHOW ALL" : type.replace("/ESG", "").replace("Critics", "")}
          </button>
        ))}
      </div>
    </div>
  );
}

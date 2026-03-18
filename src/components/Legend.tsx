import React from "react";
import { CONNECTION_TYPES } from "@/data/senators";

export default function Legend() {
  return (
    <div className="fixed bottom-6 right-6 z-40 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-xl max-w-[200px]">
      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
        Connection Legend
      </h4>
      <div className="space-y-2.5">
        {Object.entries(CONNECTION_TYPES).map(([name, detail]) => (
          <div key={name} className="flex items-center gap-3 group">
            <div 
              className="w-10 h-0.5 rounded-full transition-transform group-hover:scale-x-110 origin-left" 
              style={{ backgroundColor: detail.color }} 
            />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-200 transition-colors">
              {name.replace("/ESG", "").replace("Critics", "")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

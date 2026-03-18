import React from "react";
import { MousePointer2, Move, ZoomIn } from "lucide-react";

export default function InfoPanel() {
  const items = [
    { icon: <Move size={14} />, text: "Drag nodes to rearrange" },
    { icon: <ZoomIn size={14} />, text: "Scroll to zoom" },
    { icon: <MousePointer2 size={14} />, text: "Hover for details" },
  ];

  return (
    <div className="fixed bottom-6 left-6 z-40 bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-xl">
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 text-slate-400">
            <div className="text-blue-500 bg-blue-500/10 p-1.5 rounded-lg">
              {item.icon}
            </div>
            <span className="text-xs font-semibold">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

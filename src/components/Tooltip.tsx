"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GROUP_COLORS } from "@/data/senators";
import { useAppSelector } from "@/store";

export default function Tooltip() {
  const { node, x, y } = useAppSelector((state) => state.graph.hoveredNode);

  if (!node) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ left: x + 20, top: y + 20 }}
        className="fixed z-[100] w-80 bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 pointer-events-none"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-black text-white leading-none tracking-tight">{node.id}</h3>
            <div className="flex items-center gap-2 mt-2">
              <div 
                className="w-3 h-3 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]" 
                style={{ backgroundColor: GROUP_COLORS[node.group] }} 
              />
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                {node.group} • {node.state}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2">
              Background info
            </span>
            <p className="text-[11px] text-slate-300 leading-relaxed font-bold">
              {node.bio}
            </p>
          </div>

          <div>
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2">
              Key Network Connections
            </span>
            <div className="flex flex-wrap gap-2">
              {node.connections.map((conn) => (
                <span 
                  key={conn}
                  className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[9px] text-blue-400 font-black uppercase tracking-widest"
                >
                  {conn}
                </span>
              ))}
            </div>
          </div>
          
          <div className="pt-3 border-t border-white/5 flex items-center justify-between">
            <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1 h-1 bg-slate-600 rounded-full" />
              {node.religion}
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

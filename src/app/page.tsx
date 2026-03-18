"use client";

import React from "react";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import SenateGraph from "@/components/SenateGraph";
import Tooltip from "@/components/Tooltip";
import InfoPanel from "@/components/InfoPanel";
import Legend from "@/components/Legend";

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#050810] selection:bg-blue-500/30">
      <Header />
      <FilterBar />
      
      <div className="w-full h-full pt-32">
        <SenateGraph />
      </div>

      <Tooltip />

      <InfoPanel />
      <Legend />

      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>
    </main>
  );
}

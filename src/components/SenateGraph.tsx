"use client";

import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import { SENATORS, GROUP_COLORS, CONNECTION_TYPES } from "@/data/senators";
import { useAppDispatch, useAppSelector } from "@/store";
import { setHoveredNode } from "@/store/features/graphSlice";
import type { Link, Node, Senator } from "@/types";

// Stable deduped senator data (not passed to D3 directly)
const seenIds = new Set<string>();
const SENATOR_DATA = SENATORS.filter((s) => {
  if (seenIds.has(s.id)) return false;
  seenIds.add(s.id);
  return true;
});

function buildLinks(nodes: Node[], filterType: string): Link[] {
  const links: Link[] = [];
  const added = new Set<string>();
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      if ((filterType === "all" || filterType === "State") && a.state === b.state) {
        const key = `${a.id}|${b.id}|State`;
        if (!added.has(key)) { added.add(key); links.push({ source: a.id, target: b.id, type: "State", label: a.state }); }
      }
      if (
        (filterType === "all" || filterType === "Religion") &&
        a.religion === b.religion &&
        ["Baptist", "Southern Baptist", "Catholic", "Mormon", "Lutheran", "Methodist"].includes(a.religion)
      ) {
        const key = `${a.id}|${b.id}|Religion`;
        if (!added.has(key)) { added.add(key); links.push({ source: a.id, target: b.id, type: "Religion", label: a.religion }); }
      }
      const shared = a.connections.filter((c) => b.connections.includes(c));
      for (const conn of shared) {
        if (filterType !== "all" && filterType !== conn) continue;
        const key = `${a.id}|${b.id}|${conn}`;
        if (!added.has(key)) { added.add(key); links.push({ source: a.id, target: b.id, type: conn, label: conn }); }
      }
    }
  }
  return links;
}

export default function SenateGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const initDone = useRef(false);
  const svgSel = useRef<d3.Selection<SVGSVGElement, unknown, null, undefined> | null>(null);
  const gSel = useRef<d3.Selection<SVGGElement, unknown, null, undefined> | null>(null);
  const simRef = useRef<d3.Simulation<Node, Link> | null>(null);
  // Store the live D3 nodes so we can copy their positions on re-render
  const liveNodesRef = useRef<Node[]>([]);

  const dispatch = useAppDispatch();
  const filterType = useAppSelector((state) => state.graph.filterType);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // --- One-time SVG/zoom init ---
    if (!initDone.current) {
      const svg = d3.select(svgRef.current);
      const g = svg.append("g");
      svgSel.current = svg;
      gSel.current = g;

      const zoom = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([0.15, 4])
        .on("zoom", (e) => g.attr("transform", e.transform));
      svg.call(zoom);

      initDone.current = true;
    }

    const g = gSel.current!;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Create FRESH mutable clones every time — D3 will assign index/vx/vy/x/y
    // Preserve previous positions so the graph doesn't jump on filter change
    const prevById: Record<string, {x?: number, y?: number}> = {};
    liveNodesRef.current.forEach(n => { if (n.id) prevById[n.id] = { x: n.x, y: n.y }; });

    const NODES: Node[] = (SENATOR_DATA as Senator[]).map((s) => {
      const prev = prevById[s.id];
      return { ...s, x: prev?.x, y: prev?.y };
    });
    liveNodesRef.current = NODES;

    // --- Exact replica of original HTML's render(filterType) ---
    g.selectAll("*").remove();
    if (simRef.current) simRef.current.stop();

    const links = buildLinks(NODES, filterType);

    const simulation = d3.forceSimulation<Node>(NODES)
      .force("link", d3.forceLink<Node, Link>(links).id((d) => d.id).distance((d) => {
        if (d.type === "State") return 60;
        if (d.type === "Mormon") return 70;
        return 120;
      }).strength(0.4))
      .force("charge", d3.forceManyBody().strength(-280))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide(30));

    simRef.current = simulation;

    // Links
    const linkSel = g.append("g").selectAll("line")
      .data(links)
      .enter().append("line")
      .attr("class", "link")
      .attr("stroke", (d) => (CONNECTION_TYPES[d.type] || { color: "#555" }).color)
      .attr("stroke-width", (d) => (CONNECTION_TYPES[d.type] || { width: 1 }).width)
      .attr("stroke-opacity", 0.55)
      .attr("stroke-linecap", "round")
      .attr("stroke-dasharray", (d) => (d.type === "Religion" ? "4,3" : null));

    // Nodes
    const nodeG = g.append("g").selectAll("g")
      .data(NODES)
      .enter().append("g")
      .attr("class", "node")
      .style("cursor", "pointer")
      .call(
        d3.drag<SVGGElement, Node>()
          .on("start", (event, d) => { if (!event.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
          .on("drag", (event, d) => { d.fx = event.x; d.fy = event.y; })
          .on("end", (event, d) => { if (!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; })
      )
      .on("mouseover", (event, d) => dispatch(setHoveredNode({ node: d, x: event.clientX, y: event.clientY })))
      .on("mousemove", (event, d) => dispatch(setHoveredNode({ node: d, x: event.clientX, y: event.clientY })))
      .on("mouseout", () => dispatch(setHoveredNode({ node: null, x: 0, y: 0 })));

    nodeG.append("circle")
      .attr("r", (d) => {
        const c = links.filter((l) => l.source === d.id || l.target === d.id).length;
        return Math.max(14, Math.min(28, 14 + c * 1.5));
      })
      .attr("fill", (d) => GROUP_COLORS[d.group] || "#777")
      .attr("stroke", (d) => d3.color(GROUP_COLORS[d.group] || "#777")?.brighter(1.2).toString() || "")
      .attr("stroke-width", 2)
      .style("filter", "drop-shadow(0 0 6px rgba(0,0,0,0.5))");

    nodeG.append("text")
      .text((d) => d.id.split(" ").pop() || d.id)
      .attr("dy", "0.35em")
      .attr("text-anchor", "middle")
      .style("font-size", "9px")
      .style("fill", "#dde")
      .style("font-weight", "600")
      .style("pointer-events", "none");

    simulation.on("tick", () => {
      linkSel
        .attr("x1", (d) => (d.source as Node).x ?? 0)
        .attr("y1", (d) => (d.source as Node).y ?? 0)
        .attr("x2", (d) => (d.target as Node).x ?? 0)
        .attr("y2", (d) => (d.target as Node).y ?? 0);
      nodeG.attr("transform", (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
    });

  }, [filterType, dispatch]);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      if (!simRef.current || !containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      simRef.current.force("center", d3.forceCenter(w / 2, h / 2)).alpha(0.3).restart();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden">
      <svg ref={svgRef} className="w-full h-full touch-none" />
    </div>
  );
}

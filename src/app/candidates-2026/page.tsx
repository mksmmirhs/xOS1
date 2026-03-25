"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";

type Party = "DEM" | "REP" | "ALL";
type Office = "H" | "S" | "ALL";
type ConnectionBucket = "ALL" | "OIL_GAS" | "DEFENSE_ARMS" | "BANKING" | "ISRAEL_AIPAC";

type Candidate = {
  candidate_id: string;
  name: string;
  party?: string | null;
  state?: string | null;
  office?: string | null;
  office_full?: string | null;
  incumbent_challenge_full?: string | null;
  candidate_status?: string | null;
  district?: string | null;
};

type FecResponse = {
  results: Candidate[];
  pagination?: {
    page: number;
    per_page: number;
    count?: number;
    pages?: number;
    hasMore?: boolean;
    rateLimited?: boolean;
  };
};

type ApiError = { error?: string };

function isFecResponse(v: unknown): v is FecResponse {
  if (!v || typeof v !== "object") return false;
  const obj = v as { results?: unknown };
  return Array.isArray(obj.results);
}

const US_STATES = [
  "ALL",
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT",
  "NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY",
  "DC",
] as const;

function cleanParty(p: string | null | undefined) {
  if (!p) return "—";
  if (p === "DEM") return "Democratic";
  if (p === "REP") return "Republican";
  return p;
}

function cleanOffice(o: string | null | undefined) {
  if (!o) return "—";
  if (o === "H") return "House";
  if (o === "S") return "Senate";
  if (o === "P") return "President";
  return o;
}

export default function Candidates2026Page() {
  const [party, setParty] = useState<Party>("ALL");
  const [office, setOffice] = useState<Office>("ALL");
  const [state, setState] = useState<(typeof US_STATES)[number]>("ALL");
  const [connectionBucket, setConnectionBucket] = useState<ConnectionBucket>("ALL");
  const [qInput, setQInput] = useState("");
  const [q, setQ] = useState("");

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(25);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<FecResponse | null>(null);

  const params = useMemo(() => {
    const p = new URLSearchParams();
    p.set("cycle", "2026");
    p.set("page", String(page));
    p.set("per_page", String(perPage));
    if (party !== "ALL") p.set("party", party);
    if (office !== "ALL") p.set("office", office);
    if (state !== "ALL") p.set("state", state);
    if (connectionBucket !== "ALL") p.set("connectionBucket", connectionBucket);
    if (q.trim().length > 0) p.set("q", q.trim());
    return p.toString();
  }, [party, office, state, connectionBucket, q, page, perPage]);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/candidates?${params}`, { cache: "no-store" });
        const json: unknown = await res.json();
        if (!res.ok) {
          const msg =
            typeof (json as ApiError | null)?.error === "string" ? (json as ApiError).error! : "Request failed";
          throw new Error(msg);
        }
        if (!isFecResponse(json)) throw new Error("Unexpected response format from API");
        if (!cancelled) setData(json);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Failed to load candidates";
        if (!cancelled) setError(msg);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [params]);

  const pagination = data?.pagination;
  const results = data?.results || [];

  return (
    <main className="relative min-h-screen w-full overflow-y-auto overflow-x-hidden bg-[#050810] selection:bg-blue-500/30">
      <Header />

      <div className="max-w-[1600px] mx-auto px-8 pt-32 pb-10">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
              US Federal candidates
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white mt-2">
              Candidates running in <span className="text-blue-400">2026</span>
            </h2>
            <p className="text-sm text-slate-400 font-semibold mt-2 max-w-2xl">
              Live data from the FEC API. Use filters to explore Republican and Democratic candidates by office and state.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 transition"
            >
              Back to map
            </Link>
          </div>
        </div>

        <div className="mt-8 bg-slate-950/40 border border-white/10 rounded-2xl p-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">
                Party
              </label>
              <select
                value={party}
                onChange={(e) => {
                  setParty(e.target.value as Party);
                  setPage(1);
                }}
                className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-bold outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                <option value="ALL">All</option>
                <option value="DEM">Democratic</option>
                <option value="REP">Republican</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">
                Office
              </label>
              <select
                value={office}
                onChange={(e) => {
                  setOffice(e.target.value as Office);
                  setPage(1);
                }}
                className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-bold outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                <option value="ALL">All</option>
                <option value="H">House</option>
                <option value="S">Senate</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">
                State
              </label>
              <select
                value={state}
                onChange={(e) => {
                  setState(e.target.value as (typeof US_STATES)[number]);
                  setPage(1);
                }}
                className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-bold outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                {US_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s === "ALL" ? "All states" : s}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">
                Search (name)
              </label>
              <div className="flex gap-2">
                <input
                  value={qInput}
                  onChange={(e) => setQInput(e.target.value)}
                  placeholder="e.g. Smith"
                  className="flex-1 bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-bold outline-none focus:ring-2 focus:ring-blue-500/40"
                />
                <button
                  onClick={() => {
                    setQ(qInput);
                    setPage(1);
                  }}
                  className="px-4 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-slate-200 transition border border-white/10"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="md:col-span-12">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">
                Connections (lobby / sector keywords)
              </label>
              <div className="flex gap-2 flex-wrap">
                {(
                  [
                    { id: "ALL", label: "All" },
                    { id: "OIL_GAS", label: "Oil & Gas" },
                    { id: "DEFENSE_ARMS", label: "Defense / Arms" },
                    { id: "BANKING", label: "Banking" },
                    { id: "ISRAEL_AIPAC", label: "Israel / AIPAC" },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      setConnectionBucket(b.id);
                      setPage(1);
                    }}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border uppercase transition whitespace-nowrap ${
                      connectionBucket === b.id
                        ? "bg-white text-slate-950 border-white shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                        : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20 hover:text-slate-200"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="text-xs text-slate-400 font-semibold">
              Cycle: <span className="text-slate-200 font-black">2026</span>
              {pagination ? (
                <>
                  {" "}
                  • Showing{" "}
                  <span className="text-slate-200 font-black">{results.length}</span> of{" "}
                  <span className="text-slate-200 font-black">
                    {typeof pagination.count === "number" ? pagination.count : "—"}
                  </span>
                </>
              ) : null}
              {pagination?.rateLimited ? (
                <div className="mt-2 text-[11px] text-amber-200 font-bold">
                  OpenFEC DEMO_KEY is rate-limited for connections. Set <code className="font-mono">FEC_API_KEY</code> for more reliable connection results.
                </div>
              ) : null}
            </div>

            <div className="flex items-center gap-3">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                Per page
              </div>
              <select
                value={perPage}
                onChange={(e) => {
                  setPerPage(Number(e.target.value));
                  setPage(1);
                }}
                className="bg-slate-900/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-bold outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                {[10, 25, 50, 100].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6">
          {error ? (
            <div className="bg-red-950/40 border border-red-500/30 rounded-2xl p-6 text-red-200 font-bold">
              <div className="text-sm">Failed to load candidates.</div>
              <div className="text-xs opacity-80 mt-1">{error}</div>
              <div className="text-xs opacity-80 mt-3">
                This uses the OpenFEC API. It falls back to <code className="font-mono">DEMO_KEY</code> if{" "}
                <code className="font-mono">FEC_API_KEY</code> is not set, which can be rate-limited.
              </div>
            </div>
          ) : (
            <div className="bg-slate-950/30 border border-white/10 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                  Candidate list
                </div>
                {loading ? (
                  <div className="text-xs text-slate-400 font-bold">Loading…</div>
                ) : null}
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-[900px] w-full">
                  <thead className="bg-white/5">
                    <tr className="text-left">
                      <th className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        Name
                      </th>
                      <th className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        Party
                      </th>
                      <th className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        Office
                      </th>
                      <th className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        State / District
                      </th>
                      <th className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        Status
                      </th>
                      <th className="px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        Incumbent?
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((c) => (
                      <tr key={c.candidate_id} className="border-t border-white/5 hover:bg-white/[0.04] transition">
                        <td className="px-6 py-4">
                          <div className="text-sm font-black text-white">{c.name}</div>
                          <div className="text-[10px] text-slate-500 font-bold mt-1">{c.candidate_id}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-200 font-bold">{cleanParty(c.party)}</td>
                        <td className="px-6 py-4 text-sm text-slate-200 font-bold">{cleanOffice(c.office)}</td>
                        <td className="px-6 py-4 text-sm text-slate-200 font-bold">
                          {c.state || "—"}
                          {c.office === "H" && c.district ? <span className="text-slate-400">-{c.district}</span> : null}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-200 font-bold">{c.candidate_status || "—"}</td>
                        <td className="px-6 py-4 text-sm text-slate-200 font-bold">{c.incumbent_challenge_full || "—"}</td>
                      </tr>
                    ))}
                    {!loading && results.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-10 text-sm text-slate-400 font-bold">
                          No candidates found for the current filters.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between gap-4 flex-wrap">
                <div className="text-xs text-slate-500 font-bold">
                  {pagination ? (
                    pagination.pages ? `Page ${pagination.page} of ${pagination.pages}` : `Page ${pagination.page}`
                  ) : (
                    "—"
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    disabled={loading || page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border border-white/10 bg-white/5 text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10 transition"
                  >
                    Prev
                  </button>
                  <button
                    disabled={
                      loading ||
                      (pagination?.hasMore !== undefined
                        ? !pagination.hasMore
                        : pagination?.pages !== undefined
                          ? page >= pagination.pages
                          : false)
                    }
                    onClick={() => setPage((p) => p + 1)}
                    className="px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border border-white/10 bg-white/5 text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10 transition"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>
    </main>
  );
}


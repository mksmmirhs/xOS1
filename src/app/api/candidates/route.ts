import { NextResponse } from "next/server";
import { SENATORS } from "@/data/senators";

export const runtime = "nodejs";

function pick(params: URLSearchParams, key: string) {
  const v = params.get(key);
  return v === null ? undefined : v;
}

function clampInt(value: string | undefined, fallback: number, min: number, max: number) {
  const n = value ? Number.parseInt(value, 10) : Number.NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

type ConnectionBucket = "ALL" | "OIL_GAS" | "DEFENSE_ARMS" | "BANKING" | "ISRAEL_AIPAC";

type FecCandidate = {
  candidate_id: string;
  name: string;
  party?: string | null;
  state?: string | null;
  office?: string | null;
  district?: string | null;
  incumbent_challenge_full?: string | null;
  candidate_status?: string | null;
};

type FecSearchResponse = {
  results: FecCandidate[];
  pagination?: {
    page?: number;
    per_page?: number;
    count?: number;
    pages?: number;
  };
};

type FecCommittee = Partial<Record<string, unknown>> & { name?: string | null };

type FecCommitteeResponse = {
  results: FecCommittee[];
  pagination?: {
    pages?: number;
  };
};

const CONNECTION_KEYWORDS: Record<Exclude<ConnectionBucket, "ALL">, string[]> = {
  OIL_GAS: ["EXXON", "CHEVRON", "SHELL", "BP", "CONOCOPHILLIPS", "TOTAL", "PHILLIPS 66", "OIL", "GAS", "PETROLEUM"],
  DEFENSE_ARMS: ["LOCKHEED", "BOEING", "RAYTHEON", "NORTHROP", "GENERAL DYNAMICS", "L3HARRIS", "BAE", "THALES"],
  BANKING: ["GOLDMAN", "JPMORGAN", "MORGAN STANLEY", "CITI", "CITIGROUP", "WELLS FARGO", "BANK OF AMERICA", "UBS"],
  ISRAEL_AIPAC: ["AIPAC", "J STREET", "AMCHA", "ISRAEL"],
};

const REPO_BUCKET_TAGS: Record<Exclude<ConnectionBucket, "ALL">, string[]> = {
  OIL_GAS: ["Oil & Gas"],
  DEFENSE_ARMS: ["Defense"],
  BANKING: ["Goldman Sachs", "Finance", "BlackRock/ESG"],
  ISRAEL_AIPAC: ["AIPAC", "Israel"],
};

function lastNameFromFullName(fullName: string): string {
  const trimmed = fullName.trim();
  // Candidate names from OpenFEC often look like "LAST, FIRST"
  const commaSplit = trimmed.split(",");
  if (commaSplit.length > 1) return commaSplit[0].trim().toLowerCase();
  // Senator ids are "First Last"
  const parts = trimmed.split(/\s+/);
  return parts[parts.length - 1]?.trim().toLowerCase() || "";
}

const SENATOR_BUCKETS_BY_LASTNAME: Map<string, Set<Exclude<ConnectionBucket, "ALL">>> = new Map();
for (const s of SENATORS) {
  const last = lastNameFromFullName(s.id);
  if (!last) continue;
  const allTags = new Set<string>([...s.connections, ...s.tags]);

  const bucketSet: Set<Exclude<ConnectionBucket, "ALL">> = new Set();
  for (const [bucket, matchTags] of Object.entries(REPO_BUCKET_TAGS) as Array<[Exclude<ConnectionBucket, "ALL">, string[]]>) {
    if (matchTags.some((t) => allTags.has(t))) bucketSet.add(bucket);
  }
  if (bucketSet.size > 0) SENATOR_BUCKETS_BY_LASTNAME.set(last, bucketSet);
}

function normalizeText(v: unknown): string {
  return typeof v === "string" ? v.toLowerCase() : "";
}

function bucketMatchesCommittee(bucket: ConnectionBucket, committee: FecCommittee): boolean {
  if (bucket === "ALL") return false;
  const keywords = CONNECTION_KEYWORDS[bucket];
  if (!keywords || keywords.length === 0) return false;

  const haystack = [
    committee.name,
    (committee as Record<string, unknown>).affiliated_committee_name,
    (committee as Record<string, unknown>).affiliated_committee_label,
    (committee as Record<string, unknown>).connected_organization,
    (committee as Record<string, unknown>).connected_organization_name,
  ]
    .map(normalizeText)
    .filter((s) => s.length > 0)
    .join(" ");

  for (const kw of keywords) {
    if (haystack.includes(kw.toLowerCase())) return true;
  }
  return false;
}

function parseConnectionBucket(v: string | undefined): ConnectionBucket {
  const allowed: ConnectionBucket[] = ["ALL", "OIL_GAS", "DEFENSE_ARMS", "BANKING", "ISRAEL_AIPAC"];
  if (!v) return "ALL";
  return allowed.includes(v as ConnectionBucket) ? (v as ConnectionBucket) : "ALL";
}

class FecUpstreamError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function GET(req: Request) {
  // OpenFEC supports a public `DEMO_KEY` with stricter rate limits.
  // If the user doesn't provide `FEC_API_KEY`, we still show real data via `DEMO_KEY`.
  const apiKey = process.env.FEC_API_KEY ?? "DEMO_KEY";

  const url = new URL(req.url);
  const qs = url.searchParams;

  const cycle = clampInt(pick(qs, "cycle"), 2026, 1970, 2100);
  const office = pick(qs, "office"); // H | S | P
  const state = pick(qs, "state"); // e.g. TX
  const party = pick(qs, "party"); // e.g. DEM | REP
  const q = (pick(qs, "q") || "").trim();
  const connectionBucket = parseConnectionBucket(pick(qs, "connectionBucket"));

  const per_page = clampInt(pick(qs, "per_page"), 25, 1, 100);
  const page = clampInt(pick(qs, "page"), 1, 1, 1000);
  const usingDemoKey = !process.env.FEC_API_KEY;

  const candidatesEndpoint =
    q.length > 0
      ? "https://api.open.fec.gov/v1/candidates/search/"
      : "https://api.open.fec.gov/v1/candidates/";

  const maxScanPages = usingDemoKey ? 3 : 50;
  const maxCandidatesToCheck = usingDemoKey ? 25 : 250;
  const maxCommitteePagesToCheck = usingDemoKey ? 1 : 5;

  async function fetchCandidatesPage(scanPage: number, scanPerPage: number): Promise<FecSearchResponse> {
    const fecUrl = new URL(candidatesEndpoint);
    fecUrl.searchParams.set("api_key", apiKey);
    fecUrl.searchParams.set("cycle", String(cycle));
    fecUrl.searchParams.set("per_page", String(scanPerPage));
    fecUrl.searchParams.set("page", String(scanPage));
    fecUrl.searchParams.set("sort", "name");

    if (office) fecUrl.searchParams.set("office", office);
    if (state) fecUrl.searchParams.set("state", state);
    if (party) fecUrl.searchParams.set("party", party);
    if (q.length > 0) fecUrl.searchParams.set("q", q);

    const res = await fetch(fecUrl.toString(), {
      headers: {
        accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new FecUpstreamError(res.status, `FEC request failed (${res.status}): ${text.slice(0, 300)}`);
    }

    return (await res.json()) as FecSearchResponse;
  }

  async function candidateMatchesBucket(candidateId: string, memo: Map<string, boolean>): Promise<boolean> {
    const cached = memo.get(candidateId);
    if (cached !== undefined) return cached;

    const committeePerPage = 100;

    const committeesEndpoint = `https://api.open.fec.gov/v1/candidate/${encodeURIComponent(candidateId)}/committees/`;

    try {
      let committeePage = 1;
      let committeePages = Infinity;
      const maxCommitteePages = maxCommitteePagesToCheck;

      while (committeePage <= committeePages && committeePage <= maxCommitteePages) {
        const committeesUrl = new URL(committeesEndpoint);
        committeesUrl.searchParams.set("api_key", apiKey);
        committeesUrl.searchParams.set("cycle", String(cycle));
        committeesUrl.searchParams.set("per_page", String(committeePerPage));
        committeesUrl.searchParams.set("page", String(committeePage));

        const res = await fetch(committeesUrl.toString(), {
          headers: {
            accept: "application/json",
          },
          cache: "no-store",
        });

        if (!res.ok) {
          throw new FecUpstreamError(res.status, `FEC committees request failed (${res.status}) for ${candidateId}`);
        }

        const data = (await res.json()) as FecCommitteeResponse;
        const committees = Array.isArray(data.results) ? data.results : [];

        for (const committee of committees) {
          if (bucketMatchesCommittee(connectionBucket, committee)) {
            memo.set(candidateId, true);
            return true;
          }
        }

        if (typeof data.pagination?.pages === "number") committeePages = data.pagination.pages;
        if (typeof data.pagination?.pages !== "number" && committees.length === 0) break;
        committeePage++;
      }
    } catch (e) {
      // Rate-limit or temporary FEC issues: treat as no match to avoid failing the whole request.
      // But if DEMO_KEY is rate-limited, we need to stop the overall scan to avoid 502s.
      if (e instanceof FecUpstreamError && e.status === 429) throw e;
    }

    memo.set(candidateId, false);
    return false;
  }

  if (connectionBucket === "ALL") {
    try {
      const data = await fetchCandidatesPage(page, per_page);
      return NextResponse.json(data, { status: 200 });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "FEC request failed";
      return NextResponse.json({ error: msg }, { status: 502 });
    }
  }

  const targetStart = (page - 1) * per_page;
  const targetEnd = page * per_page;

  // Without an API key, the DEMO_KEY is heavily rate-limited.
  // In that mode we approximate “connections” using the repo’s senator connection tags.
  if (usingDemoKey) {
    // Keep OpenFEC call volume low with DEMO_KEY (rate-limited).
    const repoMaxScanPages = 5;
    const repoScanPerPage = 100;

    const repoMatches: FecCandidate[] = [];
    let repoScanPage = 1;
    let repoScanPages = Infinity;
    let rateLimited = false;

    while (repoMatches.length < targetEnd && repoScanPage <= repoScanPages && repoScanPage <= repoMaxScanPages) {
      let searchPage: FecSearchResponse;
      try {
        searchPage = await fetchCandidatesPage(repoScanPage, repoScanPerPage);
      } catch (e) {
        if (e instanceof FecUpstreamError && e.status === 429) {
          rateLimited = true;
          break;
        }
        const msg = e instanceof Error ? e.message : "FEC request failed";
        return NextResponse.json({ error: msg }, { status: 502 });
      }

      if (typeof searchPage.pagination?.pages === "number") {
        repoScanPages = searchPage.pagination.pages;
      }

      const candidates = Array.isArray(searchPage.results) ? searchPage.results : [];
      for (const c of candidates) {
        if (repoMatches.length >= targetEnd) break;
        const last = lastNameFromFullName(c.name);
        const bucketSet = SENATOR_BUCKETS_BY_LASTNAME.get(last);
        if (bucketSet?.has(connectionBucket as Exclude<ConnectionBucket, "ALL">)) repoMatches.push(c);
      }

      repoScanPage++;
    }

    const capReached = repoScanPage > repoMaxScanPages;
    const exhausted = repoScanPage > repoScanPages;
    const hasMore = !rateLimited && repoMatches.length >= targetEnd && !capReached && !exhausted;

    return NextResponse.json(
      {
        results: repoMatches.slice(targetStart, targetEnd),
        pagination: { page, per_page, hasMore, rateLimited },
      },
      { status: 200 },
    );
  }

  const scanPerPage = 100;
  const matches: FecCandidate[] = [];
  const memo = new Map<string, boolean>();

  let scanPage = 1;
  let scanPages = Infinity;
  let checkedCandidates = 0;
  let rateLimited = false;

  while (
    matches.length < targetEnd &&
    scanPage <= scanPages &&
    scanPage <= maxScanPages &&
    checkedCandidates < maxCandidatesToCheck
  ) {
    let searchPage: FecSearchResponse;
    try {
      searchPage = await fetchCandidatesPage(scanPage, scanPerPage);
    } catch (e) {
      if (e instanceof FecUpstreamError && e.status === 429) {
        rateLimited = true;
        break;
      }
      const msg = e instanceof Error ? e.message : "FEC request failed";
      return NextResponse.json({ error: msg }, { status: 502 });
    }

    if (typeof searchPage.pagination?.pages === "number") {
      scanPages = searchPage.pagination.pages;
    }

    const candidates = Array.isArray(searchPage.results) ? searchPage.results : [];
    for (const c of candidates) {
      if (matches.length >= targetEnd) break;
      if (checkedCandidates >= maxCandidatesToCheck) break;
      checkedCandidates++;
      try {
        if (await candidateMatchesBucket(c.candidate_id, memo)) {
          matches.push(c);
        }
      } catch (e) {
        if (e instanceof FecUpstreamError && e.status === 429) {
          rateLimited = true;
          break;
        }
        throw e;
      }
    }

    if (rateLimited) break;
    if (scanPage >= scanPages) break;
    scanPage++;
  }

  const capReached = scanPage >= maxScanPages || checkedCandidates >= maxCandidatesToCheck;
  const hasMore =
    !rateLimited && matches.length >= targetEnd && !capReached && scanPage < scanPages;

  const pageResults = matches.slice(targetStart, targetEnd);
  return NextResponse.json(
    {
      results: pageResults,
      pagination: { page, per_page, hasMore, rateLimited },
    },
    { status: 200 },
  );
}


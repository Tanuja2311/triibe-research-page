"use client";

import { useState, useMemo } from "react";

type Respondent = {
  id: number;
  region: string;
  budget: string;
  orgType: string;
  sdgs: number[];
  barriers: string[];
  hours: number;
  marginalized: "yes" | "no";
  country: string;
};

const SEED_DATA: Respondent[] = [
  { id: 1,  region: "North America", budget: "<$50k",    orgType: "501(c)(3)",    sdgs: [4, 10],    barriers: ["Funding", "Burnout"],              hours: 35, marginalized: "yes", country: "USA" },
  { id: 2,  region: "Africa",        budget: "<$50k",    orgType: "NGO",          sdgs: [1, 2],     barriers: ["Funding", "Staff capacity"],       hours: 45, marginalized: "yes", country: "Kenya" },
  { id: 3,  region: "Europe",        budget: "$50k-250k",orgType: "Foundation",   sdgs: [13, 15],   barriers: ["Bureaucracy", "Funding"],          hours: 30, marginalized: "no",  country: "Germany" },
  { id: 4,  region: "South America", budget: "<$50k",    orgType: "NGO",          sdgs: [5, 10],    barriers: ["Burnout", "Visibility"],           hours: 40, marginalized: "yes", country: "Brazil" },
  { id: 5,  region: "Asia",          budget: "$50k-250k",orgType: "Social Ent.",  sdgs: [8, 9],     barriers: ["Funding", "Tech access"],          hours: 50, marginalized: "no",  country: "India" },
  { id: 6,  region: "North America", budget: "$50k-250k",orgType: "501(c)(3)",    sdgs: [3, 10],    barriers: ["Staff capacity", "Burnout"],       hours: 25, marginalized: "no",  country: "Canada" },
  { id: 7,  region: "Africa",        budget: "<$50k",    orgType: "CBO",          sdgs: [6, 11],    barriers: ["Funding", "Infrastructure"],       hours: 55, marginalized: "yes", country: "Nigeria" },
  { id: 8,  region: "Asia",          budget: "<$50k",    orgType: "NGO",          sdgs: [4, 17],    barriers: ["Funding", "Bureaucracy"],          hours: 38, marginalized: "yes", country: "Philippines" },
  { id: 9,  region: "Europe",        budget: "$250k-1M", orgType: "Foundation",   sdgs: [10, 16],   barriers: ["Bureaucracy"],                     hours: 20, marginalized: "no",  country: "Netherlands" },
  { id: 10, region: "North America", budget: "<$50k",    orgType: "501(c)(3)",    sdgs: [5, 16],    barriers: ["Funding", "Visibility"],           hours: 30, marginalized: "yes", country: "USA" },
  { id: 11, region: "Oceania",       budget: "$50k-250k",orgType: "NGO",          sdgs: [14, 15],   barriers: ["Funding", "Staff capacity"],       hours: 22, marginalized: "no",  country: "Australia" },
  { id: 12, region: "Africa",        budget: "<$50k",    orgType: "CBO",          sdgs: [2, 6],     barriers: ["Funding", "Infrastructure"],       hours: 60, marginalized: "yes", country: "Ghana" },
  { id: 13, region: "South America", budget: "$50k-250k",orgType: "Social Ent.",  sdgs: [8, 10],    barriers: ["Visibility", "Burnout"],           hours: 35, marginalized: "yes", country: "Colombia" },
  { id: 14, region: "North America", budget: "$250k-1M", orgType: "Foundation",   sdgs: [3, 4],     barriers: ["Staff capacity"],                  hours: 15, marginalized: "no",  country: "USA" },
  { id: 15, region: "Asia",          budget: "<$50k",    orgType: "NGO",          sdgs: [1, 5],     barriers: ["Funding", "Tech access"],          hours: 48, marginalized: "yes", country: "Bangladesh" },
  { id: 16, region: "Europe",        budget: "$50k-250k",orgType: "Social Ent.",  sdgs: [9, 11],    barriers: ["Bureaucracy", "Funding"],          hours: 28, marginalized: "no",  country: "Spain" },
  { id: 17, region: "Africa",        budget: "<$50k",    orgType: "NGO",          sdgs: [4, 10],    barriers: ["Funding", "Burnout"],              hours: 42, marginalized: "yes", country: "Uganda" },
  { id: 18, region: "North America", budget: "$50k-250k",orgType: "501(c)(3)",    sdgs: [10, 13],   barriers: ["Visibility", "Funding"],           hours: 32, marginalized: "yes", country: "USA" },
  { id: 19, region: "Asia",          budget: "$250k-1M", orgType: "Foundation",   sdgs: [3, 17],    barriers: ["Bureaucracy", "Staff capacity"],   hours: 18, marginalized: "no",  country: "Japan" },
  { id: 20, region: "South America", budget: "<$50k",    orgType: "CBO",          sdgs: [1, 11],    barriers: ["Funding", "Infrastructure"],       hours: 52, marginalized: "yes", country: "Peru" },
  { id: 21, region: "Africa",        budget: "<$50k",    orgType: "Social Ent.",  sdgs: [8, 9],     barriers: ["Tech access", "Funding"],          hours: 44, marginalized: "yes", country: "Rwanda" },
  { id: 22, region: "Europe",        budget: "$50k-250k",orgType: "NGO",          sdgs: [5, 16],    barriers: ["Bureaucracy", "Burnout"],          hours: 26, marginalized: "no",  country: "France" },
  { id: 23, region: "North America", budget: "<$50k",    orgType: "501(c)(3)",    sdgs: [4, 5],     barriers: ["Funding", "Burnout"],              hours: 38, marginalized: "yes", country: "Mexico" },
  { id: 24, region: "Asia",          budget: "$50k-250k",orgType: "NGO",          sdgs: [6, 13],    barriers: ["Funding", "Visibility"],           hours: 33, marginalized: "no",  country: "Indonesia" },
];

const SDG_LABELS: Record<number, string> = {
  1: "No Poverty", 2: "Zero Hunger", 3: "Good Health", 4: "Quality Education",
  5: "Gender Equality", 6: "Clean Water", 8: "Decent Work", 9: "Industry & Innovation",
  10: "Reduced Inequalities", 11: "Sustainable Cities", 13: "Climate Action",
  14: "Life Below Water", 15: "Life on Land", 16: "Peace & Justice", 17: "Partnerships",
};

const REGIONS    = ["All", ...Array.from(new Set(SEED_DATA.map(d => d.region))).sort()];
const BUDGETS    = ["All", "<$50k", "$50k-250k", "$250k-1M", "$1M+"];
const ORG_TYPES  = ["All", ...Array.from(new Set(SEED_DATA.map(d => d.orgType))).sort()];
const SDGS_LIST  = Array.from(new Set(SEED_DATA.flatMap(d => d.sdgs))).sort((a, b) => a - b);
const MARGINS    = ["All", "yes", "no"];

const ALL_BARRIERS = ["Funding", "Burnout", "Staff capacity", "Bureaucracy", "Visibility", "Tech access", "Infrastructure"];

function median(nums: number[]) {
  if (!nums.length) return 0;
  const s = [...nums].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

function barWidth(val: number, max: number) {
  return max === 0 ? "0%" : `${Math.round((val / max) * 100)}%`;
}

type Filters = { region: string; budget: string; orgType: string; sdg: string; marginalized: string };

function FilterSelect({ label, value, options, onChange }: {
  label: string; value: string; options: string[]; onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-400 uppercase tracking-widest">{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="rounded-lg border border-[#C0DD97]/40 bg-[#1a1a1a] px-3 py-2 text-sm text-white focus:border-[#1A6B3C] focus:outline-none"
      >
        {options.map(o => <option key={o} value={o}>{o === "yes" ? "Marginalized" : o === "no" ? "Non-marginalized" : o}</option>)}
      </select>
    </div>
  );
}

export default function ReportsPage() {
  const [filters, setFilters] = useState<Filters>({
    region: "All", budget: "All", orgType: "All", sdg: "All", marginalized: "All",
  });

  const set = (key: keyof Filters) => (v: string) => setFilters(f => ({ ...f, [key]: v }));

  const data = useMemo(() => SEED_DATA.filter(d => {
    if (filters.region !== "All" && d.region !== filters.region) return false;
    if (filters.budget !== "All" && d.budget !== filters.budget) return false;
    if (filters.orgType !== "All" && d.orgType !== filters.orgType) return false;
    if (filters.sdg !== "All" && !d.sdgs.includes(Number(filters.sdg))) return false;
    if (filters.marginalized !== "All" && d.marginalized !== filters.marginalized) return false;
    return true;
  }), [filters]);

  const countries = useMemo(() => Array.from(new Set(data.map(d => d.country))).sort(), [data]);
  const marginalizedPct = data.length ? Math.round((data.filter(d => d.marginalized === "yes").length / data.length) * 100) : 0;
  const medHours = median(data.map(d => d.hours));
  const estFTE = data.length ? (data.reduce((s, d) => s + d.hours, 0) / data.length / 40).toFixed(1) : "0";

  const barrierCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ALL_BARRIERS.forEach(b => { counts[b] = 0; });
    data.forEach(d => d.barriers.forEach(b => { counts[b] = (counts[b] || 0) + 1; }));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [data]);

  const topBarrier = barrierCounts[0]?.[0] ?? "—";
  const maxBarrier = barrierCounts[0]?.[1] ?? 1;

  const sdgCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    SDGS_LIST.forEach(s => { counts[s] = 0; });
    data.forEach(d => d.sdgs.forEach(s => { counts[s] = (counts[s] || 0) + 1; }));
    return Object.entries(counts)
      .map(([k, v]) => ({ id: Number(k), label: SDG_LABELS[Number(k)] ?? `SDG ${k}`, count: v }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  const topSDG = sdgCounts[0] ? `SDG ${sdgCounts[0].id}: ${sdgCounts[0].label}` : "—";
  const maxSDG = sdgCounts[0]?.count ?? 1;

  const hourBins = useMemo(() => {
    const bins = [
      { label: "1-10",  min: 1,  max: 10  },
      { label: "11-20", min: 11, max: 20  },
      { label: "21-30", min: 21, max: 30  },
      { label: "31-40", min: 31, max: 40  },
      { label: "40+",   min: 41, max: 999 },
    ];
    return bins.map(b => ({ ...b, count: data.filter(d => d.hours >= b.min && d.hours <= b.max).length }));
  }, [data]);
  const maxHours = Math.max(...hourBins.map(b => b.count), 1);

  const budgetCounts = useMemo(() => {
    const order = ["<$50k", "$50k-250k", "$250k-1M", "$1M+"];
    const counts: Record<string, number> = {};
    order.forEach(b => { counts[b] = 0; });
    data.forEach(d => { counts[d.budget] = (counts[d.budget] || 0) + 1; });
    return order.map(b => [b, counts[b]] as [string, number]);
  }, [data]);
  const maxBudget = Math.max(...budgetCounts.map(([, v]) => v), 1);

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#111111]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="https://triibe.org" className="text-xl font-bold tracking-tight text-white">
            TRIIBE
          </a>
          <div className="hidden gap-8 text-sm text-gray-400 sm:flex">
            {["Fellowship", "Talks", "I00", "Reports"].map(item => (
              <a
                key={item}
                href={item === "Reports" ? "/reports" : `https://triibe.org/${item.toLowerCase()}`}
                className={`transition-colors hover:text-white ${item === "Reports" ? "text-[#1A6B3C]" : ""}`}
              >
                {item}
              </a>
            ))}
          </div>
          <a
            href="https://triibe.org/apply"
            className="rounded-full bg-[#1A6B3C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2D7A4B]"
          >
            Apply
          </a>
        </div>
      </nav>

      {/* Hero */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#1A6B3C]">TRIIBE</p>
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-white">Reports</h1>
        <p className="max-w-xl text-lg text-gray-400">
          The TRIIBE Index captures the pulse of next-gen nonprofit founders worldwide.
        </p>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-[65px] z-40 border-y border-white/10 bg-[#111111]/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-wrap gap-4">
            <FilterSelect label="Region"              value={filters.region}      options={REGIONS}                                                         onChange={set("region")} />
            <FilterSelect label="Budget"              value={filters.budget}      options={BUDGETS}                                                         onChange={set("budget")} />
            <FilterSelect label="Org type"            value={filters.orgType}     options={ORG_TYPES}                                                       onChange={set("orgType")} />
            <FilterSelect label="SDG"                 value={filters.sdg}         options={["All", ...SDGS_LIST.map(String)]}                               onChange={set("sdg")} />
            <FilterSelect label="Marginalized identity" value={filters.marginalized} options={MARGINS}                                                      onChange={set("marginalized")} />
            {Object.values(filters).some(v => v !== "All") && (
              <button
                onClick={() => setFilters({ region: "All", budget: "All", orgType: "All", sdg: "All", marginalized: "All" })}
                className="self-end rounded-lg border border-white/20 px-3 py-2 text-sm text-gray-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10 space-y-12">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { value: data.length,        label: "Respondents",          sub: `${countries.length} countries` },
            { value: countries.length,   label: "Countries represented",sub: `${marginalizedPct}% marginalized` },
            { value: `${medHours}h`,     label: "Median hrs/week",      sub: `~${estFTE} FTE` },
            { value: topSDG.split(":")[0], label: "Top SDG focus",      sub: topSDG.split(":")[1]?.trim() ?? "" },
            { value: topBarrier,         label: "Biggest barrier",      sub: `${barrierCounts[0]?.[1] ?? 0} mentions` },
          ].map(({ value, label, sub }) => (
            <div key={label} className="rounded-xl bg-[#EAF3DE] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1A6B3C] mb-1">{label}</p>
              <p className="text-3xl font-bold text-[#111111] leading-tight">{value}</p>
              <p className="mt-1 text-xs text-[#1A6B3C]/70">{sub}</p>
            </div>
          ))}
        </div>

        {data.length === 0 && (
          <p className="text-center text-gray-500 py-12">No respondents match the selected filters.</p>
        )}

        {/* Charts */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Barriers */}
          <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-gray-400">Barriers to work</h2>
            <div className="space-y-3">
              {barrierCounts.map(([barrier, count]) => (
                <div key={barrier} className="flex items-center gap-3">
                  <span className="w-28 shrink-0 text-xs text-gray-300">{barrier}</span>
                  <div className="relative flex-1 h-6 rounded bg-white/5">
                    <div
                      className="absolute inset-y-0 left-0 rounded bg-[#1A6B3C] transition-all duration-500"
                      style={{ width: barWidth(count, maxBarrier) }}
                    />
                  </div>
                  <span className="w-6 shrink-0 text-right text-xs text-gray-400">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SDGs */}
          <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-gray-400">Top SDGs addressed</h2>
            <div className="space-y-3">
              {sdgCounts.slice(0, 8).map(({ id, label, count }) => (
                <div key={id} className="flex items-center gap-3">
                  <span className="w-28 shrink-0 text-xs text-gray-300">SDG {id}</span>
                  <div className="relative flex-1 h-6 rounded bg-white/5">
                    <div
                      className="absolute inset-y-0 left-0 rounded bg-[#2D7A4B] transition-all duration-500"
                      style={{ width: barWidth(count, maxSDG) }}
                    />
                  </div>
                  <span className="w-6 shrink-0 text-right text-xs text-gray-400">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hours/week distribution */}
          <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-gray-400">Hours/week distribution</h2>
            <div className="flex items-end gap-3 h-40">
              {hourBins.map(({ label, count }) => (
                <div key={label} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs text-gray-400">{count}</span>
                  <div className="w-full rounded-t bg-[#1A6B3C] transition-all duration-500"
                    style={{ height: `${Math.round((count / maxHours) * 120)}px` }}
                  />
                  <span className="text-xs text-gray-400 whitespace-nowrap">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Budget distribution */}
          <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-gray-400">Budget distribution</h2>
            <div className="space-y-3">
              {budgetCounts.map(([budget, count]) => (
                <div key={budget} className="flex items-center gap-3">
                  <span className="w-28 shrink-0 text-xs text-gray-300">{budget}</span>
                  <div className="relative flex-1 h-6 rounded bg-white/5">
                    <div
                      className="absolute inset-y-0 left-0 rounded bg-[#1A6B3C] transition-all duration-500"
                      style={{ width: barWidth(count, maxBudget) }}
                    />
                  </div>
                  <span className="w-6 shrink-0 text-right text-xs text-gray-400">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Countries list */}
        <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-gray-400">Countries represented</h2>
          {countries.length === 0 ? (
            <p className="text-gray-500 text-sm">No data</p>
          ) : (
            <div className="columns-2 gap-6 sm:columns-3 lg:columns-4">
              {countries.map(c => (
                <div key={c} className="mb-2 flex items-center gap-2 text-sm text-gray-300">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A6B3C]" />
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Survey embed */}
        <div className="rounded-xl border border-[#C0DD97]/30 bg-[#1A6B3C]/10 p-8">
          <div className="mb-4 flex items-center gap-3">
            <h2 className="text-xl font-bold text-white">Take the TRIIBE Index Survey</h2>
            <span className="rounded-full bg-[#1A6B3C] px-3 py-0.5 text-xs font-semibold text-white">
              Open now
            </span>
          </div>
          <p className="mb-6 text-gray-400 text-sm max-w-lg">
            Your experience shapes the Index. Takes ~5 minutes. Open to nonprofit founders in their 20s worldwide.
          </p>
          {/* Logictry embed goes here */}
          <div className="min-h-[200px] rounded-lg border border-[#C0DD97]/20 bg-[#111111]/50 flex items-center justify-center">
            <p className="text-gray-600 text-sm">Survey embed loading...</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} TRIIBE. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

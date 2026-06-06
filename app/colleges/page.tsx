"use client";
import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import CollegeCard from "@/components/CollegeCard";
import { Suspense } from "react";

interface College {
  id: string; name: string; location: string; state: string;
  type: string; fees: number; rating: number; affiliation: string;
}

const STATES = ["Andhra Pradesh","Delhi","Gujarat","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","West Bengal"];

function CollegesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [colleges, setColleges] = useState<College[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const q = searchParams.get("q") || "";
  const state = searchParams.get("state") || "";
  const type = searchParams.get("type") || "";
  const sort = searchParams.get("sort") || "rating";
  const page = parseInt(searchParams.get("page") || "1");

  const [search, setSearch] = useState(q);

  const fetchColleges = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ q, state, type, sort, page: page.toString(), limit: "6" });
    const res = await fetch(`/api/colleges?${params}`);
    const data = await res.json();
    setColleges(data.colleges || []);
    setTotal(data.total || 0);
    setTotalPages(data.totalPages || 1);
    setLoading(false);
  }, [q, state, type, sort, page]);

  useEffect(() => { fetchColleges(); }, [fetchColleges]);

  useEffect(() => {
    fetch("/api/saved").then(r => r.json()).then(d => { if (d.saved) setSavedIds(d.saved); }).catch(() => {});
  }, []);

  const updateParam = (key: string, value: string) => {
    const p = new URLSearchParams(searchParams.toString());
    if (value) p.set(key, value); else p.delete(key);
    p.delete("page");
    router.push(`/colleges?${p.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParam("q", search);
  };

  const toggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) return prev.filter(i => i !== id);
      if (prev.length >= 3) { alert("You can compare up to 3 colleges at a time"); return prev; }
      return [...prev, id];
    });
  };

  const handleSaveToggle = async (id: string) => {
    const isSaved = savedIds.includes(id);
    const method = isSaved ? "DELETE" : "POST";
    const res = await fetch("/api/saved", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ collegeId: id }) });
    if (res.status === 401) { router.push("/login"); return; }
    const data = await res.json();
    if (data.saved) setSavedIds(data.saved);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Browse Colleges</h1>
        <p className="text-gray-500 text-sm mt-1">{total} colleges found</p>
      </div>

      {/* Search + Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6 flex flex-wrap gap-3 items-end">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-[200px]">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, city..." className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">Search</button>
        </form>
        <select value={state} onChange={e => updateParam("state", e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
          <option value="">All States</option>
          {STATES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={type} onChange={e => updateParam("type", e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
          <option value="">All Types</option>
          <option value="Government">Government</option>
          <option value="Private">Private</option>
        </select>
        <select value={sort} onChange={e => updateParam("sort", e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
          <option value="rating">Sort: Rating</option>
          <option value="fees_asc">Fees: Low to High</option>
          <option value="fees_desc">Fees: High to Low</option>
          <option value="name">Name A-Z</option>
        </select>
        {(q || state || type) && (
          <button onClick={() => router.push("/colleges")} className="text-sm text-red-500 hover:text-red-700 font-medium">✕ Clear Filters</button>
        )}
      </div>

      {/* Compare bar */}
      {compareIds.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6 flex items-center justify-between">
          <span className="text-blue-700 font-medium text-sm">{compareIds.length} college{compareIds.length > 1 ? "s" : ""} selected for comparison</span>
          <div className="flex gap-2">
            <button onClick={() => setCompareIds([])} className="text-sm text-gray-500 hover:text-gray-700">Clear</button>
            <button onClick={() => router.push(`/compare?ids=${compareIds.join(",")}`)} disabled={compareIds.length < 2} className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium">
              Compare Now →
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <div key={i} className="bg-white rounded-2xl border border-gray-100 h-52 animate-pulse" />)}
        </div>
      ) : colleges.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-3">🎓</div>
          <p className="text-lg font-medium">No colleges found</p>
          <p className="text-sm">Try different search terms or clear filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {colleges.map(c => (
            <CollegeCard key={c.id} college={c} onCompare={toggleCompare} compareSelected={compareIds.includes(c.id)} savedIds={savedIds} onSaveToggle={handleSaveToggle} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(totalPages)].map((_, i) => {
            const p = new URLSearchParams(searchParams.toString());
            p.set("page", (i + 1).toString());
            return (
              <button key={i} onClick={() => router.push(`/colleges?${p.toString()}`)} className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${page === i + 1 ? "bg-blue-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-blue-400"}`}>
                {i + 1}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function CollegesPage() {
  return <Suspense><CollegesContent /></Suspense>;
}

"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

interface College {
  id: string; name: string; location: string; state: string; type: string;
  fees: number; rating: number; established: number; affiliation: string;
  courses: { name: string; duration: string; fees: number }[];
  placements: { avgPackage: number; highestPackage: number; placementRate: number; topRecruiters: string[] }[];
  reviews: { rating: number }[];
}

interface MockCollege { id: string; name: string; }

function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [colleges, setColleges] = useState<College[]>([]);
  const [allColleges, setAllColleges] = useState<MockCollege[]>([]);
  const [loading, setLoading] = useState(false);
  const ids = (searchParams.get("ids") || "").split(",").filter(Boolean);

  useEffect(() => {
    fetch("/api/colleges?limit=100").then(r => r.json()).then(d => setAllColleges(d.colleges || []));
  }, []);

  useEffect(() => {
    if (!ids.length) { setColleges([]); return; }
    setLoading(true);
    Promise.all(ids.map(id => fetch(`/api/colleges/${id}`).then(r => r.json())))
      .then(data => { setColleges(data.filter((c: College & { error?: string }) => !c.error)); setLoading(false); })
      .catch(() => setLoading(false));
  }, [searchParams.get("ids")]);

  const addCollege = (id: string) => {
    if (ids.includes(id) || ids.length >= 3) return;
    const newIds = [...ids, id];
    router.push(`/compare?ids=${newIds.join(",")}`);
  };

  const removeCollege = (id: string) => {
    const newIds = ids.filter(i => i !== id);
    router.push(`/compare?ids=${newIds.join(",")}`);
  };

  const rows = [
    { label: "Location", key: (c: College) => `${c.location}, ${c.state}` },
    { label: "Type", key: (c: College) => c.type },
    { label: "Affiliation", key: (c: College) => c.affiliation },
    { label: "Established", key: (c: College) => c.established.toString() },
    { label: "Annual Fees", key: (c: College) => `₹${(c.fees / 100000).toFixed(1)}L`, highlight: true },
    { label: "Rating", key: (c: College) => `⭐ ${c.rating}/5`, highlight: true },
    { label: "Avg Package", key: (c: College) => c.placements[0] ? `₹${(c.placements[0].avgPackage / 100000).toFixed(1)}L` : "N/A", highlight: true },
    { label: "Highest Package", key: (c: College) => c.placements[0] ? `₹${(c.placements[0].highestPackage / 100000).toFixed(1)}L` : "N/A" },
    { label: "Placement Rate", key: (c: College) => c.placements[0] ? `${c.placements[0].placementRate}%` : "N/A", highlight: true },
    { label: "Total Courses", key: (c: College) => c.courses.length.toString() },
  ];

  const unusedColleges = allColleges.filter(c => !ids.includes(c.id));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compare Colleges</h1>
          <p className="text-gray-500 text-sm mt-1">Select up to 3 colleges to compare side by side</p>
        </div>
        <Link href="/colleges" className="text-sm text-blue-600 hover:underline">← Back to Colleges</Link>
      </div>

      {/* Add college selector */}
      {ids.length < 3 && (
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-6">
          <p className="text-blue-700 text-sm font-medium mb-2">Add a college to compare ({ids.length}/3 selected)</p>
          <select onChange={e => { if (e.target.value) addCollege(e.target.value); e.target.value = ""; }} className="border border-blue-200 bg-white rounded-lg px-3 py-2 text-sm w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option value="">Select a college...</option>
            {unusedColleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      )}

      {loading && <div className="text-center py-12"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto" /></div>}

      {!loading && colleges.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-3">⚖️</div>
          <p className="text-lg font-medium">No colleges selected</p>
          <p className="text-sm">Use the dropdown above or select colleges from the <Link href="/colleges" className="text-blue-600 hover:underline">colleges page</Link></p>
        </div>
      )}

      {!loading && colleges.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {/* College headers */}
          <div className={`grid border-b border-gray-100`} style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}>
            <div className="p-4 bg-gray-50" />
            {colleges.map(c => (
              <div key={c.id} className="p-4 border-l border-gray-100 text-center">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-lg mx-auto mb-2">{c.name[0]}</div>
                <p className="font-bold text-gray-900 text-sm leading-tight">{c.name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{c.location}</p>
                <button onClick={() => removeCollege(c.id)} className="mt-2 text-xs text-red-400 hover:text-red-600">✕ Remove</button>
              </div>
            ))}
          </div>

          {/* Comparison rows */}
          {rows.map((row, i) => (
            <div key={row.label} className={`grid border-b border-gray-50 last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`} style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}>
              <div className="p-4 text-sm font-medium text-gray-600">{row.label}</div>
              {colleges.map(c => (
                <div key={c.id} className={`p-4 border-l border-gray-100 text-center text-sm ${row.highlight ? "font-semibold text-gray-900" : "text-gray-600"}`}>
                  {row.key(c)}
                </div>
              ))}
            </div>
          ))}

          {/* Top recruiters row */}
          <div className="grid border-t border-gray-100" style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}>
            <div className="p-4 text-sm font-medium text-gray-600">Top Recruiters</div>
            {colleges.map(c => (
              <div key={c.id} className="p-4 border-l border-gray-100">
                <div className="flex flex-wrap gap-1 justify-center">
                  {(c.placements[0]?.topRecruiters || []).slice(0, 3).map(r => (
                    <span key={r} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{r}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ComparePage() { return <Suspense><CompareContent /></Suspense>; }

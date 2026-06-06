"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CollegeCard from "@/components/CollegeCard";

interface College {
  id: string; name: string; location: string; state: string;
  type: string; fees: number; rating: number; affiliation: string;
}

export default function SavedPage() {
  const router = useRouter();
  const [colleges, setColleges] = useState<College[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/saved").then(r => r.json()),
      fetch("/api/colleges?limit=100").then(r => r.json())
    ]).then(([savedData, allData]) => {
      if (!savedData.saved) { router.push("/login"); return; }
      const ids: string[] = savedData.saved;
      setSavedIds(ids);
      const saved = (allData.colleges || []).filter((c: College) => ids.includes(c.id));
      setColleges(saved);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [router]);

  const handleSaveToggle = async (id: string) => {
    const res = await fetch("/api/saved", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ collegeId: id }) });
    const data = await res.json();
    if (data.saved) {
      setSavedIds(data.saved);
      setColleges(prev => prev.filter(c => data.saved.includes(c.id)));
    }
  };

  if (loading) return <div className="flex justify-center items-center min-h-96"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Saved Colleges</h1>
          <p className="text-gray-500 text-sm mt-1">{colleges.length} college{colleges.length !== 1 ? "s" : ""} saved</p>
        </div>
        {colleges.length > 1 && (
          <Link href={`/compare?ids=${colleges.slice(0, 3).map(c => c.id).join(",")}`} className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
            Compare Saved →
          </Link>
        )}
      </div>

      {colleges.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-3">🔖</div>
          <p className="text-lg font-medium text-gray-700">No saved colleges yet</p>
          <p className="text-gray-400 text-sm mb-6">Browse colleges and click the heart icon to save them here</p>
          <Link href="/colleges" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">Browse Colleges</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {colleges.map(c => (
            <CollegeCard key={c.id} college={c} savedIds={savedIds} onSaveToggle={handleSaveToggle} />
          ))}
        </div>
      )}
    </div>
  );
}

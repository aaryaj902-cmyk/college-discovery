"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface College {
  id: string; name: string; location: string; state: string; type: string;
  fees: number; rating: number; established: number; affiliation: string; website?: string;
  courses: { id: string; name: string; duration: string; fees: number; seats: number }[];
  placements: { year: number; avgPackage: number; highestPackage: number; placementRate: number; topRecruiters: string[] }[];
  reviews: { id: string; author: string; rating: number; comment: string }[];
}

export default function CollegeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    fetch(`/api/colleges/${id}`).then(r => r.json()).then(d => { setCollege(d); setLoading(false); }).catch(() => setLoading(false));
    fetch("/api/saved").then(r => r.json()).then(d => { if (d.saved?.includes(id)) setIsSaved(true); }).catch(() => {});
  }, [id]);

  const toggleSave = async () => {
    const method = isSaved ? "DELETE" : "POST";
    const res = await fetch("/api/saved", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ collegeId: id }) });
    if (res.status === 401) { router.push("/login"); return; }
    setIsSaved(!isSaved);
  };

  if (loading) return <div className="flex justify-center items-center min-h-96"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  if (!college) return <div className="text-center py-20"><p className="text-gray-500">College not found.</p><Link href="/colleges" className="text-blue-600 hover:underline mt-2 block">← Back to Colleges</Link></div>;

  const tabs = ["overview", "courses", "placements", "reviews"];
  const placement = college.placements[0];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/colleges" className="hover:text-blue-600">Colleges</Link>
        <span>/</span>
        <span className="text-gray-900 truncate">{college.name}</span>
      </div>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <div className="flex justify-between items-start gap-4">
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-2xl shrink-0">
              {college.name[0]}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 leading-tight">{college.name}</h1>
              <p className="text-gray-500 mt-1">{college.location}, {college.state}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${college.type === "Government" ? "bg-green-100 text-green-700" : "bg-purple-100 text-purple-700"}`}>{college.type}</span>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-yellow-50 text-yellow-700">⭐ {college.rating}</span>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">Est. {college.established}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={toggleSave} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${isSaved ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100" : "border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-600"}`}>
              {isSaved ? "♥ Saved" : "♡ Save"}
            </button>
            <Link href={`/compare?ids=${college.id}`} className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors">Compare</Link>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">₹{(college.fees / 100000).toFixed(1)}L</div>
            <div className="text-xs text-gray-500 mt-0.5">Annual Fees</div>
          </div>
          {placement && <>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">₹{(placement.avgPackage / 100000).toFixed(1)}L</div>
              <div className="text-xs text-gray-500 mt-0.5">Avg Package</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{placement.placementRate}%</div>
              <div className="text-xs text-gray-500 mt-0.5">Placement Rate</div>
            </div>
          </>}
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">{college.courses.length}</div>
            <div className="text-xs text-gray-500 mt-0.5">Courses</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 py-3.5 text-sm font-medium capitalize transition-colors ${activeTab === t ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50" : "text-gray-500 hover:text-gray-700"}`}>{t}</button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[["Affiliation", college.affiliation], ["Type", college.type], ["Established", college.established.toString()], ["Location", `${college.location}, ${college.state}`]].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-3 border-b border-gray-50">
                    <span className="text-gray-500 text-sm">{k}</span>
                    <span className="text-gray-900 font-medium text-sm">{v}</span>
                  </div>
                ))}
              </div>
              {college.website && <a href={college.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-600 hover:underline text-sm font-medium mt-2">🌐 Visit Official Website →</a>}
            </div>
          )}

          {activeTab === "courses" && (
            <div className="space-y-3">
              {college.courses.map(c => (
                <div key={c.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{c.name}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{c.duration} • {c.seats} seats</p>
                  </div>
                  <span className="text-blue-700 font-semibold text-sm bg-blue-50 px-3 py-1 rounded-lg">₹{(c.fees / 100000).toFixed(1)}L/yr</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "placements" && placement && (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {[["Avg Package", `₹${(placement.avgPackage / 100000).toFixed(1)}L`], ["Highest Package", `₹${(placement.highestPackage / 100000).toFixed(1)}L`], ["Placement Rate", `${placement.placementRate}%`]].map(([k, v]) => (
                  <div key={k} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-blue-700">{v}</div>
                    <div className="text-gray-500 text-xs mt-1">{k} ({placement.year})</div>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Top Recruiters</p>
                <div className="flex flex-wrap gap-2">
                  {placement.topRecruiters.map(r => <span key={r} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full">{r}</span>)}
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              {college.reviews.length === 0 ? <p className="text-gray-400 text-sm">No reviews yet.</p> : college.reviews.map(r => (
                <div key={r.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">{r.author[0]}</div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{r.author}</p>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => <span key={i} className={`text-xs ${i < Math.round(r.rating) ? "text-yellow-400" : "text-gray-200"}`}>★</span>)}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

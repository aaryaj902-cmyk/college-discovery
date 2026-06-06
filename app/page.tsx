"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) router.push(`/colleges?q=${encodeURIComponent(search)}`);
    else router.push("/colleges");
  };

  const stats = [
    { value: "8+", label: "Top Colleges" },
    { value: "40+", label: "Courses Listed" },
    { value: "5", label: "Features" },
    { value: "100%", label: "Free to Use" },
  ];

  const features = [
    { icon: "🔍", title: "Smart Search", desc: "Filter by state, fees, type, and more to find colleges that match you." },
    { icon: "⚖️", title: "Side-by-Side Compare", desc: "Compare up to 3 colleges on fees, placements, courses, and ratings." },
    { icon: "🎯", title: "Rank Predictor", desc: "Enter your exam and rank to get personalized college recommendations." },
    { icon: "💬", title: "Q&A Community", desc: "Ask questions and get answers from students and alumni." },
    { icon: "❤️", title: "Save Colleges", desc: "Bookmark your favourite colleges and revisit them anytime." },
  ];

  const topColleges = [
    { name: "IIT Bombay", rating: 4.8, location: "Mumbai", type: "Government" },
    { name: "BITS Pilani", rating: 4.6, location: "Pilani", type: "Private" },
    { name: "NIT Trichy", rating: 4.5, location: "Trichy", type: "Government" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-blue-500/30 text-blue-100 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            🎓 India&apos;s College Discovery Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Find Your Perfect<br /><span className="text-yellow-300">College</span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Search, compare, and discover top colleges in India based on fees, placements, courses, and student reviews.
          </p>
          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
            <input
              value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search colleges, cities, courses..."
              className="flex-1 px-5 py-3.5 rounded-xl text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <button type="submit" className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-6 py-3.5 rounded-xl transition-colors">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-blue-600">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Everything You Need to Decide</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Colleges */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Top Rated Colleges</h2>
            <Link href="/colleges" className="text-blue-600 hover:underline font-medium text-sm">View all →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topColleges.map((c) => (
              <div key={c.name} className="rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg mb-3">
                  {c.name[0]}
                </div>
                <h3 className="font-bold text-gray-900">{c.name}</h3>
                <p className="text-gray-500 text-sm">{c.location}</p>
                <div className="flex gap-2 mt-3">
                  <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-full font-medium">⭐ {c.rating}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${c.type === "Government" ? "bg-green-50 text-green-700" : "bg-purple-50 text-purple-700"}`}>{c.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to Find Your College?</h2>
          <p className="text-blue-100 mb-7">Browse all colleges, use the rank predictor, or compare side-by-side.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/colleges" className="bg-white text-blue-700 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">Browse Colleges</Link>
            <Link href="/predictor" className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-xl hover:bg-yellow-300 transition-colors">Try Rank Predictor</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

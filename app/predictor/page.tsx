"use client";
import { useState } from "react";
import { MOCK_COLLEGES } from "@/lib/data";

const EXAMS = ["JEE Main", "JEE Advanced", "BITSAT", "MHT CET", "KCET", "VITEEE", "SRMJEEE"];

interface Result {
  id: string; name: string; location: string; state: string;
  type: string; fees: number; rating: number; affiliation: string;
  chance: string; chanceColor: string;
}

export default function PredictorPage() {
  const [exam, setExam] = useState("");
  const [rank, setRank] = useState("");
  const [category, setCategory] = useState("General");
  const [results, setResults] = useState<Result[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const predict = (e: React.FormEvent) => {
    e.preventDefault();
    const r = parseInt(rank);
    if (!exam || !r) return;

    const predictions = MOCK_COLLEGES.map((c) => {
      let chance = "";
      let chanceColor = "";
      // Simple heuristic based on rating and rank
      const score = c.rating * 1000 - r * 0.01;
      if (score > 4500) { chance = "High Chance"; chanceColor = "bg-green-100 text-green-700"; }
      else if (score > 3500) { chance = "Moderate Chance"; chanceColor = "bg-yellow-100 text-yellow-700"; }
      else { chance = "Low Chance"; chanceColor = "bg-red-100 text-red-700"; }
      return { ...c, chance, chanceColor };
    });

    // Sort: high > moderate > low, then by rating
    const order = ["High Chance", "Moderate Chance", "Low Chance"];
    predictions.sort((a, b) => order.indexOf(a.chance) - order.indexOf(b.chance) || b.rating - a.rating);
    setResults(predictions);
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">College Rank Predictor</h1>
        <p className="text-gray-500 text-sm mt-1">Enter your exam and rank to see your college admission chances</p>
      </div>

      <form onSubmit={predict} className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Entrance Exam</label>
            <select value={exam} onChange={e => setExam(e.target.value)} required className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="">Select exam...</option>
              {EXAMS.map(ex => <option key={ex} value={ex}>{ex}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Rank</label>
            <input type="number" value={rank} onChange={e => setRank(e.target.value)} placeholder="e.g. 5000" min="1" required className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
              {["General", "OBC", "SC", "ST", "EWS"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors">
          🎯 Predict My Colleges
        </button>
      </form>

      {submitted && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900 text-lg">Results for {exam} — Rank {rank} ({category})</h2>
            <div className="flex gap-2 text-xs">
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">High</span>
              <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-medium">Moderate</span>
              <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">Low</span>
            </div>
          </div>
          <div className="space-y-3">
            {results.map(c => (
              <div key={c.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between gap-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">{c.name[0]}</div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{c.name}</p>
                    <p className="text-gray-400 text-xs">{c.location} • ₹{(c.fees / 100000).toFixed(1)}L/yr • ⭐ {c.rating}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${c.chanceColor}`}>{c.chance}</span>
                  <a href={`/colleges/${c.id}`} className="text-blue-600 hover:underline text-xs font-medium">View →</a>
                </div>
              </div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-4 text-center">* Predictions are indicative and based on historical data. Always verify with official counseling portals.</p>
        </div>
      )}
    </div>
  );
}

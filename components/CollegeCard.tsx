"use client";
import Link from "next/link";
import { useState } from "react";

interface College {
  id: string; name: string; location: string; state: string;
  type: string; fees: number; rating: number; affiliation: string;
}

interface Props {
  college: College;
  onCompare?: (id: string) => void;
  compareSelected?: boolean;
  savedIds?: string[];
  onSaveToggle?: (id: string) => void;
}

export default function CollegeCard({ college, onCompare, compareSelected, savedIds = [], onSaveToggle }: Props) {
  const isSaved = savedIds.includes(college.id);
  const typeColor = college.type === "Government" ? "bg-green-100 text-green-700" : "bg-purple-100 text-purple-700";

  return (
    <div className={`bg-white rounded-2xl border-2 transition-all duration-200 hover:shadow-lg ${compareSelected ? "border-blue-500 shadow-blue-100 shadow-md" : "border-gray-100 hover:border-blue-200"}`}>
      <div className="p-5">
        <div className="flex justify-between items-start gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-base leading-snug truncate">{college.name}</h3>
            <p className="text-gray-500 text-sm mt-0.5">{college.location}, {college.state}</p>
          </div>
          <button onClick={() => onSaveToggle?.(college.id)} className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isSaved ? "bg-red-50 text-red-500 hover:bg-red-100" : "bg-gray-50 text-gray-400 hover:bg-gray-100"}`}>
            {isSaved ? "♥" : "♡"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColor}`}>{college.type}</span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-yellow-50 text-yellow-700">⭐ {college.rating}</span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">₹{(college.fees / 100000).toFixed(1)}L/yr</span>
        </div>

        <p className="text-xs text-gray-500 mb-4">{college.affiliation}</p>

        <div className="flex gap-2">
          <Link href={`/colleges/${college.id}`} className="flex-1 text-center bg-blue-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors">
            View Details
          </Link>
          {onCompare && (
            <button onClick={() => onCompare(college.id)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${compareSelected ? "bg-blue-600 text-white border-blue-600" : "border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-600"}`}>
              {compareSelected ? "✓" : "Compare"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

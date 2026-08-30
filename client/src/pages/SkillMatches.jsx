import React, { useState, useEffect } from "react";
import API from "../services/api";
import { Sparkles, ArrowLeftRight, Star, Send, ShieldCheck } from "lucide-react";

export default function SkillMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const { data } = await API.get("/matches");
        setMatches(data);
      } catch (err) {
        console.error("Failed to load matches:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> AI Matching Engine
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Smart Skill Matches</h1>
        <p className="mt-1 text-gray-600">
          Ranked by 2-way skill compatibility between what you teach and what you want to learn.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-500">Calculating your best matches...</div>
      ) : matches.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-12 text-center text-gray-500 max-w-xl mx-auto">
          <Sparkles className="w-10 h-10 text-gray-400 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-gray-900 mb-1">No strong matches found yet</h3>
          <p className="text-sm text-gray-500">
            Add more skills to your profile under <b>"Skills I Can Teach"</b> and <b>"Skills I Want to Learn"</b> to unlock recommendations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {matches.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl p-6 border shadow-sm transition-shadow ${
                item.score >= 90 ? "border-indigo-300 ring-1 ring-indigo-200" : "border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg">
                    {item.name?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg leading-snug">{item.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-amber-500 font-medium mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{item.rating > 0 ? item.rating.toFixed(1) : "New"}</span>
                      <span className="text-gray-400">({item.totalReviews} reviews)</span>
                      {item.location && <span className="text-gray-400 ml-1">• {item.location}</span>}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className={`text-xl font-extrabold ${item.score >= 90 ? "text-indigo-600" : "text-emerald-600"}`}>
                    {item.score}%
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Match Score</span>
                </div>
              </div>

              {/* Match Highlight Box */}
              <div className="my-4 bg-indigo-50/60 border border-indigo-100 rounded-xl p-3.5 text-xs space-y-2">
                {item.matchType === "PERFECT_SWAP" && (
                  <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                    <ShieldCheck className="w-4 h-4 text-indigo-600" /> Perfect Two-Way Exchange!
                  </div>
                )}
                {item.skillsTheyCanTeachMe.length > 0 && (
                  <div className="text-gray-700">
                    <span className="font-semibold text-indigo-700">They teach what you want:</span>{" "}
                    {item.skillsTheyCanTeachMe.join(", ")}
                  </div>
                )}
                {item.skillsICanTeachThem.length > 0 && (
                  <div className="text-gray-700">
                    <span className="font-semibold text-emerald-700">You teach what they want:</span>{" "}
                    {item.skillsICanTeachThem.join(", ")}
                  </div>
                )}
              </div>

              {/* Action Button */}
              <a
                href={`/browse`}
                className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Propose Exchange on Marketplace</span>
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
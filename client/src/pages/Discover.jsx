import React, { useState, useEffect } from "react";
import API from "../services/api";
import { Search, Star, BookOpen, Sparkles } from "lucide-react";

export default function Discover() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [skill, setSkill] = useState("");
  const [category, setCategory] = useState("");

  const categories = ["Programming", "Design", "Music", "Academics", "Languages", "Photography", "Business", "Fitness", "Arts", "Other"];

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await API.get(`/users`, {
        params: {
          skill: skill || undefined,
          category: category || undefined,
        },
      });
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [category]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Discover Skill Partners</h1>
        <p className="mt-2 text-gray-600">Find members offering skills you want to learn.</p>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search skills (e.g. React, UI/UX, Python, Piano)..."
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          type="submit"
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          Search
        </button>
      </form>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading skill partners...</div>
      ) : users.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-12 text-center text-gray-500">
          No skill partners matched your search. Try changing the skill keyword or category filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((partner) => (
            <div key={partner.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg">
                  {partner.name?.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{partner.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-amber-500 font-medium mt-0.5">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{partner.rating > 0 ? partner.rating.toFixed(1) : "New"}</span>
                    <span className="text-gray-400 font-normal">({partner.totalReviews} reviews)</span>
                  </div>
                </div>
              </div>

              {partner.bio && <p className="text-sm text-gray-600 mt-4 line-clamp-2">{partner.bio}</p>}

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-1 mb-2">
                  <BookOpen className="w-3.5 h-3.5" /> Skills Offered
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {partner.skills.filter((s) => s.type === "OFFERED").map((s) => (
                    <span key={s.id} className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-2.5 py-1 rounded-md font-medium">
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3">
                <div className="text-xs font-semibold text-sky-700 uppercase tracking-wider flex items-center gap-1 mb-2">
                  <Sparkles className="w-3.5 h-3.5" /> Wants To Learn
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {partner.skills.filter((s) => s.type === "WANTED").map((s) => (
                    <span key={s.id} className="bg-sky-50 text-sky-700 border border-sky-200 text-xs px-2.5 py-1 rounded-md font-medium">
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
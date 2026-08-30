import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Star, MapPin, Edit3, BookOpen, Sparkles, Mail } from 'lucide-react';

export default function UserProfile() {
  const { user } = useAuth();

  const offeredSkills = user?.skills?.filter((s) => s.type === 'OFFERED') || [];
  const wantedSkills = user?.skills?.filter((s) => s.type === 'WANTED') || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-2xl">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
              <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Mail className="w-4 h-4 text-gray-400" />
                  {user?.email}
                </span>
                {user?.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    {user?.location}
                  </span>
                )}
              </div>
            </div>
          </div>

          <Link
            to="/edit-profile"
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </Link>
        </div>

        {/* Rating & Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-gray-100 text-center">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Reputation</div>
            <div className="text-xl font-bold text-gray-900 flex items-center justify-center gap-1 mt-1">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span>{user?.rating > 0 ? user?.rating.toFixed(1) : 'New'}</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Reviews</div>
            <div className="text-xl font-bold text-gray-900 mt-1">{user?.totalReviews || 0}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Teaching</div>
            <div className="text-xl font-bold text-emerald-700 mt-1">{offeredSkills.length} Skills</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Learning</div>
            <div className="text-xl font-bold text-sky-700 mt-1">{wantedSkills.length} Skills</div>
          </div>
        </div>

        {/* Bio */}
        {user?.bio && (
          <div className="py-6 border-b border-gray-100">
            <h3 className="text-xs font-semibold uppercase text-gray-500 mb-2">About Me</h3>
            <p className="text-gray-700 text-sm leading-relaxed">{user?.bio}</p>
          </div>
        )}

        {/* Skills Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-800 font-bold mb-3">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <h3>Skills I Can Teach</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {offeredSkills.length > 0 ? (
                offeredSkills.map((s) => (
                  <span key={s.id} className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-3 py-1.5 rounded-lg font-medium">
                    {s.name} • <span className="text-emerald-600">{s.experienceLevel}</span>
                  </span>
                ))
              ) : (
                <p className="text-sm text-gray-400">No skills added yet.</p>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sky-800 font-bold mb-3">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <h3>Skills I Want to Learn</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {wantedSkills.length > 0 ? (
                wantedSkills.map((s) => (
                  <span key={s.id} className="bg-sky-50 text-sky-800 border border-sky-200 text-xs px-3 py-1.5 rounded-lg font-medium">
                    {s.name} • <span className="text-sky-600">{s.category}</span>
                  </span>
                ))
              ) : (
                <p className="text-sm text-gray-400">No learning goals added yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
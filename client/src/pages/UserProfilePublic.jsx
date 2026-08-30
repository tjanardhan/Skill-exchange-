import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';
import { Star, MapPin, BookOpen, Sparkles, ArrowLeft } from 'lucide-react';

export default function UserProfilePublic() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get(`/users/${id}`);
        setProfile(data);
      } catch (err) {
        console.error('Failed to load user profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) {
    return <div className="text-center py-16 text-gray-500">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="text-center py-16 text-red-500">User not found.</div>;
  }

  const offered = profile.skills?.filter((s) => s.type === 'OFFERED') || [];
  const wanted = profile.skills?.filter((s) => s.type === 'WANTED') || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link to="/browse" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 font-medium">
        <ArrowLeft className="w-4 h-4" />
        Back to Marketplace
      </Link>

      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
          <div className="w-16 h-16 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-2xl">
            {profile.name?.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
            <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
              {profile.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {profile.location}
                </span>
              )}
              <div className="flex items-center gap-1 text-amber-500 font-medium">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{profile.rating > 0 ? profile.rating.toFixed(1) : 'New'}</span>
                <span className="text-gray-400 font-normal">({profile.totalReviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {profile.bio && (
          <div className="py-6 border-b border-gray-100">
            <h3 className="text-xs font-semibold uppercase text-gray-500 mb-2">About</h3>
            <p className="text-gray-700 text-sm leading-relaxed">{profile.bio}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-800 font-bold mb-3">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <h3>Skills Offered</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {offered.map((s) => (
                <span key={s.id} className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-3 py-1.5 rounded-lg font-medium">
                  {s.name} • {s.experienceLevel}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sky-800 font-bold mb-3">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <h3>Skills Wanted</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {wanted.map((s) => (
                <span key={s.id} className="bg-sky-50 text-sky-800 border border-sky-200 text-xs px-3 py-1.5 rounded-lg font-medium">
                  {s.name} • {s.category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
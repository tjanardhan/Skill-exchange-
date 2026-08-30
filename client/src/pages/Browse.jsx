import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { Search, Star, BookOpen, Sparkles, Send, CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Browse() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchSkill, setSearchSkill] = useState('');
  const [category, setCategory] = useState('');

  // Exchange Proposal Modal State
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [skillOffered, setSkillOffered] = useState('');
  const [skillRequested, setSkillRequested] = useState('');
  const [message, setMessage] = useState('');
  const [modalStatus, setModalStatus] = useState({ error: '', success: '', submitting: false });

  const categories = ["Programming", "Design", "Music", "Academics", "Languages", "Photography", "Business", "Fitness", "Arts", "Other"];

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/users', {
        params: {
          skill: searchSkill || undefined,
          category: category || undefined,
        },
      });
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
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

  const openProposalModal = (partner) => {
    setSelectedPartner(partner);
    setSkillRequested(partner.skills?.find(s => s.type === 'OFFERED')?.name || '');
    setSkillOffered(user?.skills?.find(s => s.type === 'OFFERED')?.name || '');
    setMessage('');
    setModalStatus({ error: '', success: '', submitting: false });
  };

  const handleSendProposal = async (e) => {
    e.preventDefault();
    if (!user) {
      setModalStatus({ error: 'Please log in to send exchange requests.', success: '', submitting: false });
      return;
    }

    setModalStatus({ error: '', success: '', submitting: true });
    try {
      await API.post('/exchanges', {
        receiverId: selectedPartner.id,
        skillOffered,
        skillRequested,
        message,
      });
      setModalStatus({ error: '', success: 'Exchange request sent successfully!', submitting: false });
      setTimeout(() => setSelectedPartner(null), 1500);
    } catch (err) {
      setModalStatus({
        error: err.response?.data?.message || 'Failed to send exchange request.',
        success: '',
        submitting: false,
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Community Marketplace</h1>
        <p className="mt-1 text-gray-600">Connect and exchange skills 1-on-1 with community peers.</p>
      </div>

      {/* Search and Filters */}
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search skills (e.g., Python, React, Photoshop, Piano)..."
            value={searchSkill}
            onChange={(e) => setSearchSkill(e.target.value)}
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
          Filter
        </button>
      </form>

      {/* Results Grid */}
      {loading ? (
        <div className="text-center py-16 text-gray-500">Loading skill members...</div>
      ) : users.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-12 text-center text-gray-500">
          No members found matching your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((partner) => (
            <div key={partner.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg">
                    {partner.name?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 leading-tight">{partner.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-medium mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{partner.rating > 0 ? partner.rating.toFixed(1) : "New"}</span>
                      <span className="text-gray-400 font-normal">({partner.totalReviews} reviews)</span>
                    </div>
                  </div>
                </div>

                {partner.bio && <p className="text-sm text-gray-600 mt-4 line-clamp-2">{partner.bio}</p>}

                {/* Skills Can Teach */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-1 mb-2">
                    <BookOpen className="w-3.5 h-3.5" /> Can Teach
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {partner.skills?.filter((s) => s.type === 'OFFERED').map((s) => (
                      <span key={s.id} className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-2.5 py-1 rounded-md font-medium">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills Wants to Learn */}
                <div className="mt-3">
                  <div className="text-xs font-semibold text-sky-700 uppercase tracking-wider flex items-center gap-1 mb-2">
                    <Sparkles className="w-3.5 h-3.5" /> Wants to Learn
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {partner.skills?.filter((s) => s.type === 'WANTED').map((s) => (
                      <span key={s.id} className="bg-sky-50 text-sky-700 border border-sky-200 text-xs px-2.5 py-1 rounded-md font-medium">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => openProposalModal(partner)}
                className="w-full mt-6 bg-gray-50 hover:bg-indigo-600 text-gray-700 hover:text-white border border-gray-200 hover:border-transparent font-medium py-2 rounded-lg text-sm transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Propose Exchange</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Exchange Proposal Modal */}
      {selectedPartner && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-gray-200">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">
                Propose Exchange with {selectedPartner.name}
              </h3>
              <button onClick={() => setSelectedPartner(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalStatus.error && (
              <div className="mt-4 flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{modalStatus.error}</span>
              </div>
            )}

            {modalStatus.success && (
              <div className="mt-4 flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm p-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{modalStatus.success}</span>
              </div>
            )}

            <form onSubmit={handleSendProposal} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">
                  You Teach: (Skill you offer)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. React Fundamentals"
                  value={skillOffered}
                  onChange={(e) => setSkillOffered(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">
                  They Teach: (Skill you want to learn)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UI/UX Design"
                  value={skillRequested}
                  onChange={(e) => setSkillRequested(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wider">
                  Introduction Note
                </label>
                <textarea
                  rows="3"
                  placeholder="Hi! I'd love to exchange skills with you. Let me know if you're available..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedPartner(null)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={modalStatus.submitting}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{modalStatus.submitting ? 'Sending...' : 'Send Request'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
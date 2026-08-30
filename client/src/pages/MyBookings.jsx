import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { ArrowLeftRight, Check, X, Clock, ArrowRight } from 'lucide-react';

export default function MyBookings() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/exchanges/my-requests');
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await API.patch(`/exchanges/${requestId}/status`, { status: newStatus });
      await fetchRequests();
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Skill Exchange Requests</h1>
        <p className="text-gray-600 mt-1">Review incoming exchange proposals and track outgoing invitations.</p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-12 text-center text-gray-500">
          No exchange requests found. Head to the Browse page to propose a skill swap!
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => {
            const isSender = req.sender.id === user?.id;
            const partner = isSender ? req.receiver : req.sender;

            return (
              <div key={req.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 text-base">{partner.name}</span>
                    <span className="text-xs text-gray-500">({isSender ? 'Outgoing' : 'Incoming'})</span>
                  </div>

                  {/* Skill Swap Breakdown */}
                  <div className="flex items-center gap-3 text-sm">
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md font-medium">
                      {req.skillOffered}
                    </span>
                    <ArrowLeftRight className="w-4 h-4 text-gray-400" />
                    <span className="bg-sky-50 text-sky-800 border border-sky-200 px-2.5 py-1 rounded-md font-medium">
                      {req.skillRequested}
                    </span>
                  </div>

                  {req.message && <p className="text-xs text-gray-600 italic bg-gray-50 p-2 rounded border border-gray-100">{req.message}</p>}
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider ${
                    req.status === 'ACCEPTED' ? 'bg-emerald-100 text-emerald-800' :
                    req.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                    req.status === 'CANCELLED' ? 'bg-gray-100 text-gray-600' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {req.status}
                  </span>

                  {/* Action buttons for Pending requests */}
                  {req.status === 'PENDING' && !isSender && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStatusUpdate(req.id, 'ACCEPTED')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg text-sm transition-colors"
                        title="Accept"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(req.id, 'REJECTED')}
                        className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg text-sm border border-red-200 transition-colors"
                        title="Reject"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {req.status === 'PENDING' && isSender && (
                    <button
                      onClick={() => handleStatusUpdate(req.id, 'CANCELLED')}
                      className="text-xs text-gray-500 hover:text-red-600 font-medium underline"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
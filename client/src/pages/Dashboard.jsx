import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkillList from '../components/SkillList';
import MyBookings from './MyBookings';
// import Messages from './Messages';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    fetch('http://localhost:5000/api/users/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
    const contentType = res.headers.get('content-type');
    if (!res.ok) {
      const errorMessage = await res.text(); // Safely get HTML or text
      throw new Error(errorMessage || 'Something went wrong');
    }
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Expected JSON but got something else');
    }
        return res.json();
      })
      .then((data) => setUser(data))
      .catch((err) => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-2">Welcome, {user.name}</h1>
        <p className="text-gray-600">{user.email}</p>
        <p className="text-sm text-gray-500 mt-1">Role: {user.role}</p>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Your Skills</h2>
        <SkillList userId={user.id} />
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Your Bookings</h2>
        <MyBookings />
      </div>

      {/* Optional Chat Placeholder */}
      {/* <Messages recipientId={user.id} /> */}
    </div>
  );
}


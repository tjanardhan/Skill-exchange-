import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Reviews({ skillId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/reviews/skill/${skillId}`)
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error('Error fetching reviews:', err));
  }, [skillId]);

  return (
    <div className="mt-4">
      <h3 className="text-lg font-bold">Reviews</h3>
      {reviews.length === 0 ? (
        <p className="text-gray-500">No reviews yet.</p>
      ) : (
        <ul className="space-y-2">
          {reviews.map(review => (
            <li key={review.id} className="bg-gray-100 p-3 rounded">
              <p><strong>{review.reviewer_name}</strong> rated {review.rating}/5</p>
              <p className="text-sm text-gray-600">{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SkillList() {
  const [skills, setSkills] = useState([]);
  const [category, setCategory] = useState('');
  const [type, setType] = useState('');
  const [search, setSearch] = useState('');

  const fetchSkills = async () => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (type) params.append('type', type);

    const res = await fetch(`http://localhost:5000/api/skills?${params.toString()}`);
    const data = await res.json();

    // Search filter by title/description
    const filtered = data.filter(skill =>
      skill.title.toLowerCase().includes(search.toLowerCase()) ||
      skill.description.toLowerCase().includes(search.toLowerCase())
    );

    setSkills(filtered);
  };

  useEffect(() => {
    fetchSkills();
  }, [category, type, search]);

  const handleBooking = async (skillId, teacherId) => {
    const token = localStorage.getItem('token');

    const bookingData = {
      skill_id: skillId,
      teacher_id: teacherId,
      session_time: '2025-07-18T10:00:00Z', // Replace with picker later
    };

    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bookingData),
      });

      const data = await res.json();
      if (res.ok) {
        alert('Booking successful!');
      } else {
        alert(data.message || 'Booking failed.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Something went wrong.');
    }
  };

  return (
    <div className="p-4">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by title..."
          className="border p-2 rounded"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="border p-2 rounded" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Music">Music</option>
          <option value="Coding">Coding</option>
          <option value="Cooking">Cooking</option>
          <option value="Language">Language</option>
        </select>
        <select className="border p-2 rounded" value={type} onChange={e => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="offered">Offered</option>
          <option value="needed">Needed</option>
        </select>
      </div>

      {/* Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map(skill => (
          <div key={skill.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{skill.title}</h2>
            <p className="text-gray-600">{skill.description}</p>
            <p><strong>Category:</strong> {skill.category}</p>
            <p><strong>Availability:</strong> {skill.availability}</p>
            <p className="text-sm text-gray-500 mt-2">
              Offered by: <Link to={`/user/${skill.user_id}`} className="text-blue-600 hover:underline">{skill.user_name}</Link>
            </p>
            <Reviews skillId={skill.id} />

            <button
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={() => handleBooking(skill.id, skill.user_id)}
            >
              Book Session
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

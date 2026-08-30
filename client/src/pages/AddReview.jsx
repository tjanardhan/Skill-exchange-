import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function AddReview() {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { bookingId } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (comment.trim() === '') {
      alert('Please enter a comment.');
      return;
    }

    setSubmitting(true);

    try {
      const token = localStorage.getItem('token');

      const res = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          booking_id: bookingId,
          rating,
          comment,
        }),
      });

      if (!res.ok) throw new Error('Review failed');

      alert('Review submitted!');
      navigate('/my-bookings');
    } catch (err) {
      console.error(err);
      alert('Error submitting review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Leave a Review</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <label className="block">
          Rating:
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full mt-1 p-2 border rounded"
          >
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </label>

        <label className="block">
          Comment:
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full mt-1 p-2 border rounded"
            rows="4"
            placeholder="Share your experience..."
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}

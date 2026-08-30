import { useState } from 'react';

export default function ReviewForm({ bookingId, revieweeId }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token'); // assume JWT is stored here

    const res = await fetch('http://localhost:5000/api/reviews', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        booking_id: bookingId,
        reviewer_id: null, // will be taken from JWT
        reviewee_id: revieweeId,
        rating,
        comment,
      }),
    });

    if (res.ok) {
      setMessage('Review submitted successfully!');
      setRating(5);
      setComment('');
    } else {
      setMessage('Error submitting review.');
    }
  };

  return (
    <form onSubmit={handleReviewSubmit} className="p-4 border rounded shadow mt-4">
      <h3 className="text-lg font-semibold mb-2">Leave a Review</h3>

      <label className="block mb-1">Rating (1-5):</label>
      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="mb-2 border rounded px-2 py-1"
        required
      />

      <label className="block mb-1 mt-2">Comment:</label>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full border rounded px-2 py-1"
        required
      ></textarea>

      <button
        type="submit"
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Submit Review
      </button>

      {message && <p className="mt-2 text-sm">{message}</p>}
    </form>
  );
}

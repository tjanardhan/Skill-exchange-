import { useEffect, useState } from 'react';

export default function ReviewList({ teacherId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/reviews/teacher/${teacherId}`)
      .then((res) => res.json())
      .then((data) => setReviews(data));
  }, [teacherId]);

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-3">Reviews</h3>

      {reviews.length === 0 ? (
        <p className="text-gray-500">No reviews yet.</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="p-4 border rounded shadow-sm">
              <p className="font-semibold">Rating: {review.rating} / 5</p>
              <p className="italic text-gray-700">"{review.comment}"</p>
              <p className="text-sm text-gray-500">— {review.learner_name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const pool = require('../config/db');

// ✅ Add a new review
const addReview = async (req, res) => {
  const { booking_id, rating, comment } = req.body;
  const reviewer_id = req.user.id;

  try {
    const result = await pool.query(
      `INSERT INTO reviews (booking_id, reviewer_id, rating, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [booking_id, reviewer_id, rating, comment]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error adding review:', err);
    res.status(500).json({ error: 'Failed to add review' });
  }
};

// ✅ Get reviews for a specific skill
const getReviewsBySkill = async (req, res) => {
  const { skillId } = req.params;

  try {
    const result = await pool.query(
      `SELECT r.*, u.name AS reviewer_name
       FROM reviews r
       JOIN bookings b ON r.booking_id = b.id
       JOIN users u ON r.reviewer_id = u.id
       WHERE b.skill_id = $1
       ORDER BY r.created_at DESC`,
      [skillId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching reviews:', err);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

const getMyReviews = async (req, res) => {
  try {
    const userId = req.user.id;

    const reviews = await Review.find({ reviewer: userId })
      .populate('skill', 'title') // Optional: Populate skill title
      .populate('reviewee', 'name'); // Optional: Populate reviewee name

    res.status(200).json(reviews);
  } catch (error) {
    console.error('Error fetching my reviews:', error);
    res.status(500).json({ message: 'Server error while fetching your reviews.' });
  }
};
// ✅ Export both
module.exports = {
  addReview,
  getReviewsBySkill,
   getMyReviews,
};

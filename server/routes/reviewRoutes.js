const express = require('express');
const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');
const {
  addReview,
  getReviewsForSkill,
  getMyReviews,
} = require('../controllers/reviewController');

router.post('/', authenticateToken, addReview); // 🔥 Error is likely here
router.get('/skill/:skillId', getReviewsForSkill);
router.get('/me', authenticateToken, getMyReviews);

module.exports = router;

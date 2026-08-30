const express = require('express');
const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');

const {
  bookSession,
  getMyBookings,
  getBookingsAsTeacher,
} = require('../controllers/bookingController');

// Routes
router.post('/', authenticateToken, bookSession);
router.get('/me', authenticateToken, getMyBookings);
router.get('/teaching', authenticateToken, getBookingsAsTeacher);

module.exports = router;

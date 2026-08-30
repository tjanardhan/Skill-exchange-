const pool = require('../config/db');

// Book a session with a teacher
const bookSession = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { teacher_id, skill_id, session_time } = req.body;

    const result = await pool.query(
      `INSERT INTO bookings (student_id, teacher_id, skill_id, session_time)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [studentId, teacher_id, skill_id, session_time]
    );

    res.status(201).json({
      message: 'Session booked successfully',
      booking: result.rows[0],
    });
  } catch (err) {
    console.error('❌ Error booking session:', err);
    res.status(500).json({ error: 'Booking failed' });
  }
};

// Get bookings where the user is the student
const getMyBookings = async (req, res) => {
  try {
    const studentId = req.user.id;

    const result = await pool.query(
      `SELECT * FROM bookings WHERE student_id = $1`,
      [studentId]
    );

    res.status(200).json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching student bookings:', err);
    res.status(500).json({ error: 'Failed to fetch your bookings' });
  }
};

// Get bookings where the user is the teacher
const getBookingsAsTeacher = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const result = await pool.query(
      `SELECT * FROM bookings WHERE teacher_id = $1`,
      [teacherId]
    );

    res.status(200).json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching teacher bookings:', err);
    res.status(500).json({ error: 'Failed to fetch your sessions as teacher' });
  }
};



module.exports = {
  bookSession,
  getMyBookings,
  getBookingsAsTeacher,
 
};

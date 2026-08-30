const pool = require('../config/db');

// Send a message
exports.sendMessage = async (req, res) => {
  const sender_id = req.user.id;
  const { recipient_id, content } = req.body;

  if (!recipient_id || !content) {
    return res.status(400).json({ message: "Recipient and content are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO messages (sender_id, recipient_id, content)
       VALUES ($1, $2, $3) RETURNING *`,
      [sender_id, recipient_id, content]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error sending message:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


// Get messages for current user
exports.getMessages = async (req, res) => {
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT * FROM messages
       WHERE sender_id = $1 OR recipient_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

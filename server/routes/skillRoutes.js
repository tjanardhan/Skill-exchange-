const express = require('express');
const router = express.Router();


const {
  getSkills,
  addSkill,
  getMySkills,
  getSkillsByUserId,
} = require('../controllers/skillController');
const authenticateToken  = require('../middleware/authMiddleware');
router.get('/', getSkills);

// Protected: Add a skill
router.post('/', authenticateToken, addSkill);

// Protected: Get my skills
router.get('/me', authenticateToken, getMySkills);

// Public: Get skills by userId (public profile)
router.get('/user/:userId', getSkillsByUserId);


module.exports = router;

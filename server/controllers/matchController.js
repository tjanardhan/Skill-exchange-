import prisma from "../config/prisma.js";

// Helper to calculate match score
const calculateMatchScore = (currentUser, candidate) => {
  const myOffered = currentUser.skills.filter(s => s.type === "OFFERED").map(s => s.name.toLowerCase());
  const myWanted = currentUser.skills.filter(s => s.type === "WANTED").map(s => s.name.toLowerCase());

  const theirOffered = candidate.skills.filter(s => s.type === "OFFERED").map(s => s.name.toLowerCase());
  const theirWanted = candidate.skills.filter(s => s.type === "WANTED").map(s => s.name.toLowerCase());

  // Skills I can teach that they want
  const skillsICanTeachThem = myOffered.filter(skill =>
    theirWanted.some(w => w.includes(skill) || skill.includes(w))
  );

  // Skills they can teach that I want
  const skillsTheyCanTeachMe = theirOffered.filter(skill =>
    myWanted.some(w => w.includes(skill) || skill.includes(w))
  );

  let score = 0;
  let matchType = "NONE";

  if (skillsICanTeachThem.length > 0 && skillsTheyCanTeachMe.length > 0) {
    // Perfect 2-way swap
    score = Math.min(95 + (skillsICanTeachThem.length + skillsTheyCanTeachMe.length - 2) * 2, 100);
    matchType = "PERFECT_SWAP";
  } else if (skillsTheyCanTeachMe.length > 0) {
    // 1-way learning opportunity
    score = 65 + skillsTheyCanTeachMe.length * 5;
    matchType = "CAN_TEACH_YOU";
  } else if (skillsICanTeachThem.length > 0) {
    // 1-way mentoring opportunity
    score = 50 + skillsICanTeachThem.length * 5;
    matchType = "YOU_CAN_TEACH";
  }

  return {
    score,
    matchType,
    skillsICanTeachThem,
    skillsTheyCanTeachMe,
  };
};

// @route GET /api/matches
export const getSmartMatches = async (req, res) => {
  try {
    const currentUser = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { skills: true },
    });

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const candidates = await prisma.user.findMany({
      where: { id: { not: req.user.id } },
      include: { skills: true },
    });

    const matches = candidates
      .map(candidate => {
        const { score, matchType, skillsICanTeachThem, skillsTheyCanTeachMe } = calculateMatchScore(currentUser, candidate);
        return {
          id: candidate.id,
          name: candidate.name,
          email: candidate.email,
          profileImage: candidate.profileImage,
          bio: candidate.bio,
          location: candidate.location,
          rating: candidate.rating,
          totalReviews: candidate.totalReviews,
          skills: candidate.skills,
          score,
          matchType,
          skillsICanTeachThem,
          skillsTheyCanTeachMe,
        };
      })
      .filter(m => m.score > 0)
      .sort((a, b) => b.score - a.score);

    res.status(200).json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
import prisma from "../config/prisma.js";

export const discoverUsers = async (req, res) => {
  try {
    const { skill, category, experienceLevel } = req.query;

    const users = await prisma.user.findMany({
      where: {
        id: req.user?.id ? { not: req.user.id } : undefined,
        skills: {
          some: {
            type: "OFFERED",
            ...(skill && { name: { contains: skill } }),
            ...(category && { category: { equals: category } }),
            ...(experienceLevel && { experienceLevel: { equals: experienceLevel.toUpperCase() } }),
          },
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        profileImage: true,
        bio: true,
        location: true,
        rating: true,
        totalReviews: true,
        skills: true,
      },
    });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: {
        id: true,
        name: true,
        email: true,
        profileImage: true,
        bio: true,
        location: true,
        rating: true,
        totalReviews: true,
        skills: true,
      },
    });

    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, bio, location, profileImage, skills } = req.body;

    const updatedUser = await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: req.user.id },
        data: {
          name: name || undefined,
          bio: bio !== undefined ? bio : undefined,
          location: location !== undefined ? location : undefined,
          profileImage: profileImage !== undefined ? profileImage : undefined,
        },
      });

      if (skills && Array.isArray(skills)) {
        await tx.userSkill.deleteMany({ where: { userId: req.user.id } });
        await tx.userSkill.createMany({
          data: skills.map((s) => ({
            userId: req.user.id,
            name: s.name,
            category: s.category || "Other",
            type: s.type,
            experienceLevel: s.experienceLevel ? s.experienceLevel.toUpperCase() : "INTERMEDIATE",
            description: s.description || null,
          })),
        });
      }

      return tx.user.findUnique({
        where: { id: req.user.id },
        include: { skills: true },
      });
    });

    delete updatedUser.password;
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
import express from "express";
import { discoverUsers, getUserById, updateProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", discoverUsers);
router.get("/:id", getUserById);
router.put("/profile", protect, updateProfile);

export default router;
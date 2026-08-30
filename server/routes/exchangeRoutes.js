import express from "express";
import { createExchangeRequest, getMyExchangeRequests, updateExchangeStatus } from "../controllers/exchangeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect);
router.post("/", createExchangeRequest);
router.get("/my-requests", getMyExchangeRequests);
router.patch("/:id/status", updateExchangeStatus);

export default router;
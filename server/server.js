import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import exchangeRoutes from "./routes/exchangeRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000", credentials: true }));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/exchanges", exchangeRoutes);
app.use("/api/matches", matchRoutes);
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", db: "PostgreSQL" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`SQL Server running on port ${PORT}`);
});
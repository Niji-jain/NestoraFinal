import "dotenv/config";
import express from "express";
import cors from "cors";
import aiRoutes from "./server/aiRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// HEALTH CHECK
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Nestora AI Backend is running!"
    });
});

// AI ROUTES
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Nestora AI Server running on port ${PORT}`);
});
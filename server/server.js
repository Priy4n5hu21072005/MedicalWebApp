const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Import route modules
const patientRoutes = require("./routes/patientRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// --------------- Middleware ---------------

// Enable CORS so the React frontend can communicate with this API.
// In production, replace the origin with your actual Vercel domain.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// --------------- API Routes ---------------

app.use("/api/patients", patientRoutes);
app.use("/api/volunteers", volunteerRoutes);

// Health check endpoint — useful for Render deployment
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "CareConnect AI API is running" });
});

// --------------- Error Handling ---------------

// Catch-all for unmatched routes
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

// --------------- Start Server ---------------

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();

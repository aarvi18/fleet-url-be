require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const indexRouter = require("./routes");

const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Fleet URL API is running 🚀",
    timestamp: new Date(),
  });
});

// API Routes
app.use("/", indexRouter);

// 404 Handler
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err);

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

const express = require("express");

const router = express.Router();

const urlController = require("../controllers/url");

// Health Check
router.get("/", (req, res) => {
  return res.json({
    success: true,
    message: "Fleet URL API is running 🚀",
  });
});

// Create Short URL
router.post("/", urlController.createShortUrl);

// Redirect Short URL
router.get("/:shortUrlId", urlController.redirectToOriginalUrl);

// Delete URL
router.delete("/", urlController.deleteUrl);

module.exports = router;

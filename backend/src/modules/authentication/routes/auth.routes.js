const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/auth.middleware");

const {
  register,
  login,
  googleAuth,
  getProfile,
} = require("../controllers/auth.controller");

// Test Route
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth Route Working ✅",
  });
});

// Authentication Routes
router.post("/register", register);
router.post("/login", login);
router.post("/google", googleAuth);

// Protected Route
router.get("/me", authenticate, getProfile);

module.exports = router;
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  logout,
  getUsers,
  getProfile
} = require("../controllers/authController");

// ✅ IMPORT ONLY ONCE
const { verifyToken } = require("../middleware/authMiddleware");

// =======================
// AUTH ROUTES
// =======================
router.post("/auth/register", register);
router.post("/auth/login", login);
router.post("/auth/logout", logout);

// =======================
// PROTECTED ROUTES
// =======================
router.get("/users", verifyToken, getUsers);
router.get("/auth/profile", verifyToken, getProfile);

// =======================
// TEST
// =======================
router.get("/test", (req, res) => {
  res.send("Auth route working");
});

module.exports = router;
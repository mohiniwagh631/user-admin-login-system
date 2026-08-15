const express = require("express");

const router = express.Router();

const {
  register,
  userLogin,
  adminLogin,
  getUsers,
  updateUserStatus,
  updateProfile,
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", userLogin);
router.post("/admin-login", adminLogin);
router.put("/profile/:id", updateProfile);

module.exports = router;
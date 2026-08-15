const express = require("express");
const router = express.Router();

const {
  getUsers,
  toggleStatus,
} = require("../controllers/userController");
router.get("/", getUsers);
router.put("/:id/status", toggleStatus);

module.exports = router;
const express = require("express");
const router = express.Router();

const {
  createUser,
  getUserProfile,
} = require("../controllers/userController");

// Create User
router.post("/", createUser);

// Get User Profile
router.get("/:id", getUserProfile);

module.exports = router;
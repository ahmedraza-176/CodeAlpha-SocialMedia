const express = require("express");
const router = express.Router();
const {
  followUser,
  unfollowUser,
} = require("../controllers/followController");
// Follow User
router.post("/", followUser);

// Unfollow User
router.delete("/", unfollowUser);

module.exports = router;
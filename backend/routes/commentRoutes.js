const express = require("express");
const router = express.Router();

const {
  createComment,
  getComments,
} = require("../controllers/commentController");

// Create Comment
router.post("/", createComment);

// Get Comments
router.get("/:postId", getComments);

module.exports = router;
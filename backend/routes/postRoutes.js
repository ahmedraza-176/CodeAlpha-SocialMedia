const express = require("express");
const router = express.Router();

const {
  getAllPosts,
  createPost,
  likePost,
} = require("../controllers/postController");

// Create Post
router.post("/", createPost);

// Get All Posts
router.get("/", getAllPosts);

// Like Post
router.put("/:id/like", likePost);

module.exports = router;
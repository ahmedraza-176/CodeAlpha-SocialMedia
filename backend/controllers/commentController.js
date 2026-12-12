
const Comment = require("../models/Comment");

// Create Comment
const createComment = async (req, res) => {
  try {
    const { user, post, text } = req.body;

    const comment = await Comment.create({
      user,
      post,
      text,
    });

    res.status(201).json({
      message: "Comment Created Successfully",
      comment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Comments
const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
    })
      .populate("user", "name profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createComment,
  getComments,
};


const Follow = require("../models/Follow");

// Follow User
const followUser = async (req, res) => {
  try {
    const { follower, following } = req.body;

    if (follower === following) {
      return res.status(400).json({
        message: "You cannot follow yourself",
      });
    }

    const alreadyFollowing = await Follow.findOne({
      follower,
      following,
    });

    if (alreadyFollowing) {
      return res.status(400).json({
        message: "Already Following",
      });
    }

    const follow = await Follow.create({
      follower,
      following,
    });

    res.status(201).json({
      message: "User Followed Successfully",
      follow,
    });
  } catch (error) {
  console.log("FOLLOW ERROR:", error);

  res.status(500).json({
    message: error.message,
  });
}
};

// Unfollow User
const unfollowUser = async (req, res) => {
  try {
    const { follower, following } = req.body;

    const follow = await Follow.findOneAndDelete({
      follower,
      following,
    });

    if (!follow) {
      return res.status(404).json({
        message: "Follow Record Not Found",
      });
    }

    res.status(200).json({
      message: "User Unfollowed Successfully",
    });
  } catch (error) {
  console.log("FOLLOW ERROR:", error);

  res.status(500).json({
    message: error.message,
  });
}
};

module.exports = {
  followUser,
  unfollowUser,
};
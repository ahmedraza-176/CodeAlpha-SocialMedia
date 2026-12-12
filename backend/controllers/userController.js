
const User = require("../models/User");

// Create User
const createUser = async (req, res) => {
  try {
    const { name, email, password, bio, profileImage } = req.body;

    const user = await User.create({
      name,
      email,
      password,
      bio,
      profileImage,
    });

    res.status(201).json({
      message: "User Created Successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get User Profile
const getUserProfile = async (req, res) => {
  try {
    // - req.params.id → URL se user ki ID receive karta hai.
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createUser,
  getUserProfile,
};

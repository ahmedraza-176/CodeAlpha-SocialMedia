// Is file mein posts create aur display karne ka logic likhenge.

const postModel = require("../models/Post");

//  Get All Posts
const getAllPosts = async (req, res) => {
    try{
        // populate() doosre Model ki ID ko use karke uska related data fetch karta hai.
         // populate() To Mongoose sirf ID ki jagah related User ka data bhi la sakta hai.. user ka name aur profile image bhi laata hai.
        //  sort latest post pehle show karta hai.
        const posts= await postModel.find().populate("user").populate("likes").sort({createdAt: -1});
        res.status(200).json(posts);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
}
// Create Post
const createPost = async (req, res) => {
  try {
    const { user, text, image } = req.body;

    const post = await postModel.create({
      user,
      text,
      image,
    });

    res.status(201).json({
      message: "Post Created Successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Like Post
const likePost = async (req, res) => {
  try {
    const { userId } = req.body;

    const post = await postModel.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post Not Found",
      });
    }
// Check karta hai user pehle like kar chuka hai ya nahi.
    if (post.likes.includes(userId)) {
      return res.status(400).json({
        message: "Already Liked",
      });
    }

    post.likes.push(userId);

    await post.save();

    res.status(200).json({
      message: "Post Liked Successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  getAllPosts,
  createPost,
    likePost,

};

import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});

  const currentUserId = "6b1d409805e1e71901a32146"; // User 1 ki ID

  // Get All Posts
  const getPosts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/posts"
      );

      setPosts(res.data);

      res.data.forEach((post) => {
        getComments(post._id);
      });
    } catch (error) {
      console.log(error);
    }
  };

  // Like Post
  const likePost = async (postId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/posts/${postId}/like`,
        { userId: currentUserId }
      );

      getPosts();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  // Get Comments
  const getComments = async (postId) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/comments/${postId}`
      );

      setComments((prev) => ({
        ...prev,
        [postId]: res.data,
      }));
    } catch (error) {
      console.log(error);
    }
  };

  // Add Comment
  const addComment = async (postId) => {
    try {
      const text = commentText[postId];

      if (!text?.trim()) return;

      await axios.post("http://localhost:5000/api/comments", {
        user: currentUserId,
        post: postId,
        text,
      });

      setCommentText((prev) => ({
        ...prev,
        [postId]: "",
      }));

      getComments(postId);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="feed">
      <h2>All Posts</h2>

      {posts.map((post) => (
        <div key={post._id}>
          <h3>{post.user?.name}</h3>

          <p>{post.text}</p>

          {post.image && (
            <img src={post.image} alt="Post" />
          )}

          <p>Likes: {post.likes?.length || 0}</p>

          <button onClick={() => likePost(post._id)}>
            Like
          </button>

          <hr />

          <h3>Comments</h3>

          <div className="comment-box">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText[post._id] || ""}
              onChange={(e) =>
                setCommentText((prev) => ({
                  ...prev,
                  [post._id]: e.target.value,
                }))
              }
            />

            <button onClick={() => addComment(post._id)}>
              Comment
            </button>
          </div>

          {comments[post._id]?.map((comment) => (
            <div className="comment" key={comment._id}>
              <strong>{comment.user?.name}</strong>
              <p>{comment.text}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Home;

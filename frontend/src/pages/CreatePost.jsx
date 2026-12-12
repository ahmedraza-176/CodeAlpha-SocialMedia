import { useState } from "react";
import axios from "axios";

function CreatePost() {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const createPost = async (e) => {
    e.preventDefault();

    try {
    await axios.post("http://localhost:5000/api/posts", {
  user: "6b1d40a705e1e71901a32147",
  text,
  image,
});

      alert("Post Created Successfully!");

      setText("");
      setImage("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Create Post</h2>

      <form onSubmit={createPost}>
        <textarea
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}

export default CreatePost;
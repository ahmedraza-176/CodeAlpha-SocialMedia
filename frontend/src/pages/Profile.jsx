import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);

  // User 1 ki ID
  const currentUserId = "6b1d409805e1e71901a32146";

  // User 2 ka profile fetch
  const getProfile = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/users/6b1d40a705e1e71901a32147"
      );

      setUser(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // User 1 follows User 2
  const followUser = async () => {
    try {
      await axios.post("http://localhost:5000/api/follows", {
        follower: currentUserId,
        following: user._id,
      });

      alert("User Followed Successfully!");
    } catch (error) {
      console.log("Follow Error:", error.response?.data);
      alert(error.response?.data?.message);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  return (
    <div>
      <h2>User Profile</h2>

      {user && (
        <div>
          <h3>{user.name}</h3>
          <p>{user.bio}</p>

          <button onClick={followUser}>
            Follow
          </button>
        </div>
      )}
    </div>
  );
}

export default Profile;
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import CreatePost from "./pages/CreatePost";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <nav className="navbar">
          <h1>Social<span>Hub.</span></h1>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/create-post">Create Post</Link>
          </div>
        </nav>

        <div className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/create-post" element={<CreatePost />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
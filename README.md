# SocialHub – Social Media Platform

A mini social media application developed using the MERN Stack as part of the CodeAlpha Full Stack Development Internship.

## Features

- User Profiles
- Create and View Posts
- Like Posts
- Comment on Posts
- Follow and Unfollow Users

## Technologies

**Frontend**
- React.js
- CSS
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
CodeAlpha_SocialMedia/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/social_media
```

Run backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Create User |
| GET | /api/users/:id | Get Profile |
| POST | /api/posts | Create Post |
| GET | /api/posts | Get Posts |
| PUT | /api/posts/:id/like | Like Post |
| POST | /api/comments | Add Comment |
| GET | /api/comments/:postId | Get Comments |
| POST | /api/follows | Follow User |
| DELETE | /api/follows | Unfollow User |

## Database

MongoDB Collections:
- Users
- Posts
- Comments
- Follows

## Developer

**Project:** SocialHub  
**Internship:** CodeAlpha – Full Stack Development  
**Technology:** MERN Stack
## Screenshots

### Home Page
![Home](screenshots/home.png)

### User Profile
![Profile](screenshots/profile.png)

### Create Post
![Create Post](screenshots/create-post.png)

### Comments
![Comments](screenshots/comments.png)

### Follow System
![Follow](screenshots/follow.png)
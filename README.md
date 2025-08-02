🌿 Wellness Session Platform

A secure full-stack platform where users can create, save drafts, and publish wellness sessions with metadata including tags and JSON resource links. Built with React, Node.js, Express, and MongoDB.

## Live Server

Frontend: https://wellness-session-platform-psi.vercel.app/

Backend: https://backend-sessions.onrender.com

🚀 Features

    ✅ User Authentication (JWT-based)

    📝 Session Editor with:

        Draft auto-save every 5 seconds

        Publish when ready

    📂 View personal and public sessions

    🔗 Attach JSON file URLs to sessions

    🎨 Clean UI using custom React components


🛠️ Tech Stack
Frontend 	Backend 	Database 	Deployment
React.js 	Node.js + Express 	MongoDB 	Render + Vercel

📁 Project Structure

wellness-session-platform/
│
├── back-end/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│
└── front-end/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── utils/
    │   ├── App.js
    │   └── index.js

⚙️ Setup Instructions
1️⃣ Clone the repository

git clone https://github.com/Jaswant-Yadav/Wellness-Session-Platform.git
cd Wellness-Session-Platform

3️⃣ Configure Environment Variables (Backend)

Create .env in /backend:

PORT=5000
MONGO_URI=mongodb://localhost:27017/wellness
JWT_SECRET=yourSecretKey


4️⃣ Start the Backend

cd backend
npm install
npm start

5️⃣ Start the Frontend

cd frontend
npm install
npm start

🧑‍💻 Key Routes & Functionality

🔐 Authentication

    POST /api/register - User registration

    POST /api/login - User login (returns JWT)

    Auth stored in localStorage

🧾 Sessions

    GET /my-sessions – List logged-in user's sessions

    GET /my-sessions/:id – Get a specific session

    POST /my-sessions/save-draft – Save/update draft

    POST /my-sessions/publish – Publish session

    GET /sessions/public – View public sessions

    

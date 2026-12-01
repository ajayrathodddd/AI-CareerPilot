# 🚀 AI CareerPilot

**AI-powered career development platform built with the MERN stack (MongoDB, Express.js, React.js, and Node.js).**

AI CareerPilot helps job seekers analyze resumes, evaluate job compatibility, identify skill gaps, build learning roadmaps, and track career preparation progress.

A full-stack portfolio project demonstrating modern web development, REST API integration, authentication, database management, and career-focused tools.

## ✨ Features

- 📄 **AI Resume Analyzer** — Upload PDF resumes, extract text, identify skills, calculate an ATS-style score, and receive improvement suggestions.
- 🎯 **Job Matcher** — Compare resume skills against job descriptions and identify matching and missing skills.
- 🧠 **Skill Gap Analysis** — Understand the skills required for a target job role.
- 🗺️ **Learning Roadmap** — Track learning progress and work through skill-based lessons.
- 💻 **Coding Practice** — Practice technical skills with structured coding exercises.
- 📊 **Analysis History** — Save and review previous resume analyses and job-match results.
- 🔐 **Authentication** — User registration, login, password hashing, JWT authentication, and protected API routes.
- 🗃️ **MongoDB Integration** — Store user accounts, resumes, job matches, learning progress, and analysis history.
- 📑 **PDF Processing** — Extract text from uploaded PDF resumes for analysis.

## 🏗️ MERN Stack Architecture

```text
              ┌──────────────────────────┐
              │      React Frontend      │
              │     Vite + Tailwind      │
              └────────────┬─────────────┘
                           │
                       REST API
                           │
                           ▼
              ┌──────────────────────────┐
              │     Node.js Backend      │
              │      Express.js          │
              │                          │
              │  Authentication         │
              │  Resume Analysis         │
              │  Job Matching            │
              │  Learning Progress       │
              │  Coding Practice         │
              │  Analysis History        │
              └────────────┬─────────────┘
                           │
                           ▼
              ┌──────────────────────────┐
              │        MongoDB           │
              │       Mongoose           │
              │                          │
              │  Users                   │
              │  Resumes                 │
              │  Job Matches             │
              │  Learning Progress       │
              │  Analysis History        │
              └──────────────────────────┘
```

## 🛠️ Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Recharts
- Lucide React
- Axios / Fetch API

### Backend
- Node.js
- Express.js
- REST API
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Multer
- pdf-parse

### Database
- MongoDB Atlas
- MongoDB
- Mongoose ODM

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Version Control:** Git and GitHub

## 📁 Project Structure

```text
AI-CareerPilot/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── resumeController.js
│   │   ├── jobMatchController.js
│   │   ├── historyController.js
│   │   ├── progressController.js
│   │   └── practiceController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   │
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── backend/                 # Previous FastAPI backend
│
├── .gitignore
└── README.md
```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/ajayrathodddd/AI-CareerPilot.git

cd AI-CareerPilot
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Configure the MERN backend

Open another terminal:

```bash
cd AI-CareerPilot/server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_connection_string
MONGODB_DATABASE=careerpilot

JWT_SECRET=your_long_random_secret

CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=
```

Replace the MongoDB URI and JWT secret with your own values.

### 4. Start the Express backend

```bash
npm start
```

Backend runs at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/health
```

Expected response:

```json
{
  "success": true,
  "message": "AI CareerPilot MERN API is running"
}
```

## 🌐 Live Deployment

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://ai-careerpilot-ochre.vercel.app |
| MERN Backend | Render | https://ai-careerpilot-mern-api.onrender.com |
| Database | MongoDB Atlas | Cloud Database |

### Production Environment Variables

Configure the following environment variables in Render:

```env
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
MONGODB_DATABASE=careerpilot
JWT_SECRET=your_long_random_secret
CLIENT_URL=https://ai-careerpilot-ochre.vercel.app
```

Configure this variable in Vercel:

```env
VITE_API_URL=https://ai-careerpilot-mern-api.onrender.com
```

Never commit actual environment variables or credentials to GitHub.

## 🔐 Security

- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected backend routes.
- User-specific database records.
- Environment-based configuration.
- File upload validation and size restrictions.
- CORS configuration for frontend communication.

## 🎯 What I Learned

This project helped me gain practical experience with:

- Building a complete MERN stack application.
- Developing REST APIs using Node.js and Express.js.
- Designing MongoDB schemas using Mongoose.
- Implementing authentication and authorization.
- Integrating React with an Express backend.
- Uploading and processing PDF files.
- Implementing resume analysis and job matching.
- Managing user-specific learning progress and history.
- Deploying frontend and backend applications separately.
- Migrating a Python FastAPI backend to Node.js and Express.js.

## 📌 Project Status

**Actively developed and deployed MERN stack portfolio project.**

The application uses React, Node.js, Express.js, and MongoDB, with its frontend deployed on Vercel and its new MERN backend deployed on Render.

## 👨‍💻 Author

**Ajay Rathod**

- GitHub: https://github.com/ajayrathodddd
- LinkedIn: https://linkedin.com/in/ajay-rathod-b64467413/
- Portfolio: https://ajay-rathod-portfolio-341e.vercel.app/

---

⭐ If you find this project useful, consider giving the repository a star.

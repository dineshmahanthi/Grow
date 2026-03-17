# 🎓 Learn & Grow AI

> A full-stack MERN-based intelligent placement preparation platform that helps students become job-ready through personalized, AI-driven guidance.

---

## 🌟 Features

| Feature | Description |
|---|---|
| **Job Description Analysis** | Paste any job description and instantly extract required skills |
| **Skill Gap Analysis** | Compare required skills with your profile to find gaps |
| **Custom Learning Roadmaps** | Auto-generated, phase-by-phase learning plans based on your gaps |
| **Curated Resources** | Filtered library of videos, articles, courses, and books |
| **Tips & Tricks Engine** | Category-based advice for coding, interviews, resume & more |
| **AI Career Assistant** | Keyword-aware chat assistant for real-time career guidance |
| **Placement Drive Calendar** | Browse and track upcoming campus/off-campus recruitment drives |

---

## 🏗️ Tech Stack

- **Frontend**: React 18, React Router v6, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT (JSON Web Tokens), bcryptjs

---

## 📁 Project Structure

```
Grow/
├── backend/
│   ├── controllers/        # Business logic
│   ├── middleware/         # JWT auth middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Express route definitions
│   ├── seed.js             # Seed resources, tips & placement drives
│   ├── server.js           # Express entry point
│   ├── .env.example        # Environment variable template
│   └── package.json
└── frontend/
    ├── public/
    └── src/
        ├── components/     # Shared UI (Navbar)
        ├── context/        # AuthContext (user + token)
        ├── pages/          # All page components
        ├── utils/          # Axios API instance
        ├── App.js
        └── index.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)

### 1 – Clone & install

```bash
git clone https://github.com/dineshmahanthi/Grow.git
cd Grow

# Backend
cd backend && npm install

# Frontend (separate terminal)
cd ../frontend && npm install
```

### 2 – Configure environment

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and set:
#   MONGODB_URI   – your MongoDB connection string
#   JWT_SECRET    – a long random secret
#   PORT          – (optional) defaults to 5000
```

### 3 – Seed initial data

```bash
cd backend
node seed.js
```

This creates 20+ resources, 20+ tips, and sample placement drives.

### 4 – Run

```bash
# Terminal 1 – backend
cd backend && npm run dev

# Terminal 2 – frontend
cd frontend && npm start
```

Open **http://localhost:3000** in your browser.

---

## 🔌 API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login & receive JWT |
| GET | `/api/auth/profile` | ✅ | Get own profile |
| PUT | `/api/auth/profile` | ✅ | Update profile / skills |
| POST | `/api/jobs/analyze` | ✅ | Analyze a job description |
| GET | `/api/jobs` | ✅ | List analyzed jobs |
| GET | `/api/jobs/:id/skill-gap` | ✅ | Skill gap for a job |
| POST | `/api/roadmaps/generate` | ✅ | Generate learning roadmap |
| GET | `/api/roadmaps` | ✅ | List roadmaps |
| GET | `/api/resources` | ✅ | Browse resources |
| GET | `/api/tips` | ✅ | Browse tips & tricks |
| GET | `/api/placement` | ✅ | Placement drives |
| POST | `/api/chat/send` | ✅ | Chat with AI assistant |

---

## 🔒 Security

- Passwords are hashed with **bcryptjs** (10 salt rounds)
- All protected routes require a valid **JWT Bearer token**
- `JWT_SECRET` must be set via environment variable — the server refuses to start without it
- Input validation on all write endpoints

---

## 📄 License

MIT

# 🎯 AI Resume & Job Matching Platform

A full-stack platform that uses OpenAI to automatically parse resumes, match them against job descriptions, and provide detailed compatibility scores with actionable feedback.

---

## 🧠 What This Project Does

| Feature | Description |
|---|---|
| **Resume Upload** | PDF upload with stream-based parsing (no disk storage) |
| **AI Parsing** | OpenAI extracts name, skills, experience, education from raw text |
| **Job Matching** | AI calculates match scores across 5 categories |
| **Match History** | All analyses saved to MongoDB per user |
| **Job Board** | Recruiters can post jobs; candidates match against them |
| **JWT Auth** | Secure registration/login with role-based access (candidate / recruiter) |

---

## 🗂️ Project Structure

```
ai-resume-matcher/
├── client/                      ← React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Navbar.js
│       │   ├── ScoreRing.js     ← Animated score visualization
│       │   └── MatchResults.js  ← Full results dashboard
│       ├── context/
│       │   └── AuthContext.js   ← JWT auth state
│       ├── pages/
│       │   ├── LoginPage.js
│       │   ├── RegisterPage.js
│       │   ├── DashboardPage.js
│       │   ├── UploadPage.js    ← PDF upload with drag & drop
│       │   ├── AnalyzePage.js   ← Core matching feature
│       │   ├── HistoryPage.js   ← Past analyses
│       │   └── JobsPage.js      ← Job board
│       ├── utils/
│       │   └── api.js           ← Axios instance with JWT interceptor
│       ├── App.js               ← React Router setup
│       └── index.css
│
├── server/                      ← Node.js + Express backend
│   ├── config/
│   │   └── db.js                ← MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── resumeController.js  ← PDF parsing pipeline
│   │   ├── jobController.js
│   │   └── matchController.js   ← AI matching logic
│   ├── middleware/
│   │   ├── auth.js              ← JWT protect + RBAC authorize
│   │   ├── upload.js            ← Multer stream-based (memoryStorage)
│   │   └── validator.js         ← express-validator + sanitizer
│   ├── models/
│   │   ├── User.js
│   │   ├── Resume.js
│   │   ├── Job.js
│   │   └── Match.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── resume.js
│   │   ├── jobs.js
│   │   └── match.js
│   ├── utils/
│   │   ├── openai.js            ← Resume parsing + job matching prompts
│   │   ├── pdfParser.js         ← pdf-parse wrapper
│   │   └── token.js             ← JWT generator
│   └── index.js                 ← Express entry point
│
└── package.json                 ← Root with concurrently script
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- OpenAI API key

---

### Step 1 — Clone and install dependencies

```bash
# Install root dev dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

---

### Step 2 — Configure environment variables

**Server** — copy and fill in:
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai-resume-matcher
JWT_SECRET=your_super_secret_key_here
OPENAI_API_KEY=sk-your-openai-api-key-here
CLIENT_URL=http://localhost:3000
```

**Client** — copy and fill in:
```bash
cd client
cp .env.example .env
```

Edit `client/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

### Step 3 — Start MongoDB

If using local MongoDB:
```bash
mongod
```

Or use MongoDB Atlas — paste the connection string into `MONGO_URI`.

---

### Step 4 — Run the project

From the **root** folder, run both servers together:
```bash
npm run dev
```

This runs:
- **Backend** on `http://localhost:5000`
- **Frontend** on `http://localhost:3000`

---

### Step 5 — Use the app

1. Open `http://localhost:3000`
2. Register an account (choose **Candidate** role)
3. Go to **Resume** → Upload your PDF resume
4. Go to **Analyze** → Paste a job description → Hit **Analyze Match**
5. View your score, matched/missing skills, and improvement suggestions
6. Check **History** for all past analyses

---

## 🔌 API Endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Register user |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | ✅ | Get current user |
| POST | `/api/resume/upload` | ✅ | Upload + parse PDF |
| GET | `/api/resume/me` | ✅ | Get my resume |
| DELETE | `/api/resume/me` | ✅ | Delete my resume |
| GET | `/api/jobs` | — | List all jobs |
| POST | `/api/jobs` | ✅ Recruiter | Create a job |
| POST | `/api/match/analyze` | ✅ | Match resume to custom JD |
| POST | `/api/match/job/:id` | ✅ | Match resume to saved job |
| GET | `/api/match/history` | ✅ | Get match history |
| GET | `/api/match/:id` | ✅ | Get specific match |

---

## 🛡️ Security Features

- **JWT authentication** on all protected routes
- **Role-Based Access Control** (RBAC) — recruiters vs candidates
- **Stream-based file upload** via `multer.memoryStorage()` — no files written to disk
- **Input sanitization** — all JD text stripped of HTML/scripts before sending to OpenAI
- **express-validator** on all user inputs
- **bcryptjs** password hashing

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Recharts, Axios |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| AI | OpenAI GPT-3.5-turbo |
| PDF Parsing | pdf-parse |
| Auth | JWT + bcryptjs |
| File Upload | Multer (memory storage) |
| Validation | express-validator |

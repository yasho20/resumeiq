ResumeIQ

An AI-powered resume analysis platform that scores resumes, matches them against job descriptions, generates tailored cover letters, and rewrites resume bullets — all powered by LLM reasoning rather than rule-based scoring.

Built as an evolution of an earlier NLP-based resume screening project, rebuilt as a full-stack app with a more capable AI backend.

Features


Resume Upload & Parsing — supports PDF and DOCX resumes (via pdfjs-dist and mammoth)
ATS Scoring — breaks down score across keywords, formatting, readability, and impact
Dashboard — visualizes scores and skill breakdowns with interactive charts
Job Description Matching — compares a resume against a job description, returning a match score, matched/missing keywords, and a fit verdict
AI Cover Letter Generator — generates a personalized cover letter based on resume content and job description, with selectable tone
Resume Bullet Rewriter — rewrites resume bullet points in different styles (impactful, metrics-driven, ATS-optimized, concise)
PDF Export — export results using jspdf and html2canvas


Tech Stack

Frontend: React 19, React Router, Tailwind CSS, Framer Motion, Recharts, Vite

Backend: Node.js, Express, Groq API (Llama 3.3 70B)

How It Works

Instead of using traditional NLP techniques (keyword matching, cosine similarity), ResumeIQ sends structured prompts to an LLM (via the Groq API) and parses the model's JSON response. A custom parser handles cases where the LLM returns malformed or incomplete JSON, repairing it before use.

Project Structure

ResumeIQ/
├── FRONTEND/     # React + Vite app
│   └── src/
│       ├── pages/        # Home, Upload, Dashboard, CoverLetter, Rewriter
│       └── services/     # API calls to backend
└── BACKEND/      # Express server
    └── server.js         # /api/analyze, /api/match, /api/coverletter, /api/rewrite

Running Locally

Backend

bashcd BACKEND
npm install
# add GROQ_API_KEY to a .env file
npm start

Frontend

bashcd FRONTEND
npm install
npm run dev

Background

This project builds on an earlier resume screening tool that used classical NLP techniques (text preprocessing, keyword extraction, cosine similarity) for resume-job matching. ResumeIQ reimplements and extends that idea with LLM-based analysis, adding cover letter generation, bullet rewriting, and a fuller dashboard experience.

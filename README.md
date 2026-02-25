# Academic Intelligence Platform 🎓📊

## 🚀 Live Demo
👉 https://academic-intelligence-platform-6pvh-198ymlcdl.vercel.app

---

## 📌 Project Overview

The **Academic Intelligence Platform** is a full-stack web application designed to analyze student academic performance, identify weak areas, predict academic risk, and generate intelligent study recommendations.

The platform emphasizes **explainable AI** rather than black-box machine learning, ensuring transparency and interpretability in risk prediction and recommendations.

This project demonstrates strong fundamentals in **full-stack development, data-driven decision systems, and production deployment**.

---

## 🎯 Problem Statement

Students often struggle to:
- Identify weak topics early
- Understand their academic risk level
- Plan studies effectively based on priority and importance

Most tools provide raw marks but **lack intelligent insights**.

This platform solves that gap by converting academic data into **actionable insights**.

---

## ✨ Key Features

### 📊 Interactive Dashboard
- Overview of academic status
- Weak topic count
- Study completion percentage
- Current risk status (Low / Medium / High)

### 📚 Subjects & Topics
- Structured syllabus view
- Topic-wise importance (weightage)

### ⚠️ Weak Topics Analysis
- Automatically identifies topics with low performance
- Highlights areas needing immediate attention

### 🧠 Academic Risk Prediction
- Predicts academic risk based on:
  - Attendance
  - Internal assessment scores
- Generates:
  - Risk level
  - Pass probability
  - Clear reasoning (explainable logic)

### 📜 Risk Prediction History
- Stores every risk evaluation
- Provides an audit trail for trend analysis

### ✅ Smart Study Plan
- Prioritized study recommendations
- Topic completion tracking
- Interactive checklist with animations

### 🌙 Dark / Light Mode
- Fully responsive UI
- Optimized for mobile and desktop

---

## 🧠 Explainable AI Logic

Instead of using opaque ML models, this project uses a **rule-based explainable AI engine**.

### Risk is calculated using:
- Attendance percentage
- Internal marks

Each prediction returns:
- Risk level (Low / Medium / High)
- Pass probability
- Explicit reasons (e.g., low attendance, low internal marks)

This ensures:
- Transparency
- Interpretability
- Trust in predictions

---

## 🛠️ Tech Stack

### Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- Framer Motion (animations)

### Backend
- Supabase
  - PostgreSQL database
  - API handling

### AI / Logic
- Rule-based explainable decision engine

### Deployment & DevOps
- Vercel (production deployment)
- GitHub (version control & CI/CD)

---

## 🗂️ Project Structure
academic-intelligence-platform/
│
├── app/
│ ├── dashboard/
│ ├── subjects/
│ ├── weak-topics/
│ ├── risk/
│ ├── recommendations/
│ ├── risk-history/
│ └── layout.tsx
│
├── lib/
│ ├── supabaseClient.ts
│ └── aiEngine.ts
│
├── public/
├── styles/
├── README.md
└── package.json


---

## 🚀 Deployment

The application is deployed on **Vercel** with continuous deployment enabled.

Any push to the main branch automatically triggers a new production build.

🔗 Live URL:  
👉 https://academic-intelligence-platform-6pvh-198ymlcdl.vercel.app

---

## 📈 Future Enhancements

- Risk trend visualization using charts
- What-if analysis for attendance and marks
- Role-based dashboards (student vs admin)
- Advanced analytics and recommendations

---

## 👩‍💻 Author

**Neha Chinnam**  
Computer Science Student  

GitHub: https://github.com/nehachinnam956

---

## ⭐ Why This Project Stands Out

- Real production deployment
- Explainable AI instead of black-box ML
- Clean architecture and UI
- Practical problem solving
- Industry-relevant tech stack

This project demonstrates the ability to **design, build, deploy, and explain** a real-world intelligent system.

# 🚀 StockAI — Premium Stock Prediction Web App

A full-stack AI-powered stock prediction platform with beautiful dark-blue glassmorphism UI,
JWT authentication, interactive charts, and a Python ML backend.

---

## 📁 Project Structure

```
stock-prediction-app/
├── backend/          ← Node.js + Express + SQLite (Port 5000)
├── frontend/         ← React.js + Tailwind CSS   (Port 3000)
└── ml-backend/       ← Python Flask ML API        (Port 5001)
```

---

## ⚡ Quick Start (Run all 3 servers)

### 1️⃣ Node.js Backend

```bash
cd backend
npm install
npm run dev
# → http://localhost:5000
```

### 2️⃣ Python ML Backend

```bash
cd ml-backend
pip install -r requirements.txt
python app.py
# → http://localhost:5001
```

### 3️⃣ React Frontend

```bash
cd frontend
npm install
npm start
# → http://localhost:3000
```

---

## 🔑 API Reference

### Auth (Node.js — Port 5000)

| Method | Endpoint              | Auth     | Description        |
|--------|-----------------------|----------|--------------------|
| POST   | /api/auth/register    | Public   | Create account     |
| POST   | /api/auth/login       | Public   | Login + JWT        |
| GET    | /api/auth/me          | 🔒 JWT   | Get current user   |
| GET    | /api/stocks/watchlist | 🔒 JWT   | User watchlist     |
| POST   | /api/stocks/watchlist | 🔒 JWT   | Add to watchlist   |

### ML API (Python — Port 5001)

| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| POST   | /api/predict           | AI stock prediction      |
| GET    | /api/chart-data?symbol | Historical price data    |
| GET    | /api/market-overview   | Market snapshot          |
| GET    | /api/search?q=         | Search stocks            |
| GET    | /api/health            | Health check             |

---

## 🛠 Tech Stack

- **Frontend**: React 18, Tailwind CSS, React Router DOM, Recharts, Lucide React
- **Backend**: Node.js, Express.js, better-sqlite3, JWT, bcryptjs
- **ML API**: Python 3, Flask, flask-cors
- **Database**: SQLite3 (auto-created on first run)
- **Auth**: JWT (7-day expiry) + bcrypt (12 salt rounds)

---

## 🎨 Features

- ✅ Beautiful dark-blue glassmorphism UI
- ✅ Animated Login & Signup with form validation
- ✅ JWT-secured routing (protected dashboard)
- ✅ Interactive area charts (Recharts) with period selector
- ✅ AI Prediction panel with confidence meters
- ✅ Live market overview ticker
- ✅ Password strength meter
- ✅ Responsive design (mobile-first)
- ✅ Smooth animations & hover effects
- ✅ Persistent SQLite database

---

## 📝 Environment Variables

`backend/.env`
```
PORT=5000
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
```

---

## ⚠️ Disclaimer

Stock predictions are simulated for **educational purposes only**.
This is NOT financial advice. Always consult a licensed financial advisor.
# food-chain-system

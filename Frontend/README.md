

#  Weather Dashboard with AI Assistant

##  Project Overview

This is a **multi-user Weather Dashboard application** that allows users to:

Search real-time weather by city
Save favorite locations

The goal is to combine **weather data  + full-stack development** into one smart application.

---

## Tech Stack (with Justification)

### Frontend

* Next.js → Fast rendering, routing, scalable UI
* Tailwind CSS → Rapid and clean UI development

## Backend

* Node.js + Express → Lightweight and scalable server
* MongoDB → Flexible NoSQL database for user data

### AI Integration

* Gemini API (via LangChain) → Smart contextual weather assistant

### Authentication

* JWT → Secure token-based authentication
* bcrypt → Password encryption

---

## Setup Instructions

## Frontend Setup

```bash id="frontend_setup"
cd Frontend
npm install
npm run dev
```

---

###  Backend Setup

```bash id="backend_setup"
cd backend
npm install
npm run dev
```

---

###  Environment Variables

Create `.env` in backend:

```env id="env_setup"
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

---

##  High-Level Architecture

```
Frontend (Next.js)
        ↓
API Requests
        ↓
Backend (Express.js)
        ↓
MongoDB Database
        ↓
Gemini AI Service
```

### Flow:

1. User logs in/registers
2. Frontend sends request to backend
3. Backend fetches weather + user data
4. AI processes weather + user query
5. Response returned to frontend

---

##  Authentication & Authorization

* User registration & login system
* Passwords hashed using bcrypt
* JWT token generated after login
* Protected routes for authenticated users only
* Token stored in frontend (localStorage)

---

## AI Agent Design & Purpose

The AI assistant uses **Google Gemini model** to act as a smart weather advisor.

### Purpose:

* Answer weather-related questions in natural language
* Provide suggestions like “carry umbrella” or “avoid travel”
* Combine real-time weather data with user queries

### Example:

User: *Should I go outside today?*
AI: *It is hot and sunny, stay hydrated and avoid peak afternoon hours.*

---

## 🎨 Creative / Custom Feature

### 🌟 AI Weather Assistant

A custom feature that:

* Combines weather API data + user questions
* Gives personalized human-like suggestions
* Acts like a smart virtual weather advisor

---

## 🧠 Key Design Decisions & Trade-offs

### ✔ Decisions

* Chose Next.js for performance
* MongoDB for flexible schema
* Gemini AI for intelligent responses

### ⚖️ Trade-offs

* AI API increases response time slightly
* Free-tier MongoDB has storage limits
* Requires internet for AI features

---

## 🚧 Known Limitations

* No offline mode
* AI depends on API availability
* Basic UI (can be improved further)
* Limited weather forecasting (current weather only)

---

## 🚀 Future Improvements

* 7-day weather forecast
* Voice-based AI assistant
* Map-based weather visualization
* Push notifications for weather alerts
* Deployment on cloud (Vercel + Render)

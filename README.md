# 📝 Todos

A full-stack Todo web application built with Next.js (App Router), MongoDB via (Mongoose), Bcrypt.js and Jose for secure authentication. Also task-fxier and chat bot widget like AI-feature.

---

## 🚩 Features

- ✅ Register & Login with Username/Password
- 🍪 HttpOnly cookie-based session using Jose
- ✏️ Create new Todos
- ✨ AI-Task Fixer
- 🔁 Toggle todo completed state
- 🗑️ Delete Todos
- 🤖 AI-Chat Bot Widget

---

## ⚙️ Environment variables

Create a `.env` in the project root with these variables:

```env
- PORT=5000
- MONGO_URI=mongodb+srv://sule-codeman:<password>@cluster.xxxxxxx.mongodb.net/
- SALT_ROUNDS=8                                         # Bcrypt rounds
- SECRET_KEY=a-string-secret-at-least-256-bits-long     # Jose secret
- TOKEN_EXPIRY=60m
- GEMINI_API_KEY=google-gemini-api-key
- COOKIES_SECURE=false
- COOKIE_SAMESITE=lax
```

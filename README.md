# AI Chat Bot - Backend ⚙️

The scalable and secure Node.js/Express backend that powers the AI-Chart-BOT, handling AI logic and persistent data storage.

## 📊 Message Processing Flow

```mermaid
sequenceDiagram
    autonumber
    User->>Frontend: Type Message & Send
    Frontend->>Frontend: Update UI (User Message)
    Frontend->>Backend: POST /api/chat (prompt, sessionId)
    Backend->>Groq: Generate AI Response
    Groq-->>Backend: AI response text
    Backend->>MongoDB: Save Conversation History
    Backend-->>Frontend: Success Response (AI Text)
    Frontend->>Frontend: Start Typing Animation
    Frontend->>User: Display AI Response (Animated)
```

## 🚀 Key Backend Features

- **Groq AI Integration**: Leveraging `llama-3.3-70b-versatile` for high-quality responses.
- **Modular Architecture**: Separate Controllers, Routes, and Models for clean code.
- **Session-Based History**: MongoDB persistence linked to session IDs.
- **Health Check Endpoint**: `/api/health` for monitoring server status.
- **CORS Configured**: Ready for secure cross-origin communication.

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB** (Mongoose)
- **Groq SDK**
- **Dotenv** (Config)

## ⚙️ Environment Variables

Create a `.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

## 🚀 Deployment (Render)

1. Connect this repository to Render.
2. Build Command: `npm install`
3. Start Command: `node server.js`
4. Set your Environment Variables in the "Environment" tab.

---
Part of the **MERN AI Chatbot** suite 🚀

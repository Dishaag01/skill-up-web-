# SkillUp Backend Setup Guide

## 🚀 Quick Start

### Option 1: Use the Development Script (Recommended)
```bash
./start-dev.sh
```

### Option 2: Manual Setup

#### 1. Start Backend Server
```bash
cd backend
npm install
npm start
```

#### 2. Start Frontend (in a new terminal)
```bash
npm start
```

## 📡 API Endpoints

### Chat API
- **POST** `/api/chat` - AI Chat functionality
- **Body**: `{ "message": "your question", "conversationHistory": [] }`

### Skill Assessment
- **POST** `/api/skill-assessment` - Submit skill assessment
- **Body**: `{ "answers": { "question1": "answer1" } }`

### Learning Roadmap
- **GET** `/api/learning-roadmap/:careerPath` - Get learning roadmap
- **Paths**: `software-engineer`, `data-scientist`, `product-manager`, `marketing-manager`

### Job Predictions
- **GET** `/api/job-predictions` - Get job market predictions

### Interview Questions
- **GET** `/api/interview-questions/:category` - Get interview questions
- **Categories**: `behavioral`, `technical`, `situational`

### Resume Builder
- **POST** `/api/resume/save` - Save resume data
- **GET** `/api/resume/:id` - Get resume data

### Personal Brand
- **GET** `/api/personal-brand/score` - Get personal brand score

### Soft Skills
- **GET** `/api/soft-skills` - Get soft skills data

## 🔧 Configuration

### Backend Port
- Default: `5000`
- Change in `backend/server.js`: `const PORT = process.env.PORT || 5000;`

### Frontend Port
- Default: `3000`
- React will automatically use next available port if 3000 is busy

## 🐛 Troubleshooting

### Backend won't start
1. Check if port 5000 is available: `lsof -i :5000`
2. Install dependencies: `cd backend && npm install`
3. Check Node.js version: `node --version` (should be 14+)

### Frontend can't connect to backend
1. Ensure backend is running on port 5000
2. Check browser console for CORS errors
3. Verify API endpoints are accessible: `curl http://localhost:5000/api/health`

### Features not working
1. Check browser console for errors
2. Verify backend is running and accessible
3. Check network tab in browser dev tools for failed API calls

## 📝 Development Notes

- Backend uses Express.js with CORS enabled
- All API responses follow the format: `{ "success": boolean, "data": any, "error": string }`
- Mock data is used for demonstration - replace with real database in production
- AI responses are simulated - integrate with OpenAI API for real AI functionality

## 🔗 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

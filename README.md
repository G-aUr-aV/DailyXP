# 🎮 DailyXP - Gamified Daily Task Tracker

A modern, gamified task tracker for YouTube tutorials, DSA problems, and daily tasks. Level up your learning with XP points, achievements, and AI-powered coaching!

![DailyXP](https://img.shields.io/badge/version-1.0.0-blue) ![Node](https://img.shields.io/badge/node-%3E%3D22.0.0-green) ![MongoDB](https://img.shields.io/badge/mongodb-required-brightgreen)

## ✨ Features

- **📺 YouTube Tutorial Tracking** - Track video progress with exact timestamps, auto-resume
- **💻 DSA Problem Tracking** - Organize coding challenges from LeetCode, HackerRank, etc.
- **📋 Daily Task Management** - General tasks with deadlines
- **🎯 Weekly Dashboard** - Focus on current week's quests
- **⚡ XP & Leveling System** - Earn points for completing quests
- **🔥 Streak Tracking** - Maintain daily activity streaks
- **🏆 Achievements** - Unlock badges for milestones
- **📊 Weekly Spillage** - Incomplete quests roll over with tracking
- **🤖 AI Complexity Analysis** - Automatic XP assignment based on content
- **📧 Daily Coaching Emails** - LLM-powered personal trainer motivation

## 🚀 Quick Start

### Prerequisites

- Node.js 24 for development and CI
- MongoDB (local or Atlas)
- Optional Cerebras or Gemini API key for AI features

### Install and run

From a fresh clone:

```bash
npm ci
cp server/.env.example server/.env
npm run dev
```

Set `MONGODB_URI` in `server/.env`. Clear the example API and SMTP credentials for features you do not use. The UI is at http://localhost:5173, and the API is at http://localhost:3001. Set `CLIENT_URL` to the frontend origin if you change it. Run the API on a trusted network because it has no built-in sign-in.

### Verify

```bash
git ls-files -z -- 'server/src/*.js' 'server/scripts/*.js' | xargs -0 -r -n 1 node --check
npm run build
```

The syntax check and production build run without MongoDB or provider credentials.

### Linux desktop shortcut

With Node.js and npm available to your desktop session and the checkout configured, run this from the repository root:

```bash
mkdir -p "$HOME/.local/bin"
ln -s "$(pwd -P)/start-dailyxp.sh" "$HOME/.local/bin/dailyxp"
install -Dm644 dailyxp.desktop "${XDG_DATA_HOME:-$HOME/.local/share}/applications/dailyxp.desktop"
```

Launch **DailyXP** from your applications menu. The shortcut opens a terminal and the local app at http://localhost:5173.
If you move the checkout, update the symlink so it points to the new location.

## 📁 Project Structure

```
DailyXP/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── services/       # API client
│   │   └── styles/         # Gamified CSS theme
│   └── package.json
├── server/                 # Express + MongoDB backend
│   ├── src/
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # LLM, email services
│   │   └── utils/          # Helper functions
│   ├── .env
│   └── package.json
└── package.json            # Monorepo root
```

## 🎮 XP System

| Complexity | Base XP | With Early Bonus (+25%) |
|------------|---------|-------------------------|
| Easy       | 50      | 62                      |
| Medium     | 100     | 125                     |
| Hard       | 200     | 250                     |
| Epic       | 500     | 625                     |

**Streak Bonuses:** Maintain daily activity for bonus multipliers!

## 📡 API Endpoints

### Quests
- `GET /api/quests` - List quests (with filters)
- `GET /api/quests/dashboard` - Get dashboard data
- `POST /api/quests` - Create quest
- `PUT /api/quests/:id/complete` - Complete quest

### Video Progress
- `POST /api/video-progress/:questId` - Save progress
- `GET /api/video-progress/:questId` - Get history

### Stats
- `GET /api/stats` - Get user stats
- `POST /api/stats/check-achievements` - Check for new achievements

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite 5, React Router
- **Backend:** Node.js, Express, MongoDB/Mongoose
- **AI:** Cerebras or Google Gemini (with mock fallback)
- **Styling:** Custom gamified CSS theme

## 📝 License

MIT

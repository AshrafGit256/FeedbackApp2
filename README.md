# Feedback App — Ionic + React

A fully mobile-ready feedback collection app built with Ionic Framework + React + TypeScript.

## 📱 Screens
- **FeedbackPage** (`/feedback`) — Star rating, category picker, comment, email
- **SuccessPage** (`/success`) — Confirmation screen after submission
- **AdminPage** (`/admin`) — View all submitted feedback with summary stats

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run in browser
```bash
ionic serve
# or
npm run dev
```

### 3. Add mobile platforms
```bash
# Android
ionic cap add android
ionic cap sync
ionic cap open android

# iOS
ionic cap add ios
ionic cap sync
ionic cap open ios
```

## 🔌 Connecting to Your Backend

Edit `src/services/api.ts`:
```ts
const BASE_URL = 'https://your-api.com/api';  // ← put your URL here
```

## 📡 API Endpoints Expected

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/feedback | Submit feedback (User App) |
| GET | /api/feedback | Get all feedback (Admin Dashboard) |
| DELETE | /api/feedback/:id | Delete a feedback item (Admin) |

## 🛠 Tech Stack
- Ionic Framework v8 (React)
- React 18 + TypeScript
- Capacitor (for native iOS/Android)
- Ionicons (icons)

## 📂 Project Structure
```
src/
├── pages/
│   ├── FeedbackPage.tsx    ← Main user form
│   ├── SuccessPage.tsx     ← Post-submit screen
│   └── AdminPage.tsx       ← Admin dashboard
├── services/
│   └── api.ts              ← All API calls centralized here
├── theme/
│   └── variables.css       ← Ionic color theme
├── App.tsx                 ← Router setup
└── main.tsx                ← App entry point
```

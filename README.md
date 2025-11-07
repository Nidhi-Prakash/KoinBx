# KoinBx

Crypto trading dashboard with real-time price updates using Firebase.

## Features

- Live data sync with Firebase Realtime Database
- Hot List & New List tabs
- Responsive design
- Dark/Light theme
- Market filters

## Setup

### Prerequisites

- Node.js 18+
- Firebase account

### Installation

```bash
npm install
```

### Firebase Configuration

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Realtime Database
3. Create `.env.local` in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your_project.firebaseio.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Database Setup

Import `data.json` into Firebase Realtime Database:
1. Open Firebase Console
2. Go to Realtime Database
3. Click ⋮ menu → Import JSON
4. Select the `data.json` file

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── page.tsx           # Main dashboard
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── Navbar.tsx         # Navigation
│   └── MarketsTable.tsx   # Markets table
├── lib/
│   └── firebase.ts        # Firebase config
└── types/
    └── crypto.ts          # TypeScript types
```

## Tech Stack

Next.js 14, TypeScript, Firebase, Tailwind CSS

## Production Build

```bash
npm run build
npm start
```

# Facebook Clone

A full-featured Facebook clone built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- **News Feed** - View and create posts with text and images
- **Likes & Comments** - Interactive engagement on posts
- **User Profiles** - View profiles with cover photos, bio, friends, and posts
- **Friend System** - Send/accept/reject friend requests, people you may know suggestions
- **Messenger** - Real-time messaging with conversation list
- **Responsive Design** - Works on desktop and mobile
- **Authentication** - Login/logout with session management

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context
- **Data**: In-memory store with seed data

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

- **Email**: john@example.com
- **Password**: password123

## Project Structure

```
src/
├── app/
│   ├── api/          # API routes (posts, comments, likes, friends, messages)
│   ├── friends/      # Friends page
│   ├── login/        # Login page
│   ├── messenger/    # Messenger page
│   ├── profile/      # Profile page
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home/Feed page
├── components/       # Reusable UI components
├── context/          # React context providers
└── lib/              # Utilities, types, and data store
```

# CollegeDiscover 🎓

A full-stack college discovery platform built with Next.js 16, TypeScript, Tailwind CSS, and Prisma.

## Features
- 🔍 Search & filter colleges by name, state, type, fees
- 📊 Side-by-side college comparison (up to 3)
- 🎯 Rank predictor based on exam and rank
- ❤️ Save/bookmark favourite colleges
- 💬 Community Q&A forum
- 🔐 JWT auth (signup / login)

## Tech Stack
- **Frontend:** Next.js 16 App Router, TypeScript, Tailwind CSS v4
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** JWT via HTTP-only cookies

## Quick Start

### Step 1 — Install Node.js
Download from https://nodejs.org (choose LTS version)

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Set up environment variables
Create a `.env.local` file and fill in your database URL and JWT secret:
```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/college_discovery"
JWT_SECRET="your-random-secret"
```

> **Free database:** Sign up at https://neon.tech → create a project → copy the connection string

### Step 4 — Set up the database
```bash
npx prisma generate
npx prisma db push
```

### Step 5 — Run the app
```bash
npm run dev
```
Open http://localhost:3000

## Deploy to Vercel (Free)
1. Push to GitHub
2. Go to https://vercel.com → Import project
3. Add environment variables (DATABASE_URL, JWT_SECRET)
4. Deploy!

## Project Structure
```
app/
  page.tsx           → Homepage
  colleges/          → College listing with search & filters
  colleges/[id]/     → College detail with tabs
  compare/           → Side-by-side comparison
  predictor/         → Rank predictor
  saved/             → Saved colleges
  qa/                → Community Q&A
  login/             → Login page
  signup/            → Signup page
  api/               → All API routes
lib/
  auth.ts            → JWT helpers
  data.ts            → Mock data (8 colleges)
  prisma.ts          → Prisma client
prisma/
  schema.prisma      → Database schema
```

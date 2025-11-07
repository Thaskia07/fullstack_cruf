# Fullstack Project (Node.js + Express + MySQL) + React (Vite)

## Overview
- Backend: Node.js with Express, connects to MySQL (use SQLyog or any MySQL client).
- Frontend: React with Vite.
- Simple CRUD example for a `books` table.

## Quick setup
1. Create MySQL database and table using `sql/init.sql`.
2. Backend:
   - `cd backend`
   - `npm install`
   - Copy `.env.example` to `.env` and fill DB values
   - `npm run dev` (uses nodemon if you install it) or `node index.js`
3. Frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev` (Vite dev server)

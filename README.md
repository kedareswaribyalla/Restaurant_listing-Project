# Restaurant Listing (React + TypeScript, Node.js, MongoDB)

## Prerequisites
- Node.js (18+)
- npm
- MongoDB (local or Atlas)

## Setup backend
1. Open terminal -> "cd backend"
2. "npm install"
3. Copy ".env.example" to ".env" and set "MONGODB_URI" (or use default local)
4. " npm run seed"  # seeds sample data
5. "npm start"     # or "npm run dev" to use nodemon

Backend runs on: http://localhost:5000

## Setup frontend
1. Open new terminal -> "cd frontend"
2. "npm install"
3. "npm run dev"
4. Open http://localhost:5173

## Notes
- If backend is on another host or port, update "frontend/src/api.ts" baseURL.
- For production build, build frontend and serve via static server or connect to Node server.

## Flow Chart
restaurant-listing-project/
|-- backend/
| |-- package.json
| |-- index.js
| |-- models/Restaurant.js
| |-- seed.js
| |-- .env.example
|-- frontend/
| |-- package.json
| |-- tsconfig.json
| |-- vite.config.ts
| |-- src/
| | |-- main.tsx
| | |-- App.tsx
| | |-- api.ts
| | |-- types.ts
| | |-- components/RestaurantList.tsx
| | |-- components/RestaurantCard.tsx
| | |-- index.css
| README.md
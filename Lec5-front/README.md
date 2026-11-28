# Lec5-front

React (Vite) frontend for the Lec5 API. Uses axios, shadcn/ui, Tailwind CSS v4 and react-router.

## Setup

1. Start the backend in `../Lec5` (`npm run dev`, runs on http://localhost:3000).
2. `cp .env.example .env` and set `VITE_API_URL` if the API runs elsewhere.
3. `npm install`
4. `npm run dev` → http://localhost:5173

## Features

- Sign up / sign in with JWT; token stored in `localStorage` and sent as `Authorization: Bearer <token>` by an axios interceptor. A 401 logs the user out.
- Protected home page: feed (newest first), create post, like / dislike toggle per post.

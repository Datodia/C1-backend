# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Course demo project. Audience: the course instructor, classmates and recruiters reviewing a full-stack portfolio piece. They sign up, scan the feed, post, react and comment to see that every flow works end to end.

## Product Purpose
"Lec5 Feed" is the React frontend for the Lec5 Express + MongoDB API. It demonstrates token-based auth (JWT), protected routes, creating posts, like/dislike reactions and writing comments. Success = every flow works on first try and the interface feels like a real social product, not a tutorial.

## Positioning
A small, complete social feed built from scratch on a hand-written API: auth, posts, reactions and comments wired together with validation errors surfaced in the UI.

## Operating Context
Runs locally: API on http://localhost:3000, frontend on http://localhost:5173 (Vite). Reviewers usually open it on a laptop browser; mobile width must still work.

## Capabilities and Constraints
- Stack: React 19 + Vite, React Router, axios, shadcn/ui (Base UI primitives), Tailwind CSS v4, lucide icons, sonner toasts.
- API: `/auth/sign-up`, `/auth/sign-in` (returns JWT), `/auth/current-user`, `/posts` (GET/POST, protected), `/posts/:id/reactions` (like/dislike toggle), `/comments` (POST protected).
- Server validation messages are in Georgian; UI copy is in English.
- Post title 3–100 chars, body 5–1000 chars; comment 1–500 chars. Password needs upper, lower, digit and symbol, 6–20 chars.
- No images, avatars, profiles, editing or pagination yet.

## Brand Commitments
Name: "Lec5 Feed" (keep as-is).

## Evidence on Hand
Only real user-generated posts and comments from the API. No testimonials, metrics or marketing claims exist; do not invent any.

## Product Principles
1. Every flow must visibly work: clear loading, empty, error and success states.
2. Feel like a real social product, not a class exercise.
3. Show server validation errors next to the field they belong to.
4. Keep it small and fast: one feed, no clutter.

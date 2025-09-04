# React Quiz App (Frontend)

A responsive Quiz App in React that loads multiple-choice questions (Open Trivia DB or local fallback), tracks answers, calculates scores, and shows detailed results with restart and optional high-score persistence.

## Features

- Single-question flow with four options, enforced selection before proceeding
- Progress bar, per-question 30s timer (auto-advance on expiry)
- Final score and detailed results summary (user vs. correct)
- Restart, difficulty selection (easy/medium/hard), local fallback data
- Responsive Tailwind UI, keyboard accessible, and Router v6 routes for /quiz and /results
- Optional high score stored in localStorage

## Tech Stack

- React + Vite
- React Router v6 for routing
- Tailwind CSS via @tailwindcss/vite plugin
- Open Trivia DB API (encode=url3986) with robust fallback

## Getting Started

1. Install dependencies:
   - npm install

2. Run in development:
   - npm run dev

3. Build for production:
   - npm run build
   - npm run preview (optional local preview)

Deploy the `dist/` output to Netlify, Vercel, or any static host.

## Configuration

- Difficulty can be changed from the dropdown on the quiz page.
- Total questions is set to 10 by default (see `QuizPage.jsx`); set between 5–10.
- API fetch uses encode=url3986 for safe decoding; falls back to `src/data/questions.json` on errors/short data.

## Architecture

- `services/triviaApi.js` fetches and normalizes questions from the API; on errors, it falls back to local JSON.
- `pages/QuizPage.jsx` orchestrates the quiz state (questions, answers, progress, timer, navigation).
- `pages/ResultPage.jsx` displays a score summary and persists best score via `useLocalStorage`.
- `components/QuestionCard.jsx` renders accessible options; `ProgressBar.jsx` and `Timer.jsx` enhance UX; `ScoreBadge.jsx` shows current score.
- `utils/` contains `decodeHtml` and `shuffle` helpers to handle API encodings and answer order.
- Tailwind CSS provides responsive utility-first styling with a minimal design system.

## Accessibility

- Radio inputs with labels and focus rings.
- Keyboard navigation supported across inputs and buttons.
- Live timer updates via polite aria-live.

## Notes

- Page refresh resets in-memory quiz state by design.
- Skipping is optional (disabled by default); enabling Skip is as simple as uncommenting the button and allowing next without an answer.


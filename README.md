# Quiz App (Express + TypeScript)

A simple quiz backend API with an in-browser UI. Supports creating quizzes, adding questions (single choice, multiple choice, text), fetching questions without answers, submitting answers for scoring, and optional MongoDB persistence. The UI includes player-name entry, 10-minute timer with auto-submit, score feedback, and celebratory animations.

## Features
- RESTful API using Express.
- Question types: single, multiple, text (with word-limit validation).
- Fetch questions without correct answers (safe for clients).
- Submit answers and get `{ score, total }`.
- Optional MongoDB storage via Mongoose (falls back to in-memory).
- Auto-seed a default quiz on startup if none exist.
- Frontend at `/` to play a quiz with:
  - Player name prompt
  - Total questions preview
  - 10-minute countdown and auto-submit
  - Score + friendly feedback
  - Animations: confetti (>=10), rocket (>=15), both (>=20)

## Tech Stack
- Node.js, Express, TypeScript
- Jest + ts-jest for unit tests
- Joi for request validation
- Optional: MongoDB + Mongoose

## Getting Started

1) Install dependencies
```bash
npm install
```

2) (Optional) Create `.env` in project root to enable MongoDB
```env
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
PORT=3000
```
If `MONGODB_URI` is missing or connection fails, the app uses an in-memory store.

3) Run in development
```bash
npm run dev
```
Visit `http://localhost:3000/` to play the quiz.

4) Build and run production
```bash
npm run build
npm start
```

## End-to-End Flow
1. Server starts → connects to Mongo (if configured) → `seedIfEmpty` creates a default quiz if none exist.
2. Browser loads `/` → enter player name → app auto-selects the first quiz and shows total question count.
3. Start → 10-minute timer begins → answer questions.
4. Submit (or auto-submit on timeout) → server returns `{ score, total }` (and echoes `playerName`).
5. UI shows score, feedback message, and celebratory effects based on score.

## API Reference
Base URL: `/api/quizzes`

- Create Quiz
  - POST `/`
  - Body: `{ "title": string }`
  - Response: `Quiz`

- List Quizzes
  - GET `/`
  - Response: `Quiz[]`

- Add Question to Quiz
  - POST `/:quizId/questions`
  - Body for single choice:
    ```json
    {
      "text": "2+2?",
      "type": "single",
      "options": [
        { "text": "3" },
        { "text": "4", "isCorrect": true }
      ]
    }
    ```
  - Body for multiple choice:
    ```json
    {
      "text": "Select vowels",
      "type": "multiple",
      "options": [
        { "text": "a", "isCorrect": true },
        { "text": "b" },
        { "text": "e", "isCorrect": true }
      ]
    }
    ```
  - Body for text:
    ```json
    { "text": "Explain AI", "type": "text", "maxWords": 300 }
    ```
  - Response: `Question`

- Get Quiz Questions (no answers)
  - GET `/:quizId/questions`
  - Response: `Question[]` (without correct answers)

- Submit Answers
  - POST `/:quizId/submit`
  - Body:
    ```json
    {
      "playerName": "Alice",
      "answers": [
        { "questionId": "...", "selectedOptionIds": ["..."] },
        { "questionId": "...", "selectedOptionIds": ["...", "..."] },
        { "questionId": "...", "textAnswer": "..." }
      ]
    }
    ```
  - Response: `{ "playerName": string|null, "score": number, "total": number }`

## Data Model (TypeScript)
- `Quiz`: `{ id: string, title: string, questions: Question[] }`
- `Question` union:
  - Single: `{ id, text, type: 'single', options: Option[], correctOptionId }`
  - Multiple: `{ id, text, type: 'multiple', options: Option[], correctOptionIds }`
  - Text: `{ id, text, type: 'text', maxWords? }`
- `Option`: `{ id: string, text: string }`

IDs are generated with `crypto.randomUUID()`.

## Validation Rules
- `title`: required, 1-200 chars.
- Question `text`: required, 1-1000 chars.
- `type`: one of `single`, `multiple`, `text`.
- For `single`/`multiple`: 2–10 options required.
- For `single`: exactly one correct option (via `isCorrect: true` or `correctOptionId`).
- For `multiple`: at least one correct option (via `isCorrect: true` or `correctOptionIds`).
- For `text`: `maxWords` 1–300 (default 300). Scoring accepts any non-empty answer within limit.

## Scoring
- Single: +1 if selected option equals correct option.
- Multiple: +1 only if exact set match (all correct selected, no incorrect selected).
- Text: +1 for non-empty answer within `maxWords`.
- Response: `{ score, total }`.

## Frontend (/public/index.html)
- Player name prompt → loads first quiz → displays total questions.
- 10-minute timer with auto-submit on expiration.
- After submit:
  - Feedback message based on percentage.
  - Effects by thresholds:
    - `score >= 10`: confetti
    - `score >= 15`: rocket fly + “You X marks welldone! 🚀”
    - `score >= 20`: both confetti and two rockets

## Seeding
On startup, `seedIfEmpty` runs:
- If no quizzes exist, creates a default "General Knowledge" quiz with a few questions.

## Tests
Run unit tests (focus on scoring):
```bash
npm test
```

## Project Scripts
- `npm run dev` – Start in development (ts-node + nodemon)
- `npm run build` – Compile TypeScript to `dist/`
- `npm start` – Run compiled server
- `npm test` – Run Jest tests

## Directory Structure
```
src/
  controllers/      Express route handlers
  db/               Mongo connection helper
  models/           Type and Mongoose schemas
  repositories/     DB/memory repository abstraction
  routes/           Express routers
  services/         Business logic (validation, scoring)
  store/            In-memory store fallback
  seed.ts           Startup seeding
public/
  index.html        Frontend quiz UI
```

## Notes & Tips
- MongoDB is optional; missing/failed connection falls back to memory store.
- If using MongoDB Atlas, allow your IP and set `MONGODB_URI` in `.env`.
- For mobile browsers, caching is disabled for quiz fetches.

## License
MIT

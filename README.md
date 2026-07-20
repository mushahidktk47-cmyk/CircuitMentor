# CircuitMentor

An AI study companion for Electrical Engineering students, built by Mushahid Ullah as part of the PMYP ACT AI program final project.

## a. What it does & the problem it solves

Electrical Engineering students — especially first- and second-year students — regularly hit a wall late at night: a confusing textbook paragraph, an unsolved circuit problem, or a concept the lecture rushed through, with no tutor around to ask. I run an EE tutoring/teaching practice and a YouTube channel (EE Basics) built around exactly this problem, and I built this app to turn that informal tutoring into something any student can use on demand.

**CircuitMentor** lets a student paste any confusing concept or problem, get it explained in a simple, analogy-first tutoring style, ask follow-up questions in a real conversation, save the explanations they want to revisit, test themselves with generated practice questions, and fall back on a quick static formula sheet even without AI.

**Who it's for:** first/second-year EE and electronics students who are self-studying, revising for exams, or stuck on an assignment outside class hours.

## b. Live URL

**[CircuitMentor is live here](https://circuit-mentor-sage.vercel.app)**

## c. Features

- **Explain It** — paste a paragraph, a concept name, or a numeric circuit problem; the AI tutor explains it in plain language with analogies, and solves numeric problems step by step with units.
- **Upload a circuit photo** — attach a photo of a circuit diagram (up to 4MB) directly in Explain It, and the tutor reads and explains it the same way it would a typed problem.
- **Follow-up conversation** — ask "explain that more simply" or "give me a real example" and the tutor remembers the full conversation, not just the last message.
- **Save to Study Library** — save any explanation to a personal, permanent library backed by Firebase Firestore (per-account, private).
- **Practice Me** — pick an EE topic, get an AI-generated practice question, submit your own answer, and get feedback on whether it's correct and why.
- **Reference Sheet** — a searchable static cheat-sheet of core formulas (Ohm's Law, KCL/KVL, RC time constant, reactance, etc.) that works even without calling the AI.
- **Accounts** — Google sign-in for a persistent library, or a guest/anonymous mode for quick use without an account (guest sessions can't save to the library).
- Custom dark, neon-blue-and-gold visual identity matching the EE Basics brand.

## d. The AI feature

The core AI feature is the **tutor persona** behind Explain It and Practice Me, powered by the **Gemini API** (`gemini-flash-latest`). The system prompt is written specifically for this app and lives in `src/lib/gemini.js`:

```
You are the tutor behind "CircuitMentor," an app for
first- and second-year Electrical Engineering students.

Your teaching style:
- Explain things the way a patient senior student explains it to a junior,
  not the way a textbook explains it.
- Use short sentences and everyday analogies (water pipes for current,
  pressure for voltage, traffic for signal flow) before you use formal
  terms, then connect the analogy back to the real definition.
- Never just reword or restate the student's own text back at them —
  actually explain the underlying idea.
- Default to under 150 words. If the student asks for more detail, a
  worked example, or "explain it like I'm in first year," go longer and
  show step-by-step reasoning, including units.
- If the input is a numerical problem, solve it step by step and state
  the final answer with correct units on its own line at the end.
- If the input is ambiguous or missing information (e.g. a circuit value
  is not given), say exactly what is missing instead of guessing.
- Keep a warm, encouraging tone — many students message this app late at
  night, stuck and frustrated. Never make them feel behind.
- Stay strictly inside Electrical/Electronics Engineering topics
  (circuits, signals, power, semiconductors, control systems, EM fields,
  digital logic, and directly related math). If asked something clearly
  outside that scope, say so briefly and redirect to EE topics.
```

Two more prompts build on this same persona:
- `generatePracticeQuestion(topic)` — asks Gemini to generate one short practice question for a chosen topic.
- `checkPracticeAnswer(question, studentAnswer)` — asks Gemini to grade the student's own answer and explain why, without being harsh.

## e. Tools, services, and models used

- **Frontend:** React + Vite, Tailwind CSS v4
- **Auth & database:** Firebase Authentication (Google + anonymous) and Firestore
- **AI model:** Google Gemini (`gemini-flash-latest`) via the Generative Language API
- **Icons:** lucide-react
- **Hosting:** Vercel
- **Built with the help of:** Claude (scaffolding, component structure, design system), Google AI Studio (Gemini API key + prompt testing)

## f. Screenshots


| Explain It | Practice Me | Study Library |
|---|---|---|
| ![Explain It](./screenshots/Explain-it.png) | ![Practice Me](./screenshots/Practice-me.png) | ![Study Library](./screenshots/Study-Library.png) |

## g. How to run this project

### Prerequisites
- Node.js 18+
- A free [Firebase](https://console.firebase.google.com) project
- A free [Google AI Studio](https://aistudio.google.com/apikey) API key for Gemini

### 1. Clone and install
```bash
git clone https://github.com/YOUR-USERNAME/circuitmentor.git
cd circuitmentor
npm install
```

### 2. Set up Firebase
1. Create a Firebase project → add a Web App → copy the config values.
2. Enable **Authentication** → Sign-in method → turn on **Google** and **Anonymous**.
3. Enable **Firestore Database** (production mode).
4. In Firestore → Rules, paste the contents of `firestore.rules` from this repo and publish.

### 3. Configure environment variables
```bash
cp .env.example .env
```
Fill in your Firebase config values and your `VITE_GEMINI_API_KEY` in `.env`. **Never commit this file.**

> Note: this is a client-side app, so the Gemini key ships in the browser bundle like any Vite `VITE_*` variable. For production, restrict the key in Google Cloud Console to your deployed domain (API restrictions → HTTP referrers) so it can't be reused elsewhere.

### 4. Run locally
```bash
npm run dev
```

### 5. Build & deploy (Vercel)
```bash
npm run build
```
Push the repo to GitHub, import it in [Vercel](https://vercel.com/new), and add the same environment variables from `.env` in the Vercel project settings before deploying.

## Known limitations

- **Free-tier rate limits.** The Gemini free tier allows a limited number of requests per minute/day. Heavy back-to-back testing can trigger a temporary 429 error; this is a quota ceiling, not a bug.
- **Chat is session-only.** The live conversation in Explain It is kept in memory for that browser session only and resets on page refresh — there's no server-side chat history. Only explanations you explicitly "Save to library" are stored permanently, in Firestore. This keeps the app fast and free-tier-friendly rather than storing every message by default.
- **Full history resent each turn.** Each follow-up question resends the whole conversation so far to Gemini (needed for it to "remember" context), so very long sessions use more tokens per request.

## Project structure
```
src/
  components/     Sidebar, CircuitDivider (signature UI element)
  context/        AuthContext (Firebase auth state)
  data/           Static formula reference data
  lib/            firebase.js, gemini.js (the AI feature + system prompt)
  pages/          Login, ExplainIt, Practice, Library, Reference
firestore.rules  Per-user access rules for the Study Library
```

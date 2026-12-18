# Kusoma wana 📚

Study hub for **OIT 113: Probability & Statistics** (Open University of Tanzania), and for the other people studying with it. Kadioko is the owner of the built-in OIT 113 content.

## Features

- **People** — on first load, pick your name. Each person has their own study space, progress and topics. Settings manages the list.
- **Notes** — full chapter notes rendered with KaTeX math, based directly on the OIT 113 modules
- **Quizzes** — exam-style multiple choice with instant feedback and explanations
- **Flashcards** — flip-card drill with "got it / needs review" tracking
- **Progress tracking** — quiz best scores, attempts, mastered cards and notes-opened saved in `localStorage`
- **Topic breakdown** — 6 chapters with difficulty levels and per-topic progress bars

## Chapters

| # | Chapter | Slug |
|---|---------|------|
| 1 | Data & Sampling | `data-sampling` |
| 2 | Descriptive Statistics | `descriptive-statistics` |
| 3 | Introduction to Probability | `probability` |
| 4 | Probability Distributions | `probability-distributions` |
| 5 | Test of Hypothesis | `hypothesis-testing` |
| 6 | Correlation & Regression | `correlation-regression` |

## Adding content

All study content lives in `content/` as typed TypeScript modules (`content/index.ts` re-exports them). Each chapter exports a `Topic` with `note`, `quiz` and `flashcards`. To add a new topic, create a file, import it in `content/index.ts`, and it appears automatically (routes are generated via `generateStaticParams`).

The original source materials from AJ's course are kept in `AJ attachments/` (git-ignored).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

```bash
npm run build
```

The app is fully static and deploys directly to Vercel.
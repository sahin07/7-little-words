# 7 Little Words

Answers hub for [7LittleWord.com](https://7littleword.com) — daily 7 Little Words answers, clue pages, archive, and solving guides.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run production server |

## Notes

- Keep secrets in `.env.local` (gitignored). Use `.env.example` as the template.
- Puzzle content lives under `data/` (`answers.json`, `clues.json`, guides, etc.).

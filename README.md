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

- Keep secrets in `.env.local` / `.env.production` (gitignored). Use `.env.example` as the template.
- Puzzle content lives under `data/` (`answers.json`, `clues.json`, guides, etc.).

## VPS deploy (Docker)

Designed to run next to other projects: container binds **127.0.0.1:3010** only.

```bash
git clone https://github.com/sahin07/7-little-words.git
cd 7-little-words
cp .env.production.example .env.production
# edit APP_URL if needed
docker compose up -d --build
```

Point your existing nginx/caddy at `127.0.0.1:3010`. See `deploy/nginx-7littleword.conf.example`.

If port `3010` is taken, change the left side in `docker-compose.yml` (e.g. `127.0.0.1:3011:3000`).

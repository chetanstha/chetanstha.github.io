# Chetan Shrestha — Portfolio (v2)

Personal portfolio at **https://cshrestha.com.np**: Next.js 15 (static export), Tailwind CSS, Framer Motion,
and a Gemini-powered AI assistant that runs on a Cloudflare Worker.

> The previous version of the site is kept on the `v1/portfolio` branch.

## Features

- Dark / light theme (follows the system, remembers your choice)
- AI chat assistant that answers from the resume, with optional Google Search grounding and source links
- ⌘K / Ctrl+K command palette
- Experience timeline, filterable and searchable projects, publications with DOI and copy-citation
- Scroll progress, scroll-reveal animations, animated counters, responsive layout, SEO + JSON-LD

## Editing content

All text lives in [`src/app/data/profile.js`](src/app/data/profile.js). The page **and** the AI assistant both
read from it, so update it once and both stay in sync. The resume PDF is `public/Chetan_Shrestha_Resume.pdf`.

## Run locally

```bash
npm install
npm run dev                       # http://localhost:3000
```

To use the real AI locally, run the Worker in a second terminal:

```bash
cd worker
npm install
echo "GEMINI_API_KEY=your-key" > .dev.vars   # gitignored
npm run dev                                   # http://localhost:8787
```

and set `NEXT_PUBLIC_CHAT_API_URL=http://localhost:8787` in `.env.local` (gitignored). Without it the chat
falls back to an offline mode that answers from `profile.js`.

## Deploy

**Site:** pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/nextjs.yml`).

**Chat Worker (Cloudflare):**

```bash
cd worker
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy               # prints https://portfolio-chat.<account>.workers.dev
```

Then in GitHub → Settings → Secrets and variables → Actions → **Variables**, add `CHAT_API_URL` with that
Worker URL and re-run the deploy workflow. Allowed sites, the model and web search are configured in
`worker/wrangler.toml`.

**Web answers:** Google Search grounding must be enabled for your Gemini API key/plan. If it isn't, the
Worker automatically answers from the resume data only.

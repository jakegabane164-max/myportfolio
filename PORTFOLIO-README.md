# Portfolio

Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, Lucide.

## Run locally (Node.js 20.9+)
    npm install motion lucide-react@0.475.0
    copy .env.example .env.local
    npm run dev
Open http://localhost:3000

## Personalise
Edit `data/site.ts`: name, initials, email, links, photo, projects. Empty links stay hidden.
Images go in `public/` (e.g. `image: "/evalidate.png"`).

## Contact form
1. Create a Resend account and API key.
2. Fill in `.env.local`. The `onboarding@resend.dev` sender only delivers to your own Resend account email; verify a domain to send elsewhere.
3. Restart the dev server.

The honeypot blocks only simple bots. Add rate limiting if you get spam.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New > Project, then import the repository.
3. Add the three variables from `.env.example` under Environment Variables (no surrounding quotes).
4. Deploy. Redeploy after changing variables.

## Structure
    app/         layout, page, styles, api/contact
    components/  page sections and shared pieces
    data/        editable content

Tailwind is configured in `app/globals.css`.

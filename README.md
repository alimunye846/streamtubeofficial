# StreamTube Pro

A ready-to-deploy Next.js App Router starter for a video platform.

## What is included

- Home page with hero, search, category filters, video grid, and creator section
- Watch page with video player, description, comments, and recommended videos
- Channel page driven from the current video library
- Upload page that publishes videos into browser storage
- Demo login page backed by browser storage
- Clean CSS with no extra setup beyond Next.js

## How the demo works

This project is deployable right away because it does **not** require a database or auth provider.

- Login state is saved in `localStorage`
- Uploaded videos are saved in `localStorage`
- Comments are saved in `localStorage`

That makes it great for demos, prototypes, and instant Vercel deploys.

## Deploy locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

1. Upload this folder to a Git repository.
2. Import the repo into Vercel.
3. Deploy with the default Next.js settings.

## Notes

- Demo videos and images use public placeholder media.
- Replace them with your own legal content.
- The upload flow stores metadata only. It does not upload files to a server.
- For production, replace the demo store with auth, a database, and object storage.

## Good next additions

- Auth.js or Clerk
- Postgres + Prisma
- S3 or Cloudflare R2 storage
- Signed uploads
- HLS playback via Mux or Cloudflare Stream

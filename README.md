# Adil Bains · Portfolio

My corner of the web for projects, favorite quotes, and my résumé. [adibains.me](https://adibains.me)

## Why a Möbius strip?

Give a strip of paper a half twist and join its ends. You can trace both faces in one continuous path. I like that as a way to think about building. Making things changes how I see them, and what I notice shapes what I make next.

## Run locally

- `npm ci` installs dependencies.
- `npm run dev` starts Next.js locally.
- `npm run build` exports the site to `dist/`.
- `npm run typecheck` checks TypeScript.

Edit [profile.ts](src/lib/profile.ts) to update projects, education, skills, and links.

## Email signups

The signup form posts to the Vercel function in `api/subscribe.ts`, which adds contacts to a Resend segment. Create a segment for portfolio updates in Resend, then set `RESEND_SEGMENT_ID` and a Contacts-capable `RESEND_API_KEY` in the Vercel project's environment variables. Run `vercel dev` to test the static site and signup function together. Use the segment when sending project updates through Resend Broadcasts.

The layout is adapted from Amrit Rai’s portfolio, based on Dillion Verma’s MIT-licensed template. [Source](https://github.com/retrogtx/amritwt) · [License](LICENSE)

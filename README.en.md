# DateFlow

DateFlow is a lightweight, two-person date planning app. Add ideas together, vote independently, reveal the best match, confirm the plan, and share preparation tasks.

## Features

- Guest-first plan creation and six-character invite codes
- Collaborative idea pool
- Blind like / neutral / dislike voting
- Automatic match scoring and Perfect Match badges
- Confirmed itinerary, budget, meeting time and place
- Shared preparation checklist
- Server-side authorization with hashed guest tokens
- Responsive, mobile-first UI

## Stack

Vinext App Router, React 19, TypeScript, Tailwind CSS 4, Drizzle ORM, Cloudflare D1 and Workers.

## Development

```bash
npm install
npm run dev
```

Validation:

```bash
npm run lint
npm test
npm run build
```

Database definitions live in `db/schema.ts`; generated migrations live in `drizzle/`.

## Security

Guest tokens are stored only as SHA-256 hashes. Raw tokens live in HttpOnly, Secure, SameSite cookies. Every plan read and mutation checks membership on the server. Invite codes locate plans but do not grant data access by themselves.

See [README.md](README.md) for the complete roadmap and [CONTRIBUTING.md](CONTRIBUTING.md) before contributing.

## License

MIT

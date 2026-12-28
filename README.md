# Dossier

**English** · [Español](docs/i18n/README.es.md) · [Français](docs/i18n/README.fr.md) · [简体中文](docs/i18n/README.zh-CN.md) · [اردو](docs/i18n/README.ur.md)

A Kanban tracker for job applications. Drag each one from wishlist to offer, watch the deadlines and see where things stand. [Try it live](https://dosssier.vercel.app/).

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-PolyForm_Noncommercial-c9a26b.svg)](LICENSE)

## Design

A paper dossier desk. Warm cream background, manila folder columns with real tabs, applications as ruled index cards, priorities as tilted rubber stamps, Courier Prime typewriter labels, and an offer celebration styled as a priority telegram.

## Features

- Five folders: Wishlist, Applied, Interview, Offer and Rejected, with drag and drop between them
- A button that moves a card to the next stage
- Company, role, location, salary, deadline, priority, notes and applied date on each card
- High, medium and low priority stamps
- Overdue deadlines turn red
- Search and filter by company, role or priority
- A statistics view with counts per stage
- Confetti when an application reaches Offer
- One click sample data for a demo
- GitHub sign in, so your board stays private

## Built with

Next.js 14 (App Router), TypeScript, Tailwind CSS 3, NextAuth.js 4, PostgreSQL on Supabase, Prisma 5, dnd-kit, Recharts, date-fns and Lucide icons.

## Run it yourself

You need Node.js 18 or newer, a PostgreSQL database (the [Supabase](https://supabase.com/) free tier works) and a [GitHub OAuth app](https://github.com/settings/developers).

```bash
git clone https://github.com/Abudora-0/Dossier.git
cd Dossier
npm install
```

Create `.env.local`:

```env
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your_random_secret
NEXTAUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

```bash
npx prisma migrate dev
npm run dev
```

Open http://localhost:3000.

## Project layout

```
app/
  api/auth/       GitHub OAuth
  api/jobs/       create, read, update, delete
  api/seed/       sample data
  dashboard/      the board
components/       board, columns, cards, stats, confetti
lib/              auth and Prisma client
prisma/           schema
```

## License

[PolyForm Noncommercial 1.0.0](LICENSE). You may read, run, study and change this code for noncommercial purposes. Selling it, or using it in anything that makes money, needs written permission from abudora.dev@gmail.com.

See also the [notices](NOTICE.md), [security policy](SECURITY.md), [contributing guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md).

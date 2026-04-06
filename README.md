# Print Store

A print-on-demand and inventory management web store.

## Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Frontend | [Next.js 15](https://nextjs.org/) + React 19 | App Router, SSR/SSG, great DX |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first, rapid iteration |
| Language | TypeScript | Type safety, better tooling |
| Hosting | [Vercel](https://vercel.com/) | Zero-config Next.js deployment, preview URLs per PR |
| CI/CD | GitHub Actions | Runs on push: type-check, lint, build |
| Package Manager | npm | Default; lockfile committed |

## Architecture Decisions

- **App Router (Next.js 15)**: Enables React Server Components for fast initial loads and easy API routes in `app/api/`.
- **Vercel**: Auto-deploys `main` to production; every PR gets a unique preview URL. Free tier covers early-stage traffic.
- **Tailwind over CSS Modules**: Faster to iterate on design system. No custom CSS until needed.
- **No separate backend initially**: Next.js API routes handle server-side logic. Will extract to a standalone service if/when load demands it.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript check (no emit) |

## Deployment

Deployments are managed via Vercel:

- **Production**: pushes to `main` auto-deploy to the production URL.
- **Preview**: every pull request gets a unique preview URL from Vercel.

To deploy manually:
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root and follow prompts.

## CI/CD

GitHub Actions runs on every push to `main`/`develop` and every PR to `main`:

1. Install dependencies (`npm ci`)
2. Type-check (`tsc --noEmit`)
3. Lint (`next lint`)
4. Build (`next build`)

See [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Project Structure

```
.
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (header, footer)
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles + Tailwind directives
│   └── products/
│       └── page.tsx        # Products catalog page (stub)
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions CI
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

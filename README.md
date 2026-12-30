# Polycop

La photocopieuse des étudiants : cours, TD, TP, interros et examens de 3e année ingénieur génie logiciel, avec corrigés et fiches de révision.

This project uses a pnpm + Turbo monorepo.

## Project Structure

- `/packages/db` -> Database package (Prisma + PostgreSQL)
- `/packages/db/prisma/schema.prisma` -> Prisma schema source
- `/packages/db/prisma/migrations` -> Migration history (do not edit manually)
- `/apps/web/app` -> Next.js pages and routes
- `/apps/web/app/api` -> API route handlers
- `/apps/web/components` -> UI components
- `/apps/web/lib` -> Helper logic and utility files
- `/apps/web/public/docs` -> The library: `<s1|s2>/<year>/<module>/<type>/<Title>.pdf`
- `/apps/web/lib/modules.ts` -> List of modules (name, icon, paper colour)
- `/packages/atelier/src` -> Markdown sources of the PDFs made by Polycop

## Add A Document

1. Drop the PDF in `apps/web/public/docs/<s1|s2>/<2025|2026>/<module>/<type>/`.
   Types: `cours`, `td`, `tp`, `interro`, `examen`, `autres`. The file name is the title shown on the site.
2. Name a correction `<Title> - corrigé.pdf` to link it to `<Title>.pdf`.
3. Run `pnpm dev` or `pnpm build`: the index and the previews are updated automatically.

The `pdf` type is reserved for the PDFs made by Polycop, so originals and generated files never mix.

## Write A Generated PDF

1. Create `packages/atelier/src/<s1|s2>/<year>/<module>/<Title>.md` (Markdown, `$LaTeX$`, ```` ```dot ```` diagrams).
   A title that starts with `Fiche` is printed in A5 and pinned at the top of its module.
2. Build it (Chrome is required):

```bash
pnpm pdf            # every changed source
pnpm pdf securite   # only the paths that contain "securite"
```

## Stack

- Next.js 16
- TypeScript on Node.js (backend)
- React + Tailwind CSS (UI)
- PostgreSQL + Prisma (database)

## Setup (Run From Repo Root)

1. Install dependencies:

```bash
pnpm install
```

2. Generate Prisma client:

```bash
pnpm --filter @repo/db db:generate
```

3. Run database migrations (development):

```bash
pnpm --filter @repo/db db:migrate
```

Note: steps 2 and 3 are only needed to work on `packages/db`. The website does not use the database and needs no environment variable.

## Essential Commands (From Root)

```bash
pnpm build
```
Builds all packages/apps for production via Turbo.

```bash
pnpm start
```
Starts the web app in production mode (same behavior as real production runtime, after build).

```bash
pnpm lint
```
Runs ESLint checks to catch code quality issues, possible bugs, and style violations.

```bash
pnpm dev
```
Starts development pipelines via Turbo. Web app runs on `http://localhost:3000`.

```bash
pnpm audit
```
Checks dependency vulnerabilities.

```bash
pnpm --filter @repo/db db:studio
```
Opens Prisma Studio to inspect and manage database records.

Optional security scripts already available:

```bash
pnpm security:all
pnpm security:prod
```

## Git Push Workflow

### If You Are The Main Developer

```bash
git add .
git commit -m "your clear commit message"
git push origin main
```

### If You Are Not The Main Developer

Avoid pushing directly to `main`.

```bash
git branch
git checkout -b feature/short-description
git add .
git commit -m "feat: short description"
git push -u origin feature/short-description
```

Then open a Pull Request into `main` and wait for approval.

## Safety Rules

- Do not change `.env` files unless explicitly instructed.
- Never commit or push `.env` files.
- Do not edit `.gitignore` unless explicitly approved.
- Do not modify unrelated files.
- Do not modify sensitive parts as schema or migrate online directly


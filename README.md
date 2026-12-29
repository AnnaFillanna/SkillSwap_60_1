# SkillSwap

A collaborative skill-sharing platform where people can offer what they know and discover what they want to learn.

The interface, calendar, validation messages and bundled demo content are in English.

## Quick start

Use Node.js 20 or newer. From the repository directory:

```bash
npm ci
npm run dev
```

Open the Local URL printed by Vite, usually http://localhost:5173/. Keep the terminal running while you use the app.

For a fixed local address:

```bash
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Then open http://127.0.0.1:5173/.

See [Local development](LOCAL_DEVELOPMENT.md) for troubleshooting and build instructions.

## Demo account

- Email: `maria@example.com`
- Password: `maria2026`

You can also create a local account using the three-step registration form.

This is a frontend demo. Profiles, skills, favorites and exchange requests are stored in the browser. The demo credentials are public; Google and Apple sign-in are not connected. Existing user-entered content keeps its original language.

## Features

- Browse skill offers and member profiles.
- Search and filter by skills, city and gender.
- Register, log in and edit a local profile.
- Save members to favorites.
- Send and view locally stored exchange requests.

## State management

The project uses **Redux Toolkit**. The store is configured in `src/store/index.ts`.

Use the typed `useAppDispatch` and `useAppSelector` hooks from `src/store/hooks.ts` instead of the untyped React Redux hooks.

## Project structure

```text
src/
├── api/                  # JSON fixture loading and local persistence
├── app/
│   ├── providers/        # StoreProvider and RouterProvider
│   └── styles/           # Global styles and CSS variables
├── entities/             # User, skill, request and notification models
├── features/             # Authentication, filtering and skill form logic
├── pages/                # Application pages
├── shared/
│   ├── hooks/            # Shared React hooks
│   ├── lib/              # Constants and helpers
│   ├── types/            # Shared TypeScript types
│   └── ui/               # Reusable UI components
├── store/                # Redux store and typed hooks
└── wigets/               # Composite UI blocks (existing directory name)

public/
├── db/
│   ├── skills.json       # Demo skill offers
│   └── users.json        # Demo members
├── fonts/
└── images/
```

## Demo data

`public/db/skills.json` and `public/db/users.json` contain English demo data. Object types are defined in `src/shared/types/index.ts`.

Local profile changes override the corresponding demo member by ID. Browser data is separate for `localhost` and `127.0.0.1`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint and Stylelint |
| `npm run lint:fix` | Automatically fix supported lint issues |
| `npm run format` | Format files with Prettier |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run coverage reporting (configured target: 70%) |

## Routing

Routes are defined in `src/shared/lib/constants.ts` under `ROUTES`. Pages are loaded lazily by `src/app/providers/RouterProvider.tsx`.

`src/wigets/ProtectedRoute/ProtectedRoute.tsx` handles protected pages and registration-step prerequisites. Protected pages wait for session restoration before deciding whether to redirect to login.

## Environment variables

For optional local Vite settings, create `.env.local`, which is excluded from Git:

```dotenv
VITE_APP_TITLE=SkillSwap
```

Vite exposes these values through `import.meta.env`, for example `import.meta.env.VITE_APP_TITLE`. The current page title is defined in `index.html`.

## Team workflow

`develop` is the repository's default development branch. Submit team changes through a pull request into `develop`; reserve `main` for stable releases.

Start a task:

```bash
git checkout develop
git pull
git checkout -b feature/task-name
```

Publish your branch:

```bash
git push -u origin feature/task-name
```

Then open a pull request into `develop` for code review.

Use branch prefixes such as `feature/`, `fix/`, `refactor/`, `docs/` or `chore/`, and follow Conventional Commits:

```text
feat: add category filters
fix: correct mobile card layout
refactor: extract favorites logic into a hook
```

The team's guideline is approximately 200 changed lines per PR. Merges are handled by the team lead or their deputy. Do not force-push or run `merge --no-ff` into `develop`.

## Validation and CI

Before submitting changes, run:

```bash
npm run test
npm run lint
npm run build
```

The GitHub Actions CI workflow includes linting, type checking, tests and a production build. Do not merge a PR with failing checks.

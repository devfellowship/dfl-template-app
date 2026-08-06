# DFL App

This repo was scaffolded from [dfl-template-app](https://github.com/devfellowship/dfl-template-app).

## Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** — `@tailwindcss/vite` plugin, CSS-native config (no `tailwind.config.js`)
- **`@devfellowship/components`** — DFL Design System (components, hooks, providers)
- **Supabase** — email + password auth via `AuthProvider` / `LoginPage` from the DS
- **React Router v7**
- **Vitest** + Testing Library (jsdom)

## Dev

```bash
cp .env.example .env.local   # fill in Supabase keys
npm install
npm run dev
```

## Verify (lint + typecheck + test + build)

```bash
npm run verify
```

## App shell

`src/components/AppLayout.tsx` wires the DS shell: `AppSidebar` (collapsible
nav) + `AppNavbar` (breadcrumbs, theme toggle, user menu with avatar). The
`SidebarTrigger` is passed via the navbar's `leftSlot` — that is required, not
cosmetic; the DS expects the toggle inside the single 56px topbar.

`userInfo` is derived from `useAuth()`, so the avatar and name come from the
signed-in Supabase profile with no extra wiring.

## CI runner

`.github/workflows/ci.yml` picks its runner from repository visibility:
private `devfellowship/*` repos get `[self-hosted, dfl-runner]` (the hard rule),
public ones get `ubuntu-latest` (the self-hosted group has
`allows_public_repositories=false`). **A repo generated from this template is
private, so it lands on `dfl-runner` automatically — do not hard-code
`ubuntu-latest`.**

## Governance

- CI: `.github/workflows/ci.yml`
- Dependency updates: Renovate (shared `dfl-hq` config)
- ESLint: `eslint.config.js`
- Contract: `repo-contract.yaml`

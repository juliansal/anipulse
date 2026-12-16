# AniPulse

## Project Description

**AniPulse** is a web application designed for anime enthusiasts to discover, track, and discuss anime shows and movies. Users can maintain personalized watch lists categorized by viewing status (Watching, Completed, Paused, Pass, Planning) and engage with the community through dedicated discussion rooms for each anime title.

## Key Goals & Scope

1. **Catalog Management:** Ingest and normalize anime data (bulk upload MVP, expanding to API integration like Jikan).
2. **User Authentication & Dashboard:** Personal accounts to manage profile settings and view viewing stats.
3. **Watch Lists:** Comprehensive tracking board broken down by custom viewing statuses.
4. **Community Discussion Rooms:** Dedicated thread-based social spaces for every catalog entry.

## Tech Stack

- **Monorepo:** pnpm workspaces
- **Frontend (`apps/web/`):** TBD
- **Backend (`apps/api/`):** Fastify with TypeScript (ESM)
- **Database:** TBD
- **Testing:** TBD

## Layout

```
anipulse/
├── package.json
├── pnpm-workspace.yaml       # packages: [apps/*]
└── apps/
    ├── web/                  # frontend (@anipulse/web)
    └── api/                  # Fastify backend (@anipulse/api)
        └── src/
            ├── app.ts
            ├── plugins/      # global infra
            ├── routes/       # thin HTTP controllers
            └── modules/      # domain slices: services, schemas, repos
        └── test/             # all tests, mirroring src/
```

## Getting Started

Requires Node.js 20+ and pnpm (enable with `corepack enable`).

```sh
pnpm install
pnpm dev                          # runs every package's dev script
pnpm --filter @anipulse/api dev   # API only
```

The project is in early setup. Scripts and packages are added as each part is scaffolded.

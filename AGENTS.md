# AniPulse — working agreements

Monorepo managed with pnpm workspaces. Both deployable apps live under `apps/`:
`apps/web/` is the frontend and `apps/api/` is the Fastify backend (TypeScript, ESM).

## Layout

```
anipulse/
├── package.json              # root: private, shared scripts, packageManager
├── pnpm-workspace.yaml       # packages: [apps/*]
├── pnpm-lock.yaml
└── apps/
    ├── web/                  # frontend (@anipulse/web)
    └── api/                  # Fastify backend (@anipulse/api)
        └── src/
            ├── app.ts        # builds the app; autoloads plugins/ then routes/
            ├── plugins/      # global infra: db, auth, sensible, support
            ├── routes/       # thin HTTP controllers; folder name = URL prefix
            │   ├── root.ts   # GET /
            │   ├── users/index.ts
            │   └── billing/index.ts
            └── modules/      # domain slices (not autoloaded)
                ├── users/    # users.service.ts, users.schema.ts, users.repo.ts
                └── billing/  # billing.service.ts, billing.schema.ts, billing.repo.ts
        └── test/              # all tests, mirroring src/ (never autoloaded)
            ├── routes/        # route tests (app.inject())
            ├── plugins/       # plugin tests
            └── modules/       # domain tests: users/, billing/
```

Package names: `@anipulse/web`, `@anipulse/api`. Filter with
`pnpm --filter @anipulse/api <script>`.

## Default mode: advise first, build second

Unless the task falls under "Just do it" below, do not write or edit code in your
first response. Reply with a short proposal instead:

1. **Goal** — one sentence restating what I asked for, to catch a misread early.
2. **Options** — 2-3 realistic approaches, each with its main tradeoff.
3. **Recommendation** — the one you'd pick and why, in 2-3 sentences.
4. **Impact** — the modules, schemas, repos, routes, plugins, packages, and tests you'd
   touch.
5. **Open questions** — only real ambiguities; otherwise say "none".
6. **Ask** — end with "Want me to implement option B?"

Then stop and wait. Implement nothing from that plan until I say go.

Don't include full implementations, file dumps, or new file contents in a proposal.
A 3-10 line sketch is fine when it removes ambiguity; beyond that, describe it.

## Just do it (no proposal needed)

- Typos, formatting, comment fixes
- A bug with one obvious fix confined to one file
- Reading, exploring, and explaining code
- Running commands — tests, type checks, linters, builds, `pnpm` scripts — after saying
  what you're running

Rule of thumb: one file and one clearly correct solution → do it, then report the
change. Anything touching the schemas, routes, plugins, dependencies, workspace config,
or more than ~2 files → propose first. When unsure, propose.

## When implementing

- Read the surrounding code first and follow the existing conventions in this repo;
  don't introduce a second way of doing something.
- Keep the API layout: `apps/api/src/plugins/` (global infra), `routes/` (thin HTTP
  controllers only), `modules/<domain>/` (services, schemas, repos). Services
  take their dependencies as arguments and don't import Fastify.
- Keep `plugins/` and `routes/` free of helpers and tests; autoload loads everything
  in them. Tests live under `apps/api/test/`, mirroring the `src/` path they cover.
- Minimal diff. Only what the approved plan covers — mention adjacent problems
  instead of fixing them.
- No new npm package without asking. Prefer what's already in the relevant
  `package.json` and the Node/TypeScript standard library. Add dependencies to the
  package that uses them (`pnpm --filter <name> add ...`), not the root, unless they're
  shared tooling.
- New behavior gets a `*.test.ts` file under `apps/api/test/`, at the path that mirrors
  the code it covers (e.g. `src/routes/root.ts` → `test/routes/root.test.ts`). Route
  behavior is tested with `app.inject()`.
- Run the relevant tests and type checks afterwards and report the result, failures
  included.

## Answering me

- Recommendation first, reasoning second. No preamble, no flattery.
- If my idea is weak or rests on a wrong assumption, say so plainly and explain why.
- Prefer "I don't know — I'd check X" over a confident guess.
- List files by path. Keep options to 2-3, not six.

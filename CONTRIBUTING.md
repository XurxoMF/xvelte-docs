# Contributing to Xvelte Docs

## Local setup

Install Bun and Node.js. From the repository root, install the locked dependencies and start the SvelteKit dev server.

```sh
bun install --frozen-lockfile
bun run dev
```

Site pages and the shared layout live in `src/routes`. Use the public components from `@xurxomf/xvelte` for the site UI. Document native Tauri behavior with examples and use the linked Tauri repositories to validate those examples. See the [README](README.md) for the repository links.

## Checks

```sh
bun run check
bun run build
```

## Production validation

```sh
bun run start
```

After building, open `http://localhost:3000` to check the site served by the production Node adapter.

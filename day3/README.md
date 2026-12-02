# Vite Configuration Environments

A Git-ready Vite + React + TypeScript starter project demonstrating:

- Development, staging, and production environment files
- `loadEnv()` for configuration-time environment variables
- `@/` absolute imports in Vite and TypeScript
- Development API proxy configuration
- Production build optimization and source-map settings
- Static assets and additional `.glb` / `.gltf` asset types
- Lazy-loaded page example

## Requirements

Install a current Node.js LTS release and npm.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Available commands

```bash
npm run dev             # Start development server
npm run build           # Create production build in dist/
npm run build:staging   # Create staging build
npm run preview         # Preview the production build
npm run typecheck       # Run TypeScript type checking
```

## Environment files

- `.env.development` is loaded by `npm run dev`.
- `.env.production` is loaded by `npm run build`.
- `.env.staging` is loaded by `npm run build:staging`.

Only variables prefixed with `VITE_` are exposed to browser code through
`import.meta.env`. Never put passwords, private API keys, or other secrets in
`VITE_` variables. The `API_PROXY_TARGET` variable is intentionally not
prefixed because it is read by the Vite development-server configuration,
not by browser code.

The sample environment files contain placeholders and can be committed. Put
machine-specific or sensitive overrides in `.env.local` or `.env.[mode].local`;
these files are ignored by Git.

## Absolute imports

The `@` alias points to `src/`. For example:

```ts
import Dashboard from '@/pages/Dashboard';
```

The alias is configured in both `vite.config.ts` and `tsconfig.json`.

## Assets

Import assets from `src/` so Vite can process and fingerprint them:

```ts
import logoUrl from '@/assets/images/logo.png';
```

Files inside `public/` are served from the site root and copied as-is to the
build output. `.glb` and `.gltf` files are included as importable assets by the
`assetsInclude` setting.

## Build output

Run `npm run build`. The optimized application is written to `dist/`.

If deploying under a repository or subdirectory URL, set `VITE_BASE_PATH` in
the matching environment file to that path, including the leading and trailing
slashes (for example `/my-repository/`).

## Publish to GitHub

Create an empty repository on GitHub, then run these commands from this folder.
Replace the URL with your own repository URL:

```bash
git init
git add .
git commit -m "Add Vite environment configuration"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Do not run `git remote add origin` a second time if the remote already exists.

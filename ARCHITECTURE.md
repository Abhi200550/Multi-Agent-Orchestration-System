# Multi-Agent-Orchestration-System

## How it works

The dashboard triggers a local orchestration simulation. The service updates the store and the components render progress. No live agent credentials are needed.

Start with [src/services/orchestration.ts](src/services/orchestration.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Run the simulation and check progress, completion and reset.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.

# ONI Calc

A small Oxygen Not Included planner built with Vue 3, TypeScript, and Vite.

## What is included

- `src/domain` — pure simulation logic for oxygen demand and supply
- `src/data` — static game reference values for Duplicants and Alveo Vera
- `src/composables` — reactive bridge between domain logic and the UI
- `src/views` — first slice: Oxygen Planner

## Run locally

You need Node.js and a package manager (npm, pnpm, or yarn).

```bash
cd oni-calc
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

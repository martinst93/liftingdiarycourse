# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start dev server at http://localhost:3000
- `npm run build` — Production build
- `npm start` — Start production server
- `npm run lint` — Run ESLint (flat config, ESLint 9)

No test framework is configured yet.

## Architecture

Next.js 16 app using the **App Router** (`src/app/`), React 19, TypeScript 5, and Tailwind CSS 4.

- **Path alias**: `@/*` maps to `./src/*`
- **Styling**: Tailwind CSS 4 via `@tailwindcss/postcss`; global styles in `src/app/globals.css` with CSS custom properties for theming (light/dark via `prefers-color-scheme`)
- **Fonts**: Geist and Geist Mono loaded via `next/font/google` in the root layout
- **TypeScript**: Strict mode enabled, target ES2017, bundler module resolution

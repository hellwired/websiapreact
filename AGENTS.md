# AGENTS.md

## Project Overview
React + TypeScript + Vite SPA with Tailwind CSS v4. Landing page with lazy-loaded sections.

## Developer Commands
```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Build for production (outputs to dist/)
npm run lint     # Run ESLint
npm run preview # Preview production build locally
```

## Critical Configuration

### Base Path
`vite.config.ts:7` sets `base: '/React/websiapreact/'` - all routes assume this subdirectory.

### TypeScript
- Strict mode enabled with `verbatimModuleSyntax: true` - use `import type` explicitly
- `noUnusedLocals` and `noUnusedParameters` are enforced
- Two tsconfigs: `tsconfig.app.json` (src/) and `tsconfig.node.json` (vite config)

### Tailwind CSS v4
No `tailwind.config.js` - theme config is in `src/index.css` using `@theme` directive. Custom colors defined: brand-blue, brand-primary, brand-secondary, brand-accent, brand-purple.

### ESLint
Config in `eslint.config.js`. Extends: recommended, typescript-eslint/recommended, react-hooks, react-refresh.

## Architecture
- Entry: `src/main.tsx` -> `src/App.tsx` -> `src/components/layout/Layout`
- Sections are lazy-loaded in App.tsx: About, Services, News, Contact
- Component structure: `src/components/{layout,sections,ui}/`

## Deployment
`deploy.sh` builds and copies `dist/` to `/var/www/html/React/websiapreact/` on Apache server.

## No Tests
Project has no test suite. Do not add test infrastructure unless explicitly requested.

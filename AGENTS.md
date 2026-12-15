# Repository instructions

## Commands

- `npm ci`: install the locked dependencies.
- `npm run dev`: start the Vite development server.
- `npm run lint`: lint JavaScript, TypeScript, and Vue files with ESLint; Vue recommended and TypeScript strict type-aware rules are enabled, and warnings fail.
- `npm test`: run the Node test suite; run one test with `node --test tests/data.test.js`.
- `npm run typecheck`: check TypeScript and Vue SFCs with `vue-tsc`.
- `npm run build`: create the production site in `dist/`.
- `npm run preview`: serve the production build locally.

## Architecture and conventions

- This is a static, single-page Vue 3 site built with Vite. `src/main.ts` mounts `src/App.vue` and imports the global stylesheet, `src/style.css`.
- `src/data.ts` owns the portfolio's structured content. The page renders its arrays in `App.vue` with Vue `v-for` bindings; update the data rather than duplicating content in the template.
- Keep presentation in the global stylesheet. It uses CSS custom properties for colors and typography, a `prefers-color-scheme: dark` palette, and a 48rem desktop breakpoint.
- The email address is assembled in the click handler in `App.vue`; preserve that behavior when changing the contact button.
- Vite serves this repository at `/` (see `vite.config.ts`). GitHub Actions builds and deploys `dist/` from `main` using Node 24; keep the root-path setup and deployment output in sync.
- For dependency updates, follow the `ncu` steps in `README.md`; run type checking and the production build after updating.

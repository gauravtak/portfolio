# Gaurav Tak — Portfolio

An interactive 3D portfolio built with React, TypeScript, Three.js and Tailwind CSS.

## Run it

```bash
nvm use
npm install
npm run dev
```

## Commands

| Command            | What it does                               |
| ------------------ | ------------------------------------------ |
| `npm run dev`      | Start the local development server         |
| `npm run build`    | Type-check and build into `dist/`          |
| `npm run preview`  | Serve the built site                       |
| `npm run lint`     | Check code style                           |
| `npm test`         | Run the unit tests                         |
| `npm run test:e2e` | Run the browser tests (needs Google Chrome) |

## Where things live

| Folder           | Contents                                      |
| ---------------- | --------------------------------------------- |
| `src/content/`   | Projects, experience and skills. Edit these to update the site |
| `src/config/`    | Social and resume links                       |
| `src/scene/`     | The 3D background and its particle shapes     |
| `src/puzzle/`    | The 3D sliding puzzle                         |
| `src/motion/`    | The pause-animations setting                  |
| `src/pages/`     | Home, Projects and About                      |
| `src/components/`| Page sections and shared UI                   |
| `e2e/`           | Browser tests                                 |

More detail: [docs/features/3d-experience.md](docs/features/3d-experience.md).

## Deploying

The site is hosted on Vercel. `vercel.json` sends every address to the app, so `/projects` and `/about` open directly.

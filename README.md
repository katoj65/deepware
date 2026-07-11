# Deepware Technologies

Deepware is a sovereign, enterprise-grade agentic AI infrastructure platform built for the UAE's national AI agenda. This repository is the Deepware web app: a marketing site, demo-request pipeline, and authenticated workspace, all in one Laravel + Inertia application.

## What's in this app

- **Marketing site** (`/`) — a dark, animated landing page covering the platform vision, agent architecture, industry verticals, the agent marketplace, and the founder.
- **Schedule a Demo** (`/schedule-demo`) — a lead-capture form that stores requests in the database via `DemoRequestController`.
- **Auth** — registration, login, password reset, and two-factor authentication powered by Laravel Jetstream + Fortify.
- **Dashboard** (`/dashboard`) — the authenticated workspace a user lands on after logging in: workspace stats, agent status, quick actions, and recent activity.

## Tech stack

- [Laravel 13](https://laravel.com/docs) with [Jetstream](https://jetstream.laravel.com/) (Sanctum-based auth, teams, 2FA)
- [Inertia.js](https://inertiajs.com/) + [Vue 3](https://vuejs.org/) (TypeScript in `<script setup>`) for the frontend, no separate API layer
- [Tailwind CSS](https://tailwindcss.com/) for styling, with a custom dark "aurora / glass" design system in `resources/css/app.css`
- [GSAP](https://gsap.com/) for scroll-reveal, tilt, and magnetic-button interactions (see `resources/js/composables/directives.ts`)
- [Vite](https://vitejs.dev/) for asset bundling

## Project structure

```
app/Http/Controllers/DemoRequestController.php   Handles the Schedule a Demo form
app/Models/DemoRequest.php                        Stores submitted demo requests
resources/js/Pages/                               Inertia pages (Welcome, ScheduleDemo, Dashboard, Auth/*)
resources/js/Components/Landing/                  Marketing page sections (Hero, Vision, Industries, Marketplace, ...)
resources/js/Layouts/AppLayout.vue                Authenticated app shell (nav, dropdowns, page container)
resources/css/app.css                             Shared design tokens (glass surfaces, aurora blobs, gradients)
```

## Getting started

```bash
composer install
npm install

cp .env.example .env
php artisan key:generate

php artisan migrate

npm run build       # one-off asset build
npm run dev         # Vite dev server with HMR
npm run watch        # rebuilds public/build on every save (use this if you're not running npm run dev)
```

The app expects a database connection configured in `.env` (SQLite works out of the box for local development).

## Notes for contributors

- This project serves compiled assets from `public/build/` rather than always running the Vite dev server, so if you're not running `npm run dev`, use `npm run watch` to keep assets current while you work.
- Landing page copy and data (industries, workflows, marketplace agents) are currently hardcoded in their respective Vue components under `resources/js/Components/Landing/` — there's no CMS or backend-driven content yet.

## License

Proprietary. All rights reserved by Deepware Technologies.

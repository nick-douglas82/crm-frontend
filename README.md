# CRM Frontend

React and Vite frontend for the CRM.

This repository contains the frontend application only. It is kept separate from `crm-api`. The local development workspace runs the frontend, API and PostgreSQL through Docker Compose defined in this repository. Clone `crm-api` alongside this repository; see [WORKSPACE.md](./WORKSPACE.md) for setup instructions.

The initial setup deliberately contains no screens, components, styling or CRM functionality.

## Development

- Vite development server (Docker): `http://localhost:5174`
- API requests: use the `/api` path
- Vite proxies `/api` requests to the API service

## Commands

```bash
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
```

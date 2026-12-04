# CRM Frontend

React and Vite frontend for the CRM.

This repository contains the frontend application only. It is kept separate from `crm-api`. The local development workspace runs both applications and PostgreSQL through Docker Compose from a parent directory.

The initial setup deliberately contains no screens, components, styling or CRM functionality.

## Development

The frontend is intended to run in the workspace Docker Compose setup.

- Vite development server: `http://localhost:5173`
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

# Local CRM workspace

This repository is the local development workspace for the CRM. It runs the React/Vite frontend, Hono API and PostgreSQL together using Docker Compose.

## Repository layout

Clone the two application repositories as siblings:

```text
crm/
├── crm-frontend/
│   ├── docker-compose.yml
│   └── ...
└── crm-api/
    └── ...
```

The Compose file lives in the frontend repository and uses the sibling `crm-api` directory as its API build context.

## First-time setup

From the directory that will contain both repositories:

```bash
git clone https://github.com/nick-douglas82/crm-frontend.git
git clone https://github.com/nick-douglas82/crm-api.git
cd crm-api
git switch chore/docker-postgres-local
cd ../crm-frontend
cp .env.example .env
```

Add the GitHub OAuth application credentials to `.env`. Set its callback URL to:

```text
http://localhost:3000/api/auth/callback/github
```

Generate a local Better Auth secret (for example with `openssl rand -base64 32`) and put it in `BETTER_AUTH_SECRET`. Set `ALLOWED_GITHUB_ACCOUNT` to the GitHub username allowed to sign in.

## Start the workspace

Run from the `crm-frontend` directory:

```bash
docker compose up --build
```

Services:

- Frontend: http://localhost:5173
- API: http://localhost:3000
- PostgreSQL: localhost:5432

The API waits for PostgreSQL to become healthy, pushes the Drizzle schema to the local development database, then starts the Hono development server. Source directories are bind-mounted for live development. Dependencies and database data are kept in named Docker volumes.

Stop the services with `docker compose down`. To also remove the local database and dependency volumes, use `docker compose down --volumes`.

## Requirements

- Docker Engine with the Compose plugin (Rancher Desktop is fine).
- Git.
- A GitHub OAuth application for local sign-in.

The API repository's `chore/docker-postgres-local` branch is required until its Node.js/PostgreSQL pull request is merged.

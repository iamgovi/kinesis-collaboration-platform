# Kinesis Collaboration Platform

Kinesis is an academic full-stack prototype for structured project discovery and mentorship inside an institution. It replaces informal mentorship requests with a trackable workflow connecting a student-owned project to a verified mentor.

## What is implemented

### Backend

- Institutional-email registration and role assignment for students and mentors
- Verification-token flow, bcrypt password hashing, and JWT bearer authentication
- User profiles and skill management
- Project creation and discovery
- Mentor directory and availability management
- Project-to-mentor requests with pending, accepted, and declined states
- Role- and ownership-protected mentor actions
- 17 domain REST endpoints plus a health endpoint

The backend is implemented with Python, FastAPI, SQLAlchemy, Pydantic, and PostgreSQL.

### Frontend prototype

The Next.js, React, and TypeScript frontend contains responsive screens for registration, login, profiles, project discovery and creation, mentor discovery, and the mentor dashboard. The supplied version is a UI prototype and still uses mock/static data in several screens; complete API integration is future work.

## Repository structure

```text
backend/   FastAPI application, database models, schemas, security, and routers
frontend/  Next.js/React user-interface prototype
```

## Run the backend locally

1. Copy `.env.example` to `.env` and replace the development values.
2. Start PostgreSQL:

   ```bash
   docker compose --env-file .env up -d postgres
   ```

3. Create and activate a Python virtual environment, then install dependencies:

   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

4. Open the generated API documentation at `http://127.0.0.1:8000/docs`.

## Run the frontend prototype

```bash
cd frontend
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

## Validation evidence

The academic prototype was manually exercised with Postman across registration, verification, login, protected profile access, skills, projects, mentor discovery, mentorship requests, acceptance/decline, and role-based authorization. Automated tests and production-scale performance results are not yet included.

## Current limitations

- Several frontend screens use mock/static data and are not yet connected to the API.
- Verification tokens are logged during local development instead of being delivered through an email provider.
- No production deployment or production user study is claimed.
- Secrets must be supplied through environment variables; never commit a populated `.env` file.

## Author

Govardhan Tandle — individual academic project and invention disclosure.

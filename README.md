# Academic CRM — Updated (NestJS + Prisma, Next.js + Tailwind)

This repository is an expanded scaffold that includes:
- Backend: NestJS-style project using TypeScript + Prisma + PostgreSQL (dockerized)
  - JWT auth (Passport)
  - Prisma models for User, Course, Enrollment, Assignment
  - AI mock endpoints (/ai/recommend, /ai/syllabus)
  - Plagiarism checker mock endpoint (/plagiarism/check)
  - Transcript generator endpoint (/transcript/:studentId) producing PDF
  - WebSockets via Socket.IO for real-time notifications
- Frontend: Next.js + Tailwind CSS with improved auth flow and role-specific dashboards

This scaffold is intended to be a starting point and **production hardening is required**.

## Quickstart with Docker
1. Copy `.env.example` to `.env` and edit values.
2. Run:
```bash
docker-compose up --build
```
3. Services:
- frontend: http://localhost:3000
- backend: http://localhost:4000
- postgres: 5432

## Notes
- After containers are up, run Prisma migrations locally or from the backend container.
- The AI endpoints are mocked; to enable real OpenAI integration provide `OPENAI_API_KEY` in `.env`.

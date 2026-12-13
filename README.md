# Tahsin App: Layered Monolith (Express + Prisma)

A RESTful backend for **Tahsin App**, a management system for Qur'an reading (tahsin) classes: users and roles, classes and batches, schedules, enrollments, attendance, tasks, scores, and billing. This version is built as a conventional **layered monolith** with Express, TypeScript, and Prisma on PostgreSQL.

> **Thesis context.** This repository is one of two implementations of the same application compared in my bachelor thesis. It serves as the **baseline monolith**. The other implementation is a modular monolith built with NestJS and Hexagonal Architecture: [Arroziqi/modulith-paper-v.1.0](https://github.com/Arroziqi/modulith-paper-v.1.0). Both use (almost) the same Prisma data model so they can be compared on code quality and performance.

## Tech Stack

| Area | Technology |
| --- | --- |
| Runtime / language | Node.js, TypeScript (run via `ts-node` + `nodemon`) |
| Web framework | Express 5 |
| ORM / database | Prisma 6, PostgreSQL |
| Validation | Zod |
| Password hashing | argon2 |
| Auth tokens | UUID tokens stored on the `User` record, sent in the `X-API-TOKEN` header |
| Tooling | ESLint, Prettier, madge (dependency graph), SonarQube scanner config, Qodana config |

## Architecture

The code is organised by **technical layer**: every feature has a route file, a controller, a service, a Zod schema, and a model/type file, each living in the folder for its layer. Requests flow:

```
route  ->  middleware (auth / admin)  ->  controller  ->  service (Zod validation + Prisma)  ->  PostgreSQL
```

```
.
├── prisma/
│   ├── schema.prisma        # data model (PostgreSQL)
│   ├── migrations/
│   └── seed.ts              # sample data
├── src/
│   ├── index.ts             # entry point, starts the Express server
│   ├── secret.ts            # loads env vars (dotenv)
│   ├── common/
│   │   ├── web.ts           # Express app: JSON, public router, protected router, error handler
│   │   ├── provider/        # Prisma client, token generator, password hashing
│   │   ├── type/            # shared types, Zod validation helper
│   │   └── utils/
│   ├── routes/              # one folder per resource + publicRouter.ts / router.ts
│   ├── middlewares/         # authMiddleware (X-API-TOKEN), adminMiddleware
│   ├── controllers/         # one controller per resource
│   ├── services/            # business logic + data access per resource
│   ├── schemas/             # Zod request schemas per resource
│   ├── models/              # request/response types per resource
│   ├── exceptions/          # ResponseError + global error handler
│   └── type/                # extended Express request types
├── graph.png / auth-users.png   # module dependency graphs (madge)
└── sonar-project.properties
```

## Main Features

All resources except login/register are behind the auth middleware; some write routes also go through an admin-only middleware. Most resources expose `create`, `get/:id`, `getAll`, and `update` endpoints under `/api/<resource>/...`.

- **Auth & users**: register, login, logout, current user (`/api/register`, `/api/login`, `/api/user/...`)
- **People**: admins, teachers, students
- **Courses**: classes, modules, components, levels, class prices
- **Registration**: batches, enrollments
- **Scheduling**: schedules, days, times
- **Teaching**: tasks, attendance (`PRESENT` / `ABSENT` / `EXCUSED` via the `AttendanceStatus` enum)
- **Evaluation**: scores, student status
- **Payment**: bills, transactions, transaction types and statuses, bank accounts

## Getting Started

### Prerequisites

- Node.js and npm
- A running PostgreSQL instance

### Environment variables

Create a `.env` file in the project root (it is git-ignored) and set:

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string used by Prisma |
| `PORT` | HTTP port (defaults to `5000`) |

### Run

```bash
npm install
npx prisma migrate deploy   # apply migrations in prisma/migrations
npx prisma db seed          # optional: seed sample data (prisma.seed in package.json)
npm start                   # nodemon -> ts-node src/index.ts
```

There is no build or test script. `npm test` is the npm placeholder and exits with an error.

## Evaluation

This monolith was compared with the [modular monolith version](https://github.com/Arroziqi/modulith-paper-v.1.0) on code quality (SonarQube maintainability analysis; `sonar-project.properties` is included) and on performance (load testing with Apache JMeter). The results and how they were measured are written up in the thesis. They are not stored in this repository.

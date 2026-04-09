# Backend - Authentication & API Server

This is the backend server of the application, responsible for handling REST API requests, database queries, and managing user authentication securely using JWT (JSON Web Tokens).

## Features

- **Express Framework**: Fast, unopinionated web server using modern minimal configuration. 
- **Type Safety**: Strictly written in TypeScript. Includes custom type extensions for native Express interfaces (for instance, extending `Request` to include JWT payloads).
- **ORM Configuration**: Leverages [Prisma](https://www.prisma.io/) to securely map TypeScript typings to native queries.
- **Mariadb Adaptor**: Integrated seamlessly into Prisma.
- **Security & Authorization**: Uses HTTP-Only cookies to protect JWT sessions. Hashes user passwords directly using `bcrypt` preventing unauthorized raw database viewing.
- **Rate Limiting**: Incorporates `express-rate-limit` to handle abusive network traffic.
- **CORS Handling**: Safely passes cross-origin requests to be compatible with the separated Vite frontend.

## Tech Stack

- Express.js (v5)
- Prisma (ORM)
- TypeScript Node
- JSON Web Token (JWT)
- Bcrypt
- MariaDB
- TSX (Fast dev engine)

## Getting Started

### Prerequisites

You need [Node.js](https://nodejs.org/) running locally and a MariaDB (or MySQL capable) connection running on your machine or cloud.

### Environment Setup

Create an `.env` file in the root of the backend folder and populate the strings:

```env
# Example configuration
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="YOUR_SUPER_SECRET_KEY"
FRONTEND_URL="http://localhost:5173"
```

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```

### Database Management

Push your local schema to the database securely with Prisma:
```bash
npx prisma generate
npx prisma db push
```

### Running the App Locally

To start using `tsx` watch mode for extremely fast cold starts and immediate restarts on file changes:

```bash
npm run dev
```

The server natively watches `src/server.ts` and will boot default endpoints (usually `http://localhost:3000`).

### Available Scripts

- `npm run dev`: Runs the application in development mode natively supporting ESM / Typescript execution via `tsx`.
- `npm run build`: Uses `tsc` down-leveling compilation to JavaScript.
- `npm run start`: Start the raw Node output.

## Codebase Architecture
- `server.ts` / `app.ts`: Core bootstrapping phase. Appends CORS logic, parser middlewares, and sets base routes.
- `src/controllers`: Core operational logic mapping. `auth.controller.ts` includes the definitions for `register`, `login` and session management.
- `src/routes`: Express router routing binding the URL structure up directly to specific controllers.
- `middleware`: Security verification stages. For example, `auth.ts` checking whether the `req.cookies.token` exists and is signed adequately before pushing `req.user`.

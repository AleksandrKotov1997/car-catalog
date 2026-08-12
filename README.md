# Car Catalog

Full-stack car catalog built with AdonisJS, Inertia, React, TypeScript, PostgreSQL, and Docker.

The application provides a server-backed catalog of cars with filtering, sorting, pagination, CRUD operations, validation, shareable URLs, and automatic database seeding.

## Features

- Car catalog with server-side pagination
- Search by make and model
- Filter by status:
  - Available
  - Sold
  - In transit
- Sort by:
  - Price
  - Year
- Ascending and descending sort order
- Shareable catalog URLs that preserve:
  - Page
  - Page size
  - Search
  - Status
  - Sorting
- Create cars without leaving the catalog
- Edit cars without losing the current catalog state
- Delete confirmation to prevent accidental deletion
- Server-side validation with field-level error messages
- Loading and pending states for list and mutations
- Meaningful errors for:
  - Catalog loading
  - Creating
  - Editing
  - Deleting
- Automatic seed of at least 5000 cars
- End-to-end API typing with Tuyau
- Docker-based startup

## Tech Stack

### Backend

- AdonisJS 6
- TypeScript
- Lucid ORM
- PostgreSQL
- VineJS
- Tuyau

### Frontend

- React 19
- Inertia.js
- TypeScript
- TanStack React Query
- Ant Design
- Tuyau React Query

### Infrastructure

- Docker
- Docker Compose
- Node.js 24
- pnpm

## Quick Start with Docker

The recommended way to run the project for review is Docker.

### Requirements

You only need:

- Git
- Docker with Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/AleksandrKotov1997/car-catalog.git
cd car-catalog
```

### 2. Start the application

```bash
docker compose up --build -d
```

Docker Compose will automatically:

1. Start PostgreSQL
2. Wait until PostgreSQL is healthy
3. Run database migrations
4. Run the car seeder
5. Ensure that the database contains at least 5000 cars
6. Start the AdonisJS application

The application will be available at:

```text
http://localhost:3333
```

No manual database setup or `.env` configuration is required for the Docker startup.

### View container status

```bash
docker compose ps
```

### View application logs

```bash
docker compose logs -f app
```

### Stop the application

```bash
docker compose down
```

The PostgreSQL data is stored in a Docker volume and is preserved between normal restarts.

To remove containers together with the database volume:

```bash
docker compose down -v
```

## Database Seeding

The project automatically runs the car seeder during Docker startup.

The seeder guarantees that the database contains at least:

```text
5000 cars
```

It does not blindly insert another 5000 records on every restart.

If the database already contains 5000 or more cars, no additional seed records are created.

## Catalog State and Shareable URLs

Catalog state is stored in URL query parameters instead of local-only component state.

The following state can be preserved in the URL:

```text
page
perPage
search
status
sortBy
sortOrder
```

This means that a copied URL reproduces the same catalog state when opened again.

Example:

```text
/cars?page=2&search=Toyota&status=available&sortBy=price&sortOrder=asc
```

Changing filters or sorting resets the catalog to the first page while preserving the other relevant state.

## API

The backend exposes the following routes:

```text
GET    /cars
POST   /cars
PUT    /cars/:id
DELETE /cars/:id
```

### Car Fields

Each car contains:

```text
make
model
year
price
status
createdAt
```

Supported statuses:

```text
available
sold
in_transit
```

## Validation

Validation is performed on the server with VineJS.

Main validation rules include:

- Make is required
- Model is required
- Year must be an integer from 1900 through the current year
- Price cannot be negative
- Status must be one of the supported car statuses

Server validation errors are mapped back to the corresponding form fields on the frontend.

## Data Flow

The catalog uses server-side querying rather than loading all cars into the browser.

Typical list flow:

```text
UI
→ URL state
→ React Query
→ Tuyau client
→ AdonisJS controller
→ PostgreSQL
→ Paginated response
→ React Query
→ UI
```

Create, update, and delete operations use React Query mutations.

After a successful mutation, the current catalog query is refreshed so the user sees up-to-date server data without a full page reload and without losing the current filter, sorting, or pagination context.

## End-to-End Typing

Tuyau is used to generate API definitions from the AdonisJS backend.

Generated files are stored in:

```text
.adonisjs/api.ts
.adonisjs/index.ts
```

These generated definitions are committed to the repository so a fresh clone can be built immediately without generating them first.

When backend routes or request validation structures are changed during development, regenerate the API types with:

```bash
node ace tuyau:generate
```

## Local Development

For local development, PostgreSQL runs in Docker while the AdonisJS application runs directly on the host machine with HMR.

### 1. Install dependencies

```bash
pnpm install
```

### 2. Create a local environment file

```bash
cp .env.example .env
```

### 3. Generate an application key

```bash
node ace generate:key
```

### 4. Start PostgreSQL

```bash
docker compose up -d postgres
```

If the Docker `app` service was previously running, stop it before starting the local development server:

```bash
docker compose stop app
```

### 5. Run migrations

```bash
node ace migration:run
```

### 6. Seed the database

```bash
node ace db:seed
```

### 7. Start the development server

```bash
pnpm dev
```

The application will be available at:

```text
http://localhost:3333
```

For local development, the expected setup is:

```text
PostgreSQL → Docker
AdonisJS + React → pnpm dev
```

Do not run the Docker `app` service and `pnpm dev` at the same time because both application processes use port `3333`.

## Checks

Run the TypeScript check:

```bash
pnpm typecheck
```

Create a production build:

```bash
pnpm build
```

## Project Structure

Main backend areas:

```text
app/
  controllers/
  enums/
  models/
  validators/

database/
  factories/
  migrations/
  seeders/

start/
  routes.ts
```

Main frontend areas:

```text
inertia/
  app/
  hooks/
  utils/
  views/
    cars/
      components/
      hooks/
```

Shared frontend utilities and reusable hooks live at the `inertia` level, while car-specific components, hooks, constants, and types stay inside `inertia/views/cars`.

## Technical Notes

- The catalog uses server-side pagination, filtering, searching, and sorting.
- Catalog state is synchronized with URL query parameters to support shareable links.
- PostgreSQL uses a Docker volume so data survives normal container restarts.
- The Docker application connects to PostgreSQL through the internal Docker network using the `postgres` service hostname.
- PostgreSQL port `5432` is also published to the host so the local development server can connect using `127.0.0.1:5432`.
- The application uses port `3333`.
- Prices are stored using PostgreSQL `decimal` and represented by Lucid as strings to avoid unnecessary JavaScript floating-point precision loss.
- Create and edit operations share the same form field component while using separate mutations.
- Successful mutations refresh the active server query instead of manually modifying the current paginated result.

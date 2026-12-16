# Full Stack Project Group 4

## Members

Seth Boyer, Zalak Punjani, Edraque Maglaque

## Team Name

**Red River Rentals**

## Project Theme

This project would be called RRR, which stands for Red River Rentals. Users can view the Equipments and its details,
and can rent the equipment for a certain period of time. The users can also view their rental history and can return the equipment after use. The users can rent more than one equipment. When the user returns an equipment, they can leave a review.
The admin can add, update, and delete the equipment from the inventory. The admin can also view the rental history of all the students.

## Project General Description:

### Project Features

The project will have ***3*** main components:

    1. Equipment Inventory: 
                         - Will have equipment details and availability.

    2. User/Equipment Rental Inventory:
                         - Will show user information and the rental history.
   
    3. Review System: 
                         - Will show all the reviews for the equipment. 

### Project User Stories:

- First high-level user story
  - > As a user, I want to browse, search, and filter the available equipment and view detailed information such as its name, category, description, condition, quantity, and availability. So that I can easily find equipment that meets my needs and make an informed decision about what equipment I would like to rent.

- Second high-level user story
  - > As a user, I want to be able to view my rental history and update my user information so that I can keep track of my rentals and ensure my information is accurate.

- Third high-level user story 
  - > As a user, I want to be able to check reviews on the equipment I plan to rent so that I can check public opinion on the equipment and ensure there are no defects.

### Kanban Contributions

#### Sprint 1

| Task | Contributors |
|---|---|
| Repository setup | Edraque |
| Project initialization | Edraque |
| Team Vercel Management | Edraque |
| Project README | Seth, Edraque, Zalak |
| Equipment Inventory Component | Edraque |
| Reviews Component | Seth |
| User Inventory Component | Zalak |
| App Stylesheet and Style Guide | Zalak |
| Individual Component Styling | Edraque, Zalak, Seth |
| App Integration | Zalak |

#### Sprint 2

| Task | Contributors |
|---|---|
| Multi-page Navigation | Edraque |
| Navigation Interface | Zalak |
| Shared State Across Pages | Seth |
| EquipmentInventory Feature Page | Edraque |
| EquipmentInventory Search Component | Edraque |
| EquipmentInventory Form Component | Edraque |
| Reviews Feature Page | Seth |
| Reviews Form Component | Seth |
| Reviews Addition Component | Seth |
| UserInventory Feature Page | Zalak |
| UserInventory Form Component | Zalak |
| UserInventory Addition Component | Zalak |
| Individual Component Styling | Edraque, Zalak, Seth |
| Project README | Edraque |

## Local Setup

Red River Rentals uses a monorepo structure with npm workspaces.
The frontend and backend are separate TypeScript applications that
communicate through an Express REST API.

### Prerequisites

Ensure the following are installed before running the application locally:

- Node.js (v24 LTS recommended)
- npm
- Git
- Docker Desktop

Docker Desktop must be running to start the local PostgreSQL database.

### Clone the Repository

```bash
git clone https://github.com/emaglaque2-rrc/full-stack-project-group-4.git
cd full-stack-project-group-4
```

### Install Dependencies

From the repository root, run:

```bash
npm ci
```

This installs the dependencies for both applications using the shared
root `package-lock.json`.

| Application | Directory | Workspace |
| --- | --- | --- |
| Frontend | `apps/frontend` | `@rrr/frontend` |
| Backend | `apps/backend` | `@rrr/backend` |

### Environment Configuration

Both applications require a local `.env` file. These files are ignored
by Git and should never be committed to the repository.

#### Frontend

Create `apps/frontend/.env` with the following variables:

```env
VITE_API_BASE_URL=http://XXX
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key
```

| Variable | Description |
| --- | --- |
| VITE_API_BASE_URL | Base URL used to communicate with the Express API. |
| VITE_CLERK_PUBLISHABLE_KEY | Initializes Clerk authentication on the frontend. |

#### Backend

Create `apps/backend/.env` with the following variables:

```env
PORT=XXX
FRONTEND_URL=http://XXX
DATABASE_URL=postgresql://XXX:XXX@XX:XXXX/XXX
CLERK_PUBLISHABLE_KEY=pk_test_your_key
CLERK_SECRET_KEY=sk_test_your_key
```

| Variable | Description |
| --- | --- |
| PORT | Port used by the Express server. |
| FRONTEND_URL | Allowed frontend origin for CORS and Clerk authentication. |
| DATABASE_URL | PostgreSQL connection string matching the local Docker configuration. |
| CLERK_PUBLISHABLE_KEY | Identifies the Clerk application used by the backend. |
| CLERK_SECRET_KEY | Server-side key used by Clerk for backend authentication. |

#### Clerk Configuration

The project uses a shared Clerk development instance with email
authentication enabled.

- Obtain the development API keys from the project maintainer.
- Replace the placeholder values with the corresponding Clerk keys.
- Use the same publishable key for both applications.
- Keep the secret key exclusively in the backend `.env` file.
- Restart both development servers after modifying environment variables.

### Run both applications

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend users endpoint: http://localhost:3000/api/user

Press Ctrl+C to stop both applications.

### Run an application separately

```bash
npm run dev -w @rrr/frontend
npm run dev -w @rrr/backend
```

Run each command in its own terminal when starting both separately.

### Build the frontend

```bash
npm run build -w @rrr/frontend
```

This checks the frontend TypeScript projects and generates the production
files in `apps/frontend/dist/`.

### Current data storage

The applications currently use temporary data. Database integration and
persistence will be completed in subsequent Sprint 4 requirements.

## Development Database — Sprint 4

Each developer runs a separate local PostgreSQL database using the
shared root `docker-compose.yml`. Docker Desktop must be running.

### Start PostgreSQL

From the repository root:

```bash
docker compose up -d
docker compose ps
```

### Verify the database

```bash
docker compose exec database psql -U user -d user_database -c "SELECT current_database(), current_user;"
```

Expected result: database `user_database`, user `user`.

### Local connection details

- Host: `localhost`
- Port: `5433`
- Database: `user_database`
- Username: `user`
- Password: `password`

These credentials are for local development. Docker maps host port 5433 to PostgreSQL's internal port 5432.
This avoids a conflict with a locally installed PostgreSQL server.

### Stop PostgreSQL

```bash
docker compose stop
```

Database files are stored in the named `postgres_data` volume and
remain when the container stops. Start it again with `docker compose up -d`.

Each developer's data is independent. The team will share Prisma models,
migrations, and seed code through Git.

## Prisma Setup — Sprint 4

After installing dependencies with `npm ci`, start PostgreSQL from
the repository root:

```bash
docker compose up -d
```

### Configure the Backend Environment

Create `apps/backend/.env` locally with these variables:

- `PORT`: the Express server port.
- `FRONTEND_URL`: the frontend origin allowed by CORS.
- `DATABASE_URL`: the PostgreSQL connection string for your local database.

Use your local database configuration to supply the values. The shared
Docker configuration exposes PostgreSQL on host port (secret :D)

The `.env` file is ignored by Git and must remain uncommitted.

### Validate the Schema and Generate Prisma Client

From the repository root:

```bash
cd apps/backend
npx prisma validate --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
cd ../..
```

The generated client is stored in `apps/backend/generated/prisma`
and is ignored by Git. Generate it during initial setup and regenerate
it after Prisma schema changes.

Client generation creates application code; database migrations are
handled separately.

### Shared Prisma Client

Backend database access uses the client exported from
`apps/backend/src/db/prisma.ts`. Import this shared instance rather
than creating a separate client for each resource.

### Apply Development Migrations

From `apps/backend`:

```bash
npx prisma migrate dev
npx prisma generate
```

### Reset Development Equipment Data

From `apps/backend`:

```bash
npx prisma db seed
```

This replaces the Equipment table's contents with the records in
`prisma/data/equipment.json`. Run it when intentionally restoring
development fixtures. Normal application startup does not run the seed.

## CORS Configuration — Sprint 4

The backend uses Express's `cors` middleware. The allowed frontend origin
is read from `FRONTEND_URL` in the developer's local backend `.env` file.

The value must match the frontend's protocol, hostname, and port.
The backend reports a startup error if `FRONTEND_URL` is missing.

Browsers can read backend responses from the configured frontend origin.
Other browser origins are not granted access to read those responses.

CORS is enforced by browsers. It does not authenticate requests or prevent
tools such as curl and Postman from calling the API.

The middleware is registered before the API routes and handles preflight
`OPTIONS` requests.

### Verification

The following response-header checks passed:

- The configured frontend origin received a matching
  `Access-Control-Allow-Origin` header.
- A different origin received no matching origin permission.
- A preflight request for a JSON `PUT` returned `204 No Content`,
  with `PUT` and `Content-Type` permitted.

### Equipment API integration and persistence

The frontend equipment repository sends HTTP requests to the Express
API. Backend requests follow routes, validation middleware, controllers,
services, and repositories. Prisma handles PostgreSQL access.

| Method | Endpoint | Successful response |
| --- | --- | --- |
| GET | /api/equipment | 200 — equipment list |
| GET | /api/equipment/:id | 200 — equipment record |
| POST | /api/equipment | 201 — created equipment |
| DELETE | /api/equipment/:id | 204 — deleted successfully |

Invalid equipment data or IDs return 400. Missing records return 404.
Deleting equipment referenced by rental records returns 409.

### Calculated availability

Equipment.quantity stores total stock. Available quantity is calculated
by the backend as total stock minus the sum of RentalItem quantities
belonging to rentals whose status is "In use".

Returned rentals do not reduce availability.

The equipment API returns availableQuantity alongside the stored fields.
The frontend displays this value and does not accept availability as
a manually entered form field.

### Protected deletion

Equipment referenced by rental items cannot be deleted. This protects
both active and returned rental records.

Equipment without rental references can be deleted normally.
Failed deletions leave the displayed equipment unchanged.


Persistence verification:

- [X] Equipment added in one browser session appears in a separate session.
- [X] Equipment deleted in one session is absent after another session refreshes.
- [X] Equipment created through the frontend remains after reopening the app.
- [X] Referenced equipment returns 409 and remains available to read.
- [X] Seeded microphone availability is 0, external hard drive availability
  is 7, and tripod availability is 5.

Equipment editing is deferred. The frontend update method remains
an explicit placeholder.

User/rental operations still need integration with the RentalItem
structure. Review relationships and the branches' conflicting migration
histories also require reconciliation.
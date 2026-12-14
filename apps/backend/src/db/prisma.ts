import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
<<<<<<< HEAD:backend/src/db/prisma.ts
import { PrismaClient } from "../generated/prisma/client.js";
=======
import { PrismaClient } from "../../generated/prisma/client.js";
>>>>>>> origin/develop:apps/backend/src/db/prisma.ts

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
<<<<<<< HEAD:backend/src/db/prisma.ts
  throw new Error("DATABASE_URL is required");
}

=======
    throw new Error("DATABASE_URL is required");
}

// module loads up DATABASE_URL from .env file, creates the PostgreSQL adapter,
// and exports one Prisma client for the backend to use.
>>>>>>> origin/develop:apps/backend/src/db/prisma.ts
const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });
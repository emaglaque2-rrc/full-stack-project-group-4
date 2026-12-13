import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required");
}

// module loads up DATABASE_URL from .env file, creates the PostgreSQL adapter,
// and exports one Prisma client for the backend to use.
const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });
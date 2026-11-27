// This file is used to create a Prisma client instance with a PostgreSQL adapter. It imports the necessary modules, checks for the presence of the DATABASE_URL environment variable, and initializes the Prisma client with the adapter.

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required");
}

const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });

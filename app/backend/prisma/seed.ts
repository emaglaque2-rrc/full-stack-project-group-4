
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
    // Created the first sample user
    await prisma.user.upsert({
        where: {
            userEmail: "ss@example.com"
        },
        update: {},
        create: {
            firstName: "Sam",
            lastName: "Smith",
            userEmail: "ss@example.com",
            rentals: {
                create: [
                    {
                        equipmentId: 1,
                        dateRented: new Date("2026-12-01"),
                        dateReturned: null,
                        status: "Active"
                    },
                    {
                        equipmentId: 2,
                        dateRented: new Date("2026-11-20"),
                        dateReturned: new Date("2026-11-25"),
                        status: "Returned"
                    }
                ]
            }
        }
    });

    // Created the second sample user
    await prisma.user.upsert({
        where: {
            userEmail: "js@example.com"
        },
        update: {},
        create: {
            firstName: "Jasmine",
            lastName: "Sunflower",
            userEmail: "js@example.com",
            rentals: {
                create: [
                    {
                        equipmentId: 3,
                        dateRented: new Date("2026-12-02"),
                        dateReturned: null,
                        status: "Active"
                    }
                ]
            }
        }
    });

    console.log("Sample users and rentals created successfully!");
}

main()
    .catch((error) => {
        console.error("Error seeding database:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

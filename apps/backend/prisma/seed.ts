import { readFileSync } from "node:fs";
import { prisma } from "../src/db/prisma";
import type { Equipment } from "../generated/prisma/client";

// Describe the existing JSON input, which differs from the database tables.
type SeedRental = {
    rentalId: number;
    equipmentId: number;
    dateRented: string;
    dateReturned: string | null;
    status: "In use" | "Returned";
};

type SeedUser = {
    userId: number;
    firstName: string;
    lastName?: string | null;
    userEmail: string;
    rentals: SeedRental[];
};

// Resolve fixture paths relative to this script.
function readJson<T>(relativePath: string): T {
    return JSON.parse(
        readFileSync(new URL(relativePath, import.meta.url), "utf8")
    ) as T;
}

const equipmentData = readJson<Equipment[]>("./data/equipment.json");
const userData = readJson<SeedUser[]>("../src/data/userData.json");

// Flatten nested rentals while retaining their owning user's ID.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap
const rentalData = userData.flatMap((user) =>
    user.rentals.map((rental) => ({
        ...rental,
        userId: user.userId
    }))
);

async function main() {
    // Clear existing records and insert our JSON data.
    await prisma.$transaction(async (tx) => {
        // Restore the local equipment table from the seed fixtures.
        // Delete children before their referenced parents.
        await tx.rentalItem.deleteMany();
        await tx.rental.deleteMany();
        await tx.user.deleteMany();
        await tx.equipment.deleteMany();
        
        await tx.equipment.createMany({
            data: equipmentData,
        });

        // Explicit seed IDs do not advance PostgreSQL's ID sequence.
        // Set the next auto-generated ID above all existing equipment IDs. (MAX(id) + 1)
        await tx.$queryRaw`
        SELECT setval(
            pg_get_serial_sequence('"Equipment"', 'id'),
            COALESCE((SELECT MAX("id") FROM "Equipment"), 0) + 1,
            false
        );
        `;
    });

    console.log("Equipment records:", await prisma.equipment.count());
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
import { prisma } from "../db/prisma.js";
import type { 
    EquipmentRecord,
    EquipmentWithRentalItems, 
    NewEquipment } from "../types/equipment.js";

export const equipmentRepository = {
    // Load equipment and quantities belonging to rentals currently in use.
    async getAll(): Promise<EquipmentWithRentalItems[]> {
        return prisma.equipment.findMany({
            orderBy: { id: "asc" },
            include: {
                rentalItems: {
                    where: {
                        rental: { status: "In use" }
                    },
                    select: { quantity: true }
                }
            }
        });
    },

    /**
     * 
     * Retrieve equipment by ID, or return null for a 404 response.
     */
    async getById(id: number): Promise<EquipmentWithRentalItems | null> {
        return prisma.equipment.findUnique({
            where: { id },
            include: {
                rentalItems: {
                    where: {
                        rental: { status: "In use" }
                    },
                    select: { quantity: true }
                }
            }
        });
    },

    // Insert equipment and let the database generate its ID.
    async add(input: NewEquipment): Promise<EquipmentRecord> {
        return prisma.equipment.create({
            data: input
        });
    },

    /**
     * 
     * Delete equipment by ID.
     * Return false for a missing record and throw for other failures.
     */
    async remove(id: number): Promise<boolean> {
        const result = await prisma.equipment.deleteMany({
        where: { id }
        });

        return result.count > 0;
    },
};
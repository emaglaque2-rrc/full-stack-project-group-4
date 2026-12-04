import { prisma } from "../db/prisma";
import type { EquipmentRecord, NewEquipment } from "../types/equipment";

export const equipmentRepository = {
    async getAll(): Promise<EquipmentRecord[]> {
        return prisma.equipment.findMany({
            orderBy: { id: "asc" },
        });
    },

    async getById(id: number): Promise<EquipmentRecord | null> {
        return prisma.equipment.findUnique({
            where: { id },
        });
    },

    // Insert equipment and let the database generate its ID.
    async add(input: NewEquipment): Promise<EquipmentRecord> {
        return prisma.equipment.create({
            data: input
        });
    },
};
import { equipmentRepository } from "../repositories/equipmentRepository";
import type {
    EquipmentRecord,
    NewEquipment
} from "../types/equipment";

export const equipmentService = {
    async getAll(): Promise<EquipmentRecord[]> {
        return equipmentRepository.getAll();
    },

    async getById(id: number): Promise<EquipmentRecord | null> {
        return equipmentRepository.getById(id);
    },

    // Pass equipment creation to the repository.
    async add(input: NewEquipment): Promise<EquipmentRecord> {
        return equipmentRepository.add(input);
    },

    // Pass equipment deletion to the repository.
    async remove(id: number): Promise<boolean> {
        return equipmentRepository.remove(id);
    },
};